/** PDATA (Token-2022) → umeta (SPL). Rate is stored on the devnet pool. */

export const DECIMALS = 6;
const SCALE = 1_000_000n;

/** Pool on devnet: rate_num / rate_den. The passing test paid 1 umeta per 1 PDATA. */
export const RATIO_NUM = 1n;
export const RATIO_DEN = 1n;
export const RATIO_LABEL = "1";

export const FEE_BPS = 0n;

export const PROPOSAL_ID = 1842;
export const WINDOW_CLOSE_ISO = "2026-12-18T18:00:00.000Z";
export const WINDOW_CLOSE_LABEL = "Dec 18, 2026 · 18:00 UTC";

export const ELIGIBLE_BASE = 12_480_000_000_000n;
export const SEED_MIGRATED_BASE = 4_216_440_550_000n;
export const DEMO_FIX_BASE = 25_000_000_000n;

export const DEMO_WALLET = "7wFixaP4nData9kQm4nR7sT2uVwXyZaBcDeFg";

export const SOLANA_CLUSTER = import.meta.env.NEXT_PUBLIC_CLUSTER?.trim() || "devnet";

if (SOLANA_CLUSTER !== "devnet") {
  throw new Error("FixySwap currently supports Devnet only.");
}

export const ADDRESSES = {
  program: import.meta.env.NEXT_PUBLIC_PROGRAM_ID?.trim() || "4DBeGjnDmfzKQR71fym4sidxAmRFtx9W4t318ZKALP3d",
  legacyMint: import.meta.env.NEXT_PUBLIC_OLD_MINT?.trim() || "ELArgtmeiKHkdYLWqqnkhMaodW2vP4GiCSGGv9yxmxuS",
  nextMint: import.meta.env.NEXT_PUBLIC_NEW_MINT?.trim() || "4LNqLyCgrCMxNzbiP7WkTLhocf6pdAQ8e82VbrMVU6Ea",
  feeVault: "6HfmV7qSzCBpjf5ESE5kKKLS43pyyrCUUmk5no2goiNd",
} as const;

export const LEGACY = {
  symbol: "PDATA",
  name: "PDATA",
  standard: "Token-2022",
} as const;

export const NEXT = {
  symbol: "umeta",
  name: "umeta",
  standard: "SPL Token",
} as const;

export type Quote = {
  deposit: bigint;
  gross: bigint;
  fee: bigint;
  net: bigint;
  haircut: bigint;
};

export function quote(deposit: bigint): Quote {
  const gross = (deposit * RATIO_NUM) / RATIO_DEN;
  const fee = (gross * FEE_BPS) / 10_000n;
  const net = gross - fee;
  return { deposit, gross, fee, net, haircut: deposit - gross };
}

export function parseAmount(input: string): bigint | null {
  const raw = input.trim();
  if (raw === "" || raw === ".") return null;
  if (!/^\d*\.?\d*$/.test(raw)) return null;
  const t = raw.endsWith(".") ? raw.slice(0, -1) : raw;
  const [w = "", f = ""] = t.split(".");
  if (f.length > DECIMALS) return null;
  if ((w === "" ? "0" : w).length > 12) return null;
  const whole = w === "" ? "0" : w;
  try {
    const frac = (f + "000000").slice(0, DECIMALS);
    return BigInt(whole) * SCALE + BigInt(frac);
  } catch {
    return null;
  }
}

export function formatBase(base: bigint, minFrac = 2, maxFrac = DECIMALS): string {
  const neg = base < 0n;
  const v = neg ? -base : base;
  const whole = v / SCALE;
  const fracFull = (v % SCALE).toString().padStart(DECIMALS, "0");
  const sliced = fracFull.slice(0, maxFrac);
  const trimmed = sliced.replace(/0+$/, "");
  const shown = trimmed.length >= minFrac ? trimmed : sliced.slice(0, Math.max(minFrac, trimmed.length));
  const grouped = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const body = shown.length > 0 ? `${grouped}.${shown}` : grouped;
  return neg ? `−${body}` : body;
}

/** Input-field form: no grouping, trailing zeros stripped. */
export function formatBaseRaw(base: bigint): string {
  const whole = base / SCALE;
  const frac = (base % SCALE).toString().padStart(DECIMALS, "0").replace(/0+$/, "");
  return frac ? `${whole.toString()}.${frac}` : whole.toString();
}

export function formatWhen(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const time = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `${date} · ${time} UTC`;
}

export function shortAddress(addr: string): string {
  if (addr.length <= 10) return addr;
  return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
}

export function bpsOf(part: bigint, whole: bigint): number {
  if (whole <= 0n) return 0;
  const bps = (part * 10_000n) / whole;
  return Number(bps) / 100;
}

export function makeSig(): string {
  const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  const bytes = new Uint8Array(88);
  crypto.getRandomValues(bytes);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

export const RATIO_LINES = [
  { label: "Pool rate", value: "1 / 1", sign: "" },
  { label: "Fee", value: "0", sign: "" },
  { label: "You receive", value: "1 umeta", sign: "=" },
] as const;
