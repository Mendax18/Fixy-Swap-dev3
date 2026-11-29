import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeftRight,
  ArrowUpDown,
  Check,
  Copy,
  Droplets,
  LoaderCircle,
  Lock,
  Wallet,
  X,
} from "lucide-react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { Mark } from "@/components/mark";
import { useDesk, type Receipt } from "@/lib/desk-store";
import { explorerAddress, explorerTx, readDesk, sendSwap } from "@/lib/devnet-quote";
import {
  ADDRESSES,
  bpsOf,
  ELIGIBLE_BASE,
  FEE_BPS,
  formatBase,
  formatBaseRaw,
  formatWhen,
  LEGACY,
  NEXT,
  parseAmount,
  PROPOSAL_ID,
  quote,
  makeSig,
  RATIO_LABEL,
  RATIO_LINES,
  shortAddress,
  WINDOW_CLOSE_ISO,
  WINDOW_CLOSE_LABEL,
  type Quote,
} from "@/lib/migration";
import { cn } from "@/lib/utils";

type DialogName = "wallet" | "review" | null;
type Phase = "review" | "signing" | "confirming" | "done";
type Lane = "swap" | "pool";

const VIDEO_DEMO_RATIO = 150n;
const VIDEO_DEMO_UMETA_BALANCE = 82_500_000_000n;

function videoDemoQuote(deposit: bigint): Quote {
  const net = deposit / VIDEO_DEMO_RATIO;
  return { deposit, gross: net, fee: 0n, net, haircut: 0n };
}

const LANES: { id: Lane; label: string; icon: typeof ArrowLeftRight }[] = [
  { id: "swap", label: "Swap", icon: ArrowLeftRight },
  { id: "pool", label: "Pool", icon: Droplets },
];

const FRACTIONS = [
  { id: "25", label: "25%", num: 1n, den: 4n },
  { id: "50", label: "50%", num: 1n, den: 2n },
  { id: "75", label: "75%", num: 3n, den: 4n },
  { id: "max", label: "Max", num: 1n, den: 1n },
] as const;

export function Desk() {
  const fixBase = useDesk((s) => s.fixBase);
  const migratedBase = useDesk((s) => s.migratedBase);
  const history = useDesk((s) => s.history);
  const settle = useDesk((s) => s.settle);
  const reset = useDesk((s) => s.reset);
  const { connection } = useConnection();
  const { publicKey, connected: walletOn, signTransaction } = useWallet();
  const live = walletOn && publicKey != null;

  const [amount, setAmount] = useState("");
  const [dialog, setDialog] = useState<DialogName>(null);
  const [phase, setPhase] = useState<Phase>("review");
  const [sig, setSig] = useState("");
  const [txError, setTxError] = useState("");
  const [chain, setChain] = useState<{ old: bigint; next: bigint; vault: bigint } | null>(null);
  const [lane, setLane] = useState<Lane>("swap");
  const [demoMode, setDemoMode] = useState(true);
  const [demoUmeta, setDemoUmeta] = useState(VIDEO_DEMO_UMETA_BALANCE);
  const run = useRef(0);

  useEffect(() => {
    void useDesk.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (!publicKey || demoMode) {
      setChain(null);
      return;
    }
    let gone = false;
    void readDesk(connection, publicKey).then((next) => {
      if (!gone) setChain(next);
    });
    return () => {
      gone = true;
    };
  }, [connection, demoMode, publicKey]);

  const demoBalance = BigInt(fixBase);
  const spendable = demoMode ? demoBalance : live && chain ? chain.old : live ? 0n : demoBalance;
  const migrated = BigInt(migratedBase);
  const parsed = parseAmount(amount);
  const over = parsed !== null && parsed > spendable;
  const activeQuote =
    parsed !== null && parsed > 0n && !over
      ? demoMode
        ? videoDemoQuote(parsed)
        : quote(parsed)
      : null;
  const vaultShort = Boolean(
    !demoMode && live && chain && activeQuote && activeQuote.net > chain.vault,
  );
  const shape = demoMode ? videoDemoQuote(150n * 1_000_000n) : quote(1_000_000n);
  const barQuote = activeQuote ?? shape;

  function setFraction(num: bigint, den: bigint) {
    if (!demoMode && !live) {
      setDialog("wallet");
      return;
    }
    setAmount(formatBaseRaw((spendable * num) / den));
  }

  function onAmount(value: string) {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;
    const frac = value.split(".")[1];
    if (frac && frac.length > 6) return;
    setAmount(value);
  }

  function openReview() {
    if (!demoMode && !live) {
      setDialog("wallet");
      return;
    }
    if (!activeQuote || vaultShort) return;
    setPhase("review");
    setSig("");
    setTxError("");
    setDialog("review");
  }

  function closeDialog() {
    run.current += 1;
    setDialog(null);
    if (phase === "done") setAmount("");
    setPhase("review");
  }

  async function confirm(q: Quote) {
    const id = ++run.current;
    setTxError("");
    if (demoMode) {
      setPhase("signing");
      await new Promise((resolve) => window.setTimeout(resolve, 900));
      if (run.current !== id) return;
      setPhase("confirming");
      await new Promise((resolve) => window.setTimeout(resolve, 1100));
      if (run.current !== id) return;
      const demoReference = makeSig();
      settle(q.deposit, q.net, demoReference);
      setDemoUmeta((balance) => balance + q.net);
      setSig(demoReference);
      setPhase("done");
      return;
    }
    if (!publicKey || !signTransaction) {
      setTxError("Connect a Devnet wallet first.");
      setPhase("review");
      return;
    }
    setPhase("signing");
    try {
      const signature = await sendSwap({
        connection,
        payer: publicKey,
        amount: q.deposit,
        signTransaction,
      });
      if (run.current !== id) return;
      setPhase("confirming");
      await connection.confirmTransaction(signature, "confirmed");
      if (run.current !== id) return;
      settle(q.deposit, q.net, signature);
      setChain(await readDesk(connection, publicKey));
      setSig(signature);
      setPhase("done");
    } catch (err) {
      if (run.current !== id) return;
      const message = err instanceof Error ? err.message : "The wallet rejected the transaction.";
      setTxError(message.replace(/^Error:\s*/, "").slice(0, 180));
      setPhase("review");
    }
  }

  const migratedPct = bpsOf(migrated, ELIGIBLE_BASE);
  const cta = vaultShort ? "Vault is short" : ctaLabel(demoMode || live, parsed, over);

  function resetDemoLedger() {
    reset();
    setDemoUmeta(VIDEO_DEMO_UMETA_BALANCE);
    setAmount("");
  }

  return (
    <div className="stage min-h-screen text-paper">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mark className="size-9 shrink-0" />
            <div className="min-w-0 leading-none">
              <p className="text-lg font-medium tracking-tight">
                Fixy<span className="text-gold">SWAP</span>
              </p>
              <p className="mt-1 hidden text-xs text-mute sm:block">PandataLabs</p>
            </div>
          </div>
          <nav
            className="hidden items-center gap-1 rounded-full border border-line bg-ink/80 p-1 md:flex"
            aria-label="Desk"
          >
            {LANES.map((item) => (
              <LaneButton key={item.id} item={item} active={lane === item.id} onSelect={setLane} />
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-pressed={demoMode}
              aria-label={demoMode ? "Disable video demo mode" : "Enable video demo mode"}
              onClick={() => setDemoMode((enabled) => !enabled)}
              className={cn(
                "h-11 rounded-full border px-3 text-xs font-medium transition-colors",
                demoMode
                  ? "border-gold/70 bg-gold/10 text-gold"
                  : "border-line bg-panel text-mute hover:text-paper",
              )}
            >
              {demoMode ? "DEMO ON" : "DEMO OFF"}
            </button>
            <button
              type="button"
              onClick={() => {
                if (demoMode) setDemoMode(false);
                setDialog("wallet");
              }}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-panel px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Wallet className="size-4 text-gold" />
              {demoMode ? (
                <span>Demo wallet</span>
              ) : live && publicKey ? (
                <span className="font-mono text-xs">{shortAddress(publicKey.toBase58())}</span>
              ) : (
                <span>Connect</span>
              )}
            </button>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-4 pb-3 md:hidden" aria-label="Desk">
          {LANES.map((item) => (
            <LaneButton key={item.id} item={item} active={lane === item.id} onSelect={setLane} />
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="sr-only">
          FixySwap by PandataLabs. Migrate Token-2022 into the MetaDAO mint.
        </h1>
        {lane === "swap" ? (
          <div className="relative mx-auto max-w-xl">
            <FloatCoins />
            <form
              className="relative z-10 mt-1 rounded-[1.6rem] border border-line bg-panel/95 p-3 shadow-[0_24px_80px_rgb(0_0_0/0.45)] sm:-mt-2 sm:p-4"
              onSubmit={(e) => {
                e.preventDefault();
                openReview();
              }}
            >
              {demoMode ? (
                <div
                  className="mb-3 rounded-xl border border-gold/40 bg-gold/5 px-3 py-2.5"
                  role="note"
                >
                  <p className="text-xs font-semibold tracking-wide text-gold">
                    VIDEO DEMO · MOCK BALANCES
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-mute">
                    Balances, history and migration progress are sample data. No wallet signature is
                    requested and nothing is sent to Solana.
                  </p>
                </div>
              ) : null}
              <SwapRow
                coin="/coins/fix-dark.png"
                symbol={LEGACY.symbol}
                value={amount}
                onChange={onAmount}
                placeholder="0.0"
                over={over}
                balance={
                  demoMode
                    ? formatBase(spendable, 2, 2)
                    : live
                      ? chain
                        ? formatBase(chain.old, 2, 2)
                        : "…"
                      : "—"
                }
                input
              />
              <div className="relative z-10 -my-3 flex justify-center">
                <span className="flex size-11 items-center justify-center rounded-full border border-gold/50 bg-ink text-gold shadow-[0_0_18px_color-mix(in_srgb,var(--color-gold)_55%,transparent)]">
                  <ArrowUpDown className="size-4" />
                </span>
              </div>
              <div className="rounded-2xl bg-ink/80 px-3 py-3 sm:px-4">
                <div className="flex items-center gap-2">
                  <span className="flex shrink-0 items-center gap-2 rounded-full bg-panel py-1 pr-3 pl-1">
                    <img src="/coins/fix-orange.png" alt="" className="size-9 rounded-full" />
                    <span className="text-sm font-medium">{NEXT.symbol}</span>
                  </span>
                  <p
                    aria-live="polite"
                    className={cn(
                      "min-w-0 flex-1 text-right font-mono text-2xl tabular-nums",
                      activeQuote ? "text-paper" : "text-mute",
                    )}
                  >
                    {activeQuote ? formatBase(activeQuote.net, 1, 2) : "0.0"}
                  </p>
                </div>
                <p className="mt-2 text-right font-mono text-xs text-mute tabular-nums">
                  Balance:{" "}
                  {demoMode
                    ? formatBase(demoUmeta, 2, 2)
                    : live
                      ? chain
                        ? formatBase(chain.next, 2, 2)
                        : "…"
                      : "—"}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap justify-end gap-1.5 px-1">
                {FRACTIONS.map((f) => {
                  const selected =
                    (demoMode || live) &&
                    parsed !== null &&
                    parsed === (spendable * f.num) / f.den &&
                    parsed > 0n;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFraction(f.num, f.den)}
                      className={cn(
                        "h-11 rounded-full border px-3 font-mono text-xs transition-transform duration-150 ease-out active:scale-[0.96]",
                        selected
                          ? "border-gold text-gold"
                          : "border-line text-mute hover:text-paper",
                      )}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <QuoteBlock quote={activeQuote} demo={demoMode} />

              {txError && dialog !== "review" ? (
                <p className="mt-2 text-center text-xs text-danger">{txError}</p>
              ) : null}

              <button
                type="submit"
                disabled={(demoMode || live) && (!activeQuote || vaultShort)}
                className="mt-4 h-14 w-full rounded-full bg-gold text-lg font-medium text-ink shadow-[0_8px_32px_color-mix(in_srgb,var(--color-gold)_45%,transparent)] transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96] disabled:cursor-not-allowed disabled:bg-panel-2 disabled:text-mute disabled:shadow-none disabled:active:scale-100"
              >
                {cta === "Review swap" ? "Swap" : cta}
              </button>
              <p className="mt-3 text-center text-xs text-pretty text-mute">
                {demoMode
                  ? `Demo rate: ${VIDEO_DEMO_RATIO} ${LEGACY.symbol} for 1 ${NEXT.symbol}. No tokens move on-chain.`
                  : `1 ${LEGACY.symbol} burns for ${RATIO_LABEL} ${NEXT.symbol} from the devnet vault.`}
              </p>
            </form>
            <div className="plinth" aria-hidden="true" />
          </div>
        ) : (
          <LaneNote lane={lane} onSwap={() => setLane("swap")} />
        )}

        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-4 md:grid-cols-2">
          <RatioPanel
            bar={barQuote}
            labeled={activeQuote ? "This deposit" : "Per 1 PDATA"}
            demo={demoMode}
          />
          <WindowPanel migrated={migrated} pct={migratedPct} demo={demoMode} />
        </div>

        <div className="mx-auto mt-4 min-w-0 max-w-5xl">
          <Activity history={history} demo={demoMode} />
        </div>

        <div className="mx-auto min-w-0 max-w-5xl">
          <SettlePath />
          <Spec />
          <Contracts onReset={resetDemoLedger} />
        </div>
      </main>

      <WalletDialog
        open={dialog === "wallet"}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
      />

      <ReviewDialog
        open={dialog === "review"}
        demo={demoMode}
        phase={phase}
        sig={sig}
        error={txError}
        quote={activeQuote}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
        onConfirm={() => {
          if (activeQuote) void confirm(activeQuote);
        }}
        onReject={() => {
          run.current += 1;
          setPhase("review");
        }}
        onDone={closeDialog}
      />
    </div>
  );
}

function ctaLabel(connected: boolean, parsed: bigint | null, over: boolean) {
  if (!connected) return "Connect wallet";
  if (parsed === null || parsed === 0n) return "Enter an amount";
  if (over) return `Insufficient ${LEGACY.symbol}`;
  return "Review swap";
}

function LaneButton({
  item,
  active,
  onSelect,
}: {
  item: (typeof LANES)[number];
  active: boolean;
  onSelect: (id: Lane) => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
        active ? "bg-gold text-ink" : "text-mute hover:text-paper",
      )}
    >
      <Icon className="size-3.5" />
      {item.label}
    </button>
  );
}

function FloatCoins() {
  return (
    <div className="relative mx-auto h-44 w-full sm:h-64" aria-hidden="true">
      <div className="orbit-ring" />
      <img src="/coins/fix-dark.png" alt="" className="coin coin-a" />
      <img src="/coins/fix-orange.png" alt="" className="coin coin-b" />
    </div>
  );
}

function SwapRow({
  coin,
  symbol,
  value,
  onChange,
  placeholder,
  over,
  balance,
}: {
  coin: string;
  symbol: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  over: boolean;
  balance: string;
  input?: boolean;
}) {
  return (
    <div className={cn("rounded-2xl bg-ink/80 px-3 py-3 sm:px-4", over && "ring-1 ring-danger")}>
      <div className="flex items-center gap-2">
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-panel py-1 pr-3 pl-1">
          <img src={coin} alt="" className="size-9 rounded-full" />
          <span className="text-sm font-medium">{symbol}</span>
        </span>
        <label className="sr-only" htmlFor="pay-amount">
          Amount of {symbol} to swap
        </label>
        <input
          id="pay-amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "min-w-0 flex-1 bg-transparent text-right font-mono text-2xl tabular-nums outline-none placeholder:text-mute/40",
            over ? "text-danger" : "text-paper",
          )}
        />
      </div>
      <p
        className={cn(
          "mt-2 text-right font-mono text-xs tabular-nums",
          over ? "text-danger" : "text-mute",
        )}
      >
        Balance: {balance}
      </p>
    </div>
  );
}

function LaneNote({ lane, onSwap }: { lane: Lane; onSwap: () => void }) {
  const copy = {
    swap: "Burn PDATA. The vault pays umeta at the pool rate.",
    pool: "The umeta vault is already funded on Devnet. This screen only runs the swap.",
  }[lane];
  return (
    <section className="relative mx-auto mt-16 max-w-md rounded-[1.6rem] border border-line bg-panel p-6 text-center">
      <p className="text-lg font-medium capitalize">{lane}</p>
      <p className="mt-2 text-sm text-pretty text-mute">{copy}</p>
      <button
        type="button"
        onClick={onSwap}
        className="mt-5 h-12 rounded-full bg-gold px-6 font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]"
      >
        Back to swap
      </button>
    </section>
  );
}

function QuoteBlock({ quote: q, demo }: { quote: Quote | null; demo: boolean }) {
  if (!q) {
    return (
      <p className="mt-3 text-center text-xs text-pretty text-mute">
        {demo ? "Mock conversion only; no blockchain transaction." : "Pool rate on Devnet. No fee."}
      </p>
    );
  }
  const rows = demo
    ? [
        { label: "Demo conversion rate", value: `150 ${LEGACY.symbol} = 1 ${NEXT.symbol}` },
        { label: "Estimated output", value: `${formatBase(q.net)} ${NEXT.symbol}`, strong: true },
      ]
    : [
        { label: "At 1:1 you would receive", value: `${formatBase(q.deposit)} ${NEXT.symbol}` },
        { label: "Ratio adjustment", value: `−${formatBase(q.haircut)}` },
        { label: `Migration fee (${Number(FEE_BPS) / 100}%)`, value: `−${formatBase(q.fee)}` },
        { label: "You receive", value: `${formatBase(q.net)} ${NEXT.symbol}`, strong: true },
      ];
  return (
    <dl className="mt-4 space-y-2">
      {rows.map((row) => (
        <div key={row.label} className="flex items-baseline justify-between gap-3 text-sm">
          <dt className={cn("min-w-0 text-pretty", row.strong ? "text-paper" : "text-mute")}>
            {row.label}
          </dt>
          <dd
            className={cn(
              "shrink-0 font-mono tabular-nums",
              row.strong ? "text-gold" : "text-paper",
            )}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function RatioPanel({ bar, labeled, demo }: { bar: Quote; labeled: string; demo: boolean }) {
  if (demo) {
    return (
      <section className="rounded-card border border-line bg-panel p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-medium">Demo conversion rate</h2>
          <span className="rounded-full border border-gold/50 px-2 py-1 font-mono text-xs text-gold">
            SIMULATED
          </span>
        </div>
        <p className="mt-4 font-mono text-3xl text-gold tabular-nums sm:text-4xl">150 : 1</p>
        <p className="mt-1 text-sm text-mute">150 PDATA for 1 umeta · no fee in this demo.</p>
        <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-mute">
          This is a video-demo rate only. Balances and swap confirmations are simulated locally;
          nothing is signed or sent on-chain.
        </p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
          <div className="h-full w-full rounded-full bg-gold" />
        </div>
        <p className="mt-2 text-xs text-mute">{labeled}</p>
      </section>
    );
  }
  const net = bpsOf(bar.net, bar.deposit);
  const hair = bpsOf(bar.haircut, bar.deposit);
  const fee = Math.max(0, 100 - net - hair);
  return (
    <section className="rounded-card border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Adjusted ratio</h2>
        <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-1 font-mono text-xs text-mute">
          <Lock className="size-3 text-gold" />#{PROPOSAL_ID}
        </span>
      </div>
      <p className="mt-3 font-mono text-3xl text-gold tabular-nums sm:text-4xl">{RATIO_LABEL}</p>
      <p className="mt-1 text-sm text-mute">
        {NEXT.symbol} paid from the vault per 1 {LEGACY.symbol}.
      </p>
      <dl className="mt-4 border-t border-line">
        {RATIO_LINES.map((line) => (
          <div
            key={line.label}
            className="flex items-baseline justify-between gap-3 border-b border-line py-2 last:border-b-0"
          >
            <dt className="text-sm text-mute">{line.label}</dt>
            <dd
              className={cn(
                "font-mono text-sm tabular-nums",
                line.sign === "=" ? "text-gold" : "text-paper",
              )}
            >
              {line.sign} {line.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-mute">{labeled}</p>
      <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
        <div className="bg-gold" style={{ width: `${net}%` }} />
        <div className="bg-mute" style={{ width: `${hair}%` }} />
        <div className="bg-line" style={{ width: `${fee}%` }} />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
        <li className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-gold" /> Received
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-mute" /> Adjustment
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-line" /> Fee
        </li>
      </ul>
      <p className="mt-4 text-sm text-pretty text-mute">
        Team, the old fee vault, and unclaimed allocations do not migrate, so the MetaDAO mint is
        smaller than legacy supply. The decision market cleared a further discount. Both are locked.
      </p>
    </section>
  );
}

function WindowPanel({ migrated, pct, demo }: { migrated: bigint; pct: number; demo: boolean }) {
  const [closes, setCloses] = useState(WINDOW_CLOSE_LABEL);
  useEffect(() => {
    const close = Date.parse(WINDOW_CLOSE_ISO);
    const tick = () => {
      const ms = close - Date.now();
      if (ms <= 0) {
        setCloses("Window closed");
        return;
      }
      const d = Math.floor(ms / 86_400_000);
      const h = Math.floor((ms % 86_400_000) / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      setCloses(`${d}d ${h}h ${m}m`);
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="rounded-card border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Migration window</h2>
        {demo ? (
          <span className="rounded-full border border-gold/50 px-2 py-1 text-xs text-gold">
            DEMO DATA
          </span>
        ) : null}
      </div>
      <p className="mt-3 font-mono text-2xl tabular-nums">{closes}</p>
      <p className="mt-1 text-xs text-mute">
        Closes {WINDOW_CLOSE_LABEL}. Mint authority is renounced after.
      </p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-panel-2">
        <div className="h-full bg-gold" style={{ width: `${Math.min(100, pct)}%` }} />
      </div>
      <p className="mt-2 font-mono text-xs text-mute tabular-nums">
        {formatBase(migrated, 0, 2)} / {formatBase(ELIGIBLE_BASE, 0, 0)} {LEGACY.symbol} ·{" "}
        {pct.toFixed(2)}%
      </p>
      <ul className="mt-4 space-y-2 border-t border-line pt-3 text-sm text-mute">
        <li>Transfer fee (0.50%) is not repaid.</li>
        <li>Permanent delegate is stripped. Futarchy vaults can hold {NEXT.symbol}.</li>
        <li>Unmigrated {LEGACY.symbol} stays on the legacy mint.</li>
      </ul>
    </section>
  );
}

function Activity({ history, demo }: { history: Receipt[]; demo: boolean }) {
  return (
    <section className="rounded-card border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Recent swaps</h2>
        {demo ? (
          <span className="rounded-full border border-gold/50 px-2 py-1 text-xs text-gold">
            SAMPLE HISTORY
          </span>
        ) : null}
      </div>
      <ul className="mt-3 divide-y divide-line">
        {history.slice(0, 5).map((tx) => (
          <li
            key={tx.id}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm">
                <span className="font-mono text-xs text-mute">{tx.who}</span>
                {tx.you ? (
                  <span className="rounded-full border border-gold/50 px-1.5 py-0.5 text-xs text-gold">
                    You
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-xs text-mute">{formatWhen(tx.at)}</p>
            </div>
            <p className="text-right font-mono text-xs tabular-nums">
              <span className="block text-mute">
                −{formatBase(BigInt(tx.depositBase), 2, 2)} {LEGACY.symbol}
              </span>
              <span className="mt-1 block text-gold">
                +{formatBase(BigInt(tx.receiveBase))} {NEXT.symbol}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SettlePath() {
  const steps = [
    {
      n: "01",
      title: "Deposit",
      body: `${LEGACY.symbol} moves into the migration vault. Token-2022 extensions are read, not copied.`,
    },
    {
      n: "02",
      title: "Burn",
      body: "The deposit is burned. Supply that never shows up here — team, fee vault, unclaimed — stays out.",
    },
    {
      n: "03",
      title: "Mint",
      body: `${NEXT.symbol} is minted to you at the locked ratio, minus ${Number(FEE_BPS) / 100}% to the MetaDAO vault.`,
    },
  ];
  return (
    <section className="border-t border-line pt-8">
      <h2 className="text-sm font-medium">How a swap settles</h2>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n} className="rounded-card border border-line bg-panel p-4">
            <p className="font-mono text-xs text-gold">{step.n}</p>
            <p className="mt-2 font-medium">{step.title}</p>
            <p className="mt-1 text-sm text-pretty text-mute">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Spec() {
  const rows = [
    ["Standard", "Token-2022", "MetaDAO mint"],
    ["Decimals", "6", "6"],
    ["Transfer fee", "0.50%", "None"],
    ["Permanent delegate", "Set", "None"],
    ["Futarchy vaults", "Incompatible", "Compatible"],
    ["After the window", "Still legacy", "Mint authority renounced"],
  ];
  return (
    <section className="mt-6 overflow-hidden rounded-card border border-line">
      <div className="grid grid-cols-3 gap-2 border-b border-line bg-panel px-4 py-3 text-xs text-mute">
        <span />
        <span className="font-mono text-paper">{LEGACY.symbol}</span>
        <span className="font-mono text-gold">{NEXT.symbol}</span>
      </div>
      {rows.map((row) => (
        <div
          key={row[0]}
          className="grid grid-cols-3 gap-2 border-b border-line px-3 py-3 text-xs last:border-b-0 sm:px-4 sm:text-sm"
        >
          <span className="min-w-0 text-pretty text-mute">{row[0]}</span>
          <span className="min-w-0 text-pretty">{row[1]}</span>
          <span className="min-w-0 text-pretty">{row[2]}</span>
        </div>
      ))}
    </section>
  );
}

function Contracts({ onReset }: { onReset: () => void }) {
  return (
    <footer className="mt-6 border-t border-line pt-6 pb-10">
      <h2 className="text-sm font-medium">Program accounts</h2>
      <div className="mt-2">
        <CopyRow label="Migration program" value={ADDRESSES.program} />
        <CopyRow label={`${LEGACY.symbol} mint`} value={ADDRESSES.legacyMint} />
        <CopyRow label={`${NEXT.symbol} mint`} value={ADDRESSES.nextMint} />
        <CopyRow label="umeta vault" value={ADDRESSES.feeVault} />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-xs text-pretty text-mute">
          FixySwap by PandataLabs. Hackathon build — unaudited. Wallet traffic is Devnet only. Do
          not send mainnet tokens to these addresses.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="h-11 rounded-full border border-line px-4 text-sm text-mute transition-transform duration-150 ease-out hover:text-paper active:scale-[0.96]"
        >
          Reset demo ledger
        </button>
      </div>
    </footer>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setOn(true);
          window.setTimeout(() => setOn(false), 1200);
        });
      }}
      className="flex min-h-11 w-full items-center justify-between gap-3 border-b border-line text-left"
    >
      <span className="text-sm text-mute">{label}</span>
      <span className="flex items-center gap-2 font-mono text-xs">
        {shortAddress(value)}
        {on ? <Check className="size-3.5 text-gold" /> : <Copy className="size-3.5 text-mute" />}
      </span>
    </button>
  );
}

function WalletDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { publicKey, connected, wallets, wallet, select, connect, disconnect, connecting } =
    useWallet();
  const { connection } = useConnection();
  const [sol, setSol] = useState<number | null>(null);
  const [error, setError] = useState("");
  const want = useRef<string | null>(null);

  useEffect(() => {
    if (!publicKey) {
      setSol(null);
      return;
    }
    let gone = false;
    void connection.getBalance(publicKey).then((lamports) => {
      if (!gone) setSol(lamports / LAMPORTS_PER_SOL);
    });
    return () => {
      gone = true;
    };
  }, [connection, publicKey]);

  useEffect(() => {
    if (!want.current || !wallet || connected) return;
    if (wallet.adapter.name !== want.current) return;
    want.current = null;
    void connect().catch((err: unknown) => {
      setError(err instanceof Error ? err.message : "Could not connect.");
    });
  }, [wallet, connected, connect]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm" />
        <Dialog.Content className="modal-panel fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card border border-line bg-panel p-5 shadow-none">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Dialog.Title className="text-lg font-medium">
                {connected ? "Devnet wallet" : "Connect a wallet"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-pretty text-mute">
                Phantom or Solflare, set to Devnet. The swap burns PDATA on the deployed program.
              </Dialog.Description>
            </div>
            <Dialog.Close className="flex size-11 items-center justify-center rounded-full border border-line text-mute hover:text-paper">
              <X className="size-4" />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          </div>

          {connected && publicKey ? (
            <div className="mt-5 rounded-2xl border border-line bg-ink p-4">
              <p className="text-xs text-gold">Devnet</p>
              <p className="mt-2 truncate font-mono text-sm">{publicKey.toBase58()}</p>
              <p className="mt-2 font-mono text-sm text-mute tabular-nums">
                {sol == null ? "Reading balance…" : `${sol.toFixed(4)} SOL`}
              </p>
              <a
                href={explorerAddress(publicKey.toBase58())}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm text-gold"
              >
                View on Solscan
              </a>
            </div>
          ) : (
            <ul className="mt-5 space-y-2">
              {wallets.length === 0 ? (
                <li className="rounded-2xl border border-line px-4 py-3 text-sm text-mute">
                  Looking for Phantom and Solflare…
                </li>
              ) : (
                wallets.map((w) => (
                  <li key={w.adapter.name}>
                    <button
                      type="button"
                      disabled={connecting}
                      onClick={() => {
                        setError("");
                        want.current = w.adapter.name;
                        select(w.adapter.name);
                      }}
                      className="flex h-12 w-full items-center justify-between rounded-xl border border-line px-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
                    >
                      <span>{w.adapter.name}</span>
                      <span className="text-xs text-mute">
                        {w.readyState === "Installed" ? "Detected" : "Install"}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          )}

          {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}

          {connected ? (
            <button
              type="button"
              onClick={() => {
                void disconnect();
              }}
              className="mt-4 h-12 w-full rounded-xl border border-line text-sm transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              Disconnect
            </button>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ReviewDialog({
  open,
  demo,
  phase,
  sig,
  error,
  quote: q,
  onOpenChange,
  onConfirm,
  onReject,
  onDone,
}: {
  open: boolean;
  demo: boolean;
  phase: Phase;
  sig: string;
  error: string;
  quote: Quote | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  onReject: () => void;
  onDone: () => void;
}) {
  const busy = phase === "signing" || phase === "confirming";
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm" />
        <Dialog.Content
          className="modal-panel fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card border border-line bg-panel p-5"
          onPointerDownOutside={(e) => {
            if (busy) e.preventDefault();
          }}
          onEscapeKeyDown={(e) => {
            if (busy) e.preventDefault();
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <Dialog.Title className="text-lg font-medium">
                {phase === "done" ? "Swap settled" : "Review swap"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-mute">
                {phase === "signing"
                  ? demo
                    ? "Animating a simulated wallet signature. No wallet prompt will appear."
                    : "Approve the swap in your wallet. Network must be Devnet."
                  : phase === "confirming"
                    ? demo
                      ? "Simulating confirmation locally. No transaction is broadcast."
                      : "Waiting for the Devnet confirmation."
                    : phase === "done"
                      ? demo
                        ? "Demo complete. No on-chain transaction was sent."
                        : "PDATA was burned. umeta left the vault."
                      : demo
                        ? "Preview the 150 PDATA : 1 umeta conversion. This is a local demo only."
                        : "Burns PDATA and pays umeta from the vault. Rate 1:1."}
              </Dialog.Description>
            </div>
            {busy ? null : (
              <Dialog.Close className="flex size-11 items-center justify-center rounded-full border border-line text-mute hover:text-paper">
                <X className="size-4" />
                <span className="sr-only">Close</span>
              </Dialog.Close>
            )}
          </div>

          <ol className="mt-4 grid grid-cols-3 gap-2 font-mono text-xs">
            {(
              [
                ["review", "Review"],
                ["signing", "Sign"],
                ["confirming", "Settle"],
              ] as const
            ).map(([key, label], i) => {
              const order = ["review", "signing", "confirming", "done"];
              const active = order.indexOf(phase) >= i;
              return (
                <li
                  key={key}
                  className={cn(
                    "rounded-full border px-2 py-2 text-center",
                    active ? "border-gold text-gold" : "border-line text-mute",
                  )}
                >
                  {label}
                </li>
              );
            })}
          </ol>

          {demo && busy ? <DemoFlow phase={phase} /> : null}

          {q ? (
            <dl className="mt-4 space-y-2 rounded-2xl border border-line bg-ink p-4 text-sm">
              <Row k={`Pay ${LEGACY.symbol}`} v={formatBase(q.deposit, 2, 6)} />
              <Row k="Rate" v={demo ? `150 ${LEGACY.symbol} : 1 ${NEXT.symbol}` : RATIO_LABEL} />
              <Row k="Gross mint" v={formatBase(q.gross)} />
              <Row k="Fee" v={`−${formatBase(q.fee)}`} />
              <Row k={`Receive ${NEXT.symbol}`} v={formatBase(q.net)} gold />
            </dl>
          ) : null}

          {error ? <p className="mt-3 text-sm text-pretty text-danger">{error}</p> : null}

          {phase === "done" && sig ? (
            demo ? (
              <div className="mt-3 min-w-0 rounded-xl border border-gold/40 bg-gold/5 px-3 py-2.5">
                <span className="block text-xs text-gold">
                  Demo reference · not a real transaction
                </span>
                <span className="mt-1 block truncate font-mono text-xs text-mute">{sig}</span>
              </div>
            ) : (
              <a
                href={explorerTx(sig)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-line px-3 text-left"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-mute">Devnet signature</span>
                  <span className="block truncate font-mono text-xs">{sig}</span>
                </span>
                <Copy className="size-4 shrink-0 text-gold" />
              </a>
            )
          ) : null}

          {phase === "review" ? (
            <button
              type="button"
              onClick={onConfirm}
              className="mt-4 h-12 w-full rounded-xl bg-gold font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]"
            >
              {demo ? "Simulate demo swap" : "Confirm swap"}
            </button>
          ) : null}
          {phase === "signing" ? (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onReject}
                className="h-12 rounded-xl border border-line text-sm transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                Reject
              </button>
              <div className="flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute">
                <LoaderCircle className="size-4 animate-spin" />
                {demo ? "Simulating signature" : "Signing"}
              </div>
            </div>
          ) : null}
          {phase === "confirming" ? (
            <div className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute">
              <LoaderCircle className="size-4 animate-spin" />
              {demo ? "Simulating confirmation" : "Confirming"}
            </div>
          ) : null}
          {phase === "done" ? (
            <button
              type="button"
              onClick={onDone}
              className="mt-4 h-12 w-full rounded-xl bg-gold font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]"
            >
              Done
            </button>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function DemoFlow({ phase }: { phase: Phase }) {
  const status =
    phase === "signing" ? "Simulating signature…" : "Simulating on-chain confirmation…";
  return (
    <div
      className="mt-4 rounded-2xl border border-line bg-ink px-4 py-3"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center justify-center gap-3 font-mono text-xs">
        <span className="rounded-full border border-line px-2.5 py-1.5 text-paper">PDATA</span>
        <span className="demo-track" aria-hidden="true">
          <span className="demo-packet" />
        </span>
        <span className="rounded-full border border-gold/50 px-2.5 py-1.5 text-gold">umeta</span>
      </div>
      <p className="mt-2 text-center text-xs text-mute">{status} · local preview only</p>
    </div>
  );
}

function Row({ k, v, gold }: { k: string; v: string; gold?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-mute">{k}</dt>
      <dd className={cn("font-mono tabular-nums", gold ? "text-gold" : "text-paper")}>{v}</dd>
    </div>
  );
}
