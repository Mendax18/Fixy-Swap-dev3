import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as LoaderCircle, c as ArrowDown, i as Lock, n as Wallet, o as Copy, s as Check, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CbY0m0-F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn("text-gold", className),
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16 3.2 29.2 28H2.8Z",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16 12.4 22.8 25H9.2Z",
			fill: "currentColor"
		})]
	});
}
var SCALE = 1000000n;
/** Locked by MetaDAO proposal #1842. 1 FIX22 = 0.842 FIX before the fee. */
var RATIO_NUM = 842000n;
var RATIO_DEN = 1000000n;
var RATIO_LABEL = "0.842000";
/** 20 bps taken from the FIX output, paid to the MetaDAO fee vault. */
var FEE_BPS = 20n;
var PROPOSAL_ID = 1842;
var WINDOW_CLOSE_ISO = "2026-12-18T18:00:00.000Z";
var WINDOW_CLOSE_LABEL = "Dec 18, 2026 · 18:00 UTC";
var ELIGIBLE_BASE = 12480000000000n;
var SEED_MIGRATED_BASE = 4216440550000n;
var DEMO_FIX_BASE = 25000000000n;
var DEMO_WALLET = "7wFixaP4nData9kQm4nR7sT2uVwXyZaBcDeFg";
var ADDRESSES = {
	program: "F1xYSwapDesk9kQm4nR7sT2uVwXyZaBcDeFgHjKm",
	legacyMint: "F1XyLegacYMint9kQm4nR7sT2uVwXyZaBcDeFgHj",
	nextMint: "F1xMetaDaoM1nt9kQm4nR7sT2uVwXyZaBcDeFgHjk",
	feeVault: "FeeVau1tMetaDao9kQm4nR7sT2uVwXyZaBcDeFg"
};
var LEGACY = {
	symbol: "FIX22",
	name: "Fixy Legacy",
	standard: "Token-2022"
};
var NEXT = {
	symbol: "FIX",
	name: "Fixy",
	standard: "MetaDAO"
};
function quote(deposit) {
	const gross = deposit * RATIO_NUM / RATIO_DEN;
	const fee = gross * FEE_BPS / 10000n;
	return {
		deposit,
		gross,
		fee,
		net: gross - fee,
		haircut: deposit - gross
	};
}
function parseAmount(input) {
	const raw = input.trim();
	if (raw === "" || raw === ".") return null;
	if (!/^\d*\.?\d*$/.test(raw)) return null;
	const [w = "", f = ""] = (raw.endsWith(".") ? raw.slice(0, -1) : raw).split(".");
	if (f.length > 6) return null;
	if ((w === "" ? "0" : w).length > 12) return null;
	const whole = w === "" ? "0" : w;
	try {
		const frac = (f + "000000").slice(0, 6);
		return BigInt(whole) * SCALE + BigInt(frac);
	} catch {
		return null;
	}
}
function formatBase(base, minFrac = 2, maxFrac = 6) {
	const neg = base < 0n;
	const v = neg ? -base : base;
	const whole = v / SCALE;
	const sliced = (v % SCALE).toString().padStart(6, "0").slice(0, maxFrac);
	const trimmed = sliced.replace(/0+$/, "");
	const shown = trimmed.length >= minFrac ? trimmed : sliced.slice(0, Math.max(minFrac, trimmed.length));
	const grouped = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	const body = shown.length > 0 ? `${grouped}.${shown}` : grouped;
	return neg ? `−${body}` : body;
}
/** Input-field form: no grouping, trailing zeros stripped. */
function formatBaseRaw(base) {
	const whole = base / SCALE;
	const frac = (base % SCALE).toString().padStart(6, "0").replace(/0+$/, "");
	return frac ? `${whole.toString()}.${frac}` : whole.toString();
}
function formatWhen(iso) {
	const d = new Date(iso);
	return `${d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		timeZone: "UTC"
	})} · ${d.toLocaleTimeString("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
		timeZone: "UTC"
	})} UTC`;
}
function shortAddress(addr) {
	if (addr.length <= 10) return addr;
	return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
}
function bpsOf(part, whole) {
	if (whole <= 0n) return 0;
	const bps = part * 10000n / whole;
	return Number(bps) / 100;
}
function makeSig() {
	const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
	const bytes = /* @__PURE__ */ new Uint8Array(88);
	crypto.getRandomValues(bytes);
	let out = "";
	for (const b of bytes) out += alphabet[b % 58];
	return out;
}
var RATIO_LINES = [
	{
		label: "Parity",
		value: "1.000000",
		sign: ""
	},
	{
		label: "Ineligible supply left behind",
		value: "0.141200",
		sign: "−"
	},
	{
		label: "Decision-market discount",
		value: "0.016800",
		sign: "−"
	},
	{
		label: "Locked ratio",
		value: RATIO_LABEL,
		sign: "="
	}
];
function seeded(id, at, who, deposit, sig) {
	const q = quote(deposit);
	return {
		id,
		at,
		who,
		depositBase: deposit.toString(),
		receiveBase: q.net.toString(),
		sig,
		you: false
	};
}
var SEED_HISTORY = [
	seeded("m-a", "2026-11-27T21:14:00.000Z", "8kPq…wL2a", 500000000000n, "5YhGk3mN8pQ2rS4tU6vW9xYaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7p"),
	seeded("m-b", "2026-11-27T18:02:00.000Z", "3nRd…qT8c", 12500000000n, "3nRdQ8cT2uVwXyZaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7pQ8rS9tU"),
	seeded("m-c", "2026-11-26T09:41:00.000Z", "9sLm…bV4e", 80000000n, "9sLmB4eV2uVwXyZaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7pQ8rS9t")
];
var initial = {
	connected: false,
	fixBase: DEMO_FIX_BASE.toString(),
	mfixBase: "0",
	migratedBase: SEED_MIGRATED_BASE.toString(),
	history: SEED_HISTORY
};
var useDesk = create()(persist((set, get) => ({
	...initial,
	connect: () => set({ connected: true }),
	disconnect: () => set({ connected: false }),
	settle: (deposit, receive, sig) => {
		const fix = BigInt(get().fixBase) - deposit;
		const mfix = BigInt(get().mfixBase) + receive;
		const migrated = BigInt(get().migratedBase) + deposit;
		const receipt = {
			id: sig.slice(0, 12),
			at: (/* @__PURE__ */ new Date()).toISOString(),
			who: shortAddress(DEMO_WALLET),
			depositBase: deposit.toString(),
			receiveBase: receive.toString(),
			sig,
			you: true
		};
		set({
			fixBase: fix.toString(),
			mfixBase: mfix.toString(),
			migratedBase: migrated.toString(),
			history: [receipt, ...get().history].slice(0, 8)
		});
	},
	reset: () => set({
		...initial,
		history: SEED_HISTORY.map((r) => ({ ...r }))
	})
}), {
	name: "fixyswap-desk-v1",
	skipHydration: true,
	partialize: (s) => ({
		connected: s.connected,
		fixBase: s.fixBase,
		mfixBase: s.mfixBase,
		migratedBase: s.migratedBase,
		history: s.history
	})
}));
var FRACTIONS = [
	{
		id: "25",
		label: "25%",
		num: 1n,
		den: 4n
	},
	{
		id: "50",
		label: "50%",
		num: 1n,
		den: 2n
	},
	{
		id: "75",
		label: "75%",
		num: 3n,
		den: 4n
	},
	{
		id: "max",
		label: "Max",
		num: 1n,
		den: 1n
	}
];
function Desk() {
	const connected = useDesk((s) => s.connected);
	const fixBase = useDesk((s) => s.fixBase);
	const mfixBase = useDesk((s) => s.mfixBase);
	const migratedBase = useDesk((s) => s.migratedBase);
	const history = useDesk((s) => s.history);
	const connect = useDesk((s) => s.connect);
	const disconnect = useDesk((s) => s.disconnect);
	const settle = useDesk((s) => s.settle);
	const reset = useDesk((s) => s.reset);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [phase, setPhase] = (0, import_react.useState)("review");
	const [sig, setSig] = (0, import_react.useState)("");
	const run = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		useDesk.persist.rehydrate();
	}, []);
	const balance = BigInt(fixBase);
	const migrated = BigInt(migratedBase);
	const parsed = parseAmount(amount);
	const over = parsed !== null && parsed > balance;
	const activeQuote = parsed !== null && parsed > 0n && !over ? quote(parsed) : null;
	const shape = quote(1000000n);
	const barQuote = activeQuote ?? shape;
	function setFraction(num, den) {
		if (!connected) {
			setDialog("wallet");
			return;
		}
		setAmount(formatBaseRaw(balance * num / den));
	}
	function onAmount(value) {
		if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;
		const frac = value.split(".")[1];
		if (frac && frac.length > 6) return;
		setAmount(value);
	}
	function openReview() {
		if (!connected) {
			setDialog("wallet");
			return;
		}
		if (!activeQuote) return;
		setPhase("review");
		setSig("");
		setDialog("review");
	}
	function closeDialog() {
		run.current += 1;
		setDialog(null);
		if (phase === "done") setAmount("");
		setPhase("review");
	}
	async function confirm(q) {
		const id = ++run.current;
		setPhase("signing");
		await wait(900);
		if (run.current !== id) return;
		setPhase("confirming");
		await wait(1100);
		if (run.current !== id) return;
		const nextSig = makeSig();
		settle(q.deposit, q.net, nextSig);
		setSig(nextSig);
		setPhase("done");
	}
	const migratedPct = bpsOf(migrated, ELIGIBLE_BASE);
	const cta = ctaLabel(connected, parsed, over);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-ink text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-rule" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-medium tracking-tight",
									children: "FixySwap"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-sm text-mute sm:inline",
									children: "by PandataLabs"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-mute sm:hidden",
								children: "PandataLabs"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden h-11 items-center gap-2 rounded-full border border-line px-3 text-xs text-mute md:inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot size-1.5 rounded-full bg-gold" }), "Solana · demo ledger"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDialog("wallet"),
							className: "inline-flex h-11 items-center gap-2 rounded-full border border-line bg-panel px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4 text-gold" }), connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: shortAddress(DEMO_WALLET)
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connect" })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:py-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-gold uppercase",
								children: "Migration swap"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 max-w-xl text-3xl font-medium tracking-tight text-balance sm:text-5xl",
								children: "Leave Token-2022. Enter the MetaDAO mint."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 max-w-xl text-pretty text-mute",
								children: [
									"Deposit ",
									LEGACY.symbol,
									". FixySwap burns it and mints ",
									NEXT.symbol,
									" at the ratio locked by MetaDAO proposal #",
									PROPOSAL_ID,
									". Not a pool price."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-6 rounded-card border border-line bg-panel p-4 sm:p-5",
								onSubmit: (e) => {
									e.preventDefault();
									openReview();
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TokenField, {
										kind: "legacy",
										label: "You pay",
										symbol: LEGACY.symbol,
										name: LEGACY.name,
										standard: LEGACY.standard,
										value: amount,
										onChange: onAmount,
										over,
										footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-mono text-xs text-mute tabular-nums",
												children: [
													"Balance",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: over ? "text-danger" : "text-paper",
														children: connected ? formatBase(balance, 2, 2) : "—"
													}),
													" ",
													LEGACY.symbol
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex gap-1.5",
												children: FRACTIONS.map((f) => {
													const selected = connected && parsed !== null && parsed === balance * f.num / f.den && parsed > 0n;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setFraction(f.num, f.den),
														className: cn("h-11 rounded-full border px-3 font-mono text-xs transition-transform duration-150 ease-out active:scale-[0.96]", selected ? "border-gold text-gold" : "border-line text-mute hover:text-paper"),
														children: f.label
													}, f.id);
												})
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative my-3 flex items-center gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-line" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex max-w-full items-center justify-center gap-2 rounded-full border border-line bg-ink px-3 py-2 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-3.5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-xs text-paper tabular-nums",
													children: [
														"1 ",
														LEGACY.symbol,
														" = ",
														RATIO_LABEL,
														" ",
														NEXT.symbol
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-line" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-line bg-ink p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-panel",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-mute",
														children: "You receive"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "truncate text-sm font-medium",
														children: [NEXT.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 font-mono text-xs text-mute",
															children: NEXT.standard
														})]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												"aria-live": "polite",
												className: cn("mt-3 text-right font-mono text-3xl tabular-nums", activeQuote ? "text-paper" : "text-mute"),
												children: activeQuote ? formatBase(activeQuote.net) : "0.00"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2 text-right font-mono text-xs text-mute tabular-nums",
												children: [
													"Balance ",
													connected ? formatBase(BigInt(mfixBase)) : "—",
													" ",
													NEXT.symbol
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteBlock, { quote: activeQuote }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: connected && !activeQuote,
										className: "mt-4 h-12 w-full rounded-xl bg-gold text-base font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96] disabled:cursor-not-allowed disabled:bg-panel-2 disabled:text-mute disabled:active:scale-100",
										children: cta
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-center text-xs text-pretty text-mute",
										children: "Deterministic burn-and-mint. The preview signer settles a local ledger with the same math — no wallet extension required."
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "rail flex min-w-0 flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatioPanel, {
								bar: barQuote,
								labeled: activeQuote ? "This deposit" : "Per 1 FIX22"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowPanel, {
								migrated,
								pct: migratedPct
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { history })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "min-w-0 lg:col-span-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettlePath, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contracts, { onReset: reset })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletDialog, {
				open: dialog === "wallet",
				connected,
				fixBase: balance,
				mfixBase: BigInt(mfixBase),
				onOpenChange: (open) => {
					if (!open) closeDialog();
				},
				onConnect: () => {
					connect();
					setDialog(null);
				},
				onDisconnect: () => {
					disconnect();
					setDialog(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDialog, {
				open: dialog === "review",
				phase,
				sig,
				quote: activeQuote,
				onOpenChange: (open) => {
					if (!open) closeDialog();
				},
				onConfirm: () => {
					if (activeQuote) confirm(activeQuote);
				},
				onReject: () => {
					run.current += 1;
					setPhase("review");
				},
				onDone: closeDialog
			})
		]
	});
}
function ctaLabel(connected, parsed, over) {
	if (!connected) return "Connect signer";
	if (parsed === null || parsed === 0n) return "Enter an amount";
	if (over) return `Insufficient ${LEGACY.symbol}`;
	return "Review swap";
}
function TokenField({ label, symbol, name, standard, value, onChange, over, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-2xl border bg-ink p-4", over ? "border-danger" : "border-line"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-panel font-mono text-xs text-mute",
					children: "22"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-mute",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-sm font-medium",
						children: [name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2 font-mono text-xs text-mute",
							children: standard
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "sr-only",
				htmlFor: "pay-amount",
				children: [
					"Amount of ",
					symbol,
					" to swap"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "pay-amount",
				inputMode: "decimal",
				autoComplete: "off",
				placeholder: "0",
				value,
				onChange: (e) => onChange(e.target.value),
				className: cn("mt-3 w-full bg-transparent text-right font-mono text-3xl tabular-nums outline-none placeholder:text-mute/40", over ? "text-danger" : "text-paper")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-1.5",
				children: [
					"Token-2022",
					"Transfer fee",
					"Permanent delegate"
				].map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-line px-2 py-1 text-xs text-mute",
					children: chip
				}, chip))
			}),
			footer
		]
	});
}
function QuoteBlock({ quote: q }) {
	if (!q) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-4 text-sm text-mute",
		children: [
			"Quote uses the locked ratio, then a ",
			Number(FEE_BPS) / 100,
			"% migration fee. Nothing routes through an AMM."
		]
	});
	const rows = [
		{
			label: "At 1:1 you would receive",
			value: `${formatBase(q.deposit)} ${NEXT.symbol}`
		},
		{
			label: "Ratio adjustment",
			value: `−${formatBase(q.haircut)}`
		},
		{
			label: `Migration fee (${Number(FEE_BPS) / 100}%)`,
			value: `−${formatBase(q.fee)}`
		},
		{
			label: "You receive",
			value: `${formatBase(q.net)} ${NEXT.symbol}`,
			strong: true
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "mt-4 space-y-2",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: row.strong ? "text-paper" : "text-mute",
				children: row.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: cn("font-mono tabular-nums", row.strong ? "text-gold" : "text-paper"),
				children: row.value
			})]
		}, row.label))
	});
}
function RatioPanel({ bar, labeled }) {
	const net = bpsOf(bar.net, bar.deposit);
	const hair = bpsOf(bar.haircut, bar.deposit);
	const fee = Math.max(0, 100 - net - hair);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-panel p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "Adjusted ratio"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-full border border-line px-2 py-1 font-mono text-xs text-mute",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3 text-gold" }),
						"#",
						PROPOSAL_ID
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-mono text-4xl text-gold tabular-nums",
				children: RATIO_LABEL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-mute",
				children: [
					NEXT.symbol,
					" minted per 1 ",
					LEGACY.symbol,
					", before the fee."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 border-t border-line",
				children: RATIO_LINES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3 border-b border-line py-2 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-mute",
						children: line.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: cn("font-mono text-sm tabular-nums", line.sign === "=" ? "text-gold" : "text-paper"),
						children: [
							line.sign,
							" ",
							line.value
						]
					})]
				}, line.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-mute",
				children: labeled
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex h-1.5 overflow-hidden rounded-full bg-panel-2",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-gold",
						style: { width: `${net}%` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-mute",
						style: { width: `${hair}%` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-line",
						style: { width: `${fee}%` }
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-gold" }), " Received"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-mute" }), " Adjustment"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-line" }), " Fee"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-pretty text-mute",
				children: "Team, the old fee vault, and unclaimed allocations do not migrate, so the MetaDAO mint is smaller than legacy supply. The decision market cleared a further discount. Both are locked."
			})
		]
	});
}
function WindowPanel({ migrated, pct }) {
	const [closes, setCloses] = (0, import_react.useState)(WINDOW_CLOSE_LABEL);
	(0, import_react.useEffect)(() => {
		const close = Date.parse(WINDOW_CLOSE_ISO);
		const tick = () => {
			const ms = close - Date.now();
			if (ms <= 0) {
				setCloses("Window closed");
				return;
			}
			const d = Math.floor(ms / 864e5);
			const h = Math.floor(ms % 864e5 / 36e5);
			const m = Math.floor(ms % 36e5 / 6e4);
			setCloses(`${d}d ${h}h ${m}m`);
		};
		tick();
		const id = window.setInterval(tick, 3e4);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-panel p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Migration window"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-mono text-2xl tabular-nums",
				children: closes
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs text-mute",
				children: [
					"Closes ",
					WINDOW_CLOSE_LABEL,
					". Mint authority is renounced after."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 h-1.5 overflow-hidden rounded-full bg-panel-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-gold",
					style: { width: `${Math.min(100, pct)}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-xs text-mute tabular-nums",
				children: [
					formatBase(migrated, 0, 2),
					" / ",
					formatBase(ELIGIBLE_BASE, 0, 0),
					" ",
					LEGACY.symbol,
					" · ",
					pct.toFixed(2),
					"%"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-4 space-y-2 border-t border-line pt-3 text-sm text-mute",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Transfer fee (0.50%) is not repaid." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Permanent delegate is stripped. Futarchy vaults can hold ",
						NEXT.symbol,
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Unmigrated ",
						LEGACY.symbol,
						" stays on the legacy mint."
					] })
				]
			})
		]
	});
}
function Activity({ history }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-panel p-4 sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-sm font-medium",
			children: "Recent swaps"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 divide-y divide-line",
			children: history.slice(0, 5).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start justify-between gap-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-mute",
							children: tx.who
						}), tx.you ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-gold/50 px-1.5 py-0.5 text-xs text-gold",
							children: "You"
						}) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-mute",
						children: formatWhen(tx.at)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-right font-mono text-xs tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-mute",
						children: [
							"−",
							formatBase(BigInt(tx.depositBase), 2, 2),
							" ",
							LEGACY.symbol
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-gold",
						children: [
							"+",
							formatBase(BigInt(tx.receiveBase)),
							" ",
							NEXT.symbol
						]
					})]
				})]
			}, tx.id))
		})]
	});
}
function SettlePath() {
	const steps = [
		{
			n: "01",
			title: "Deposit",
			body: `${LEGACY.symbol} moves into the migration vault. Token-2022 extensions are read, not copied.`
		},
		{
			n: "02",
			title: "Burn",
			body: "The deposit is burned. Supply that never shows up here — team, fee vault, unclaimed — stays out."
		},
		{
			n: "03",
			title: "Mint",
			body: `${NEXT.symbol} is minted to you at the locked ratio, minus ${Number(FEE_BPS) / 100}% to the MetaDAO vault.`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-t border-line pt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-sm font-medium",
			children: "How a swap settles"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-4 grid gap-4 md:grid-cols-3",
			children: steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-card border border-line bg-panel p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-gold",
						children: step.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-medium",
						children: step.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-pretty text-mute",
						children: step.body
					})
				]
			}, step.n))
		})]
	});
}
function Spec() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6 overflow-hidden rounded-card border border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-3 gap-2 border-b border-line bg-panel px-4 py-3 text-xs text-mute",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-paper",
					children: LEGACY.symbol
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-gold",
					children: NEXT.symbol
				})
			]
		}), [
			[
				"Standard",
				"Token-2022",
				"MetaDAO mint"
			],
			[
				"Decimals",
				"6",
				"6"
			],
			[
				"Transfer fee",
				"0.50%",
				"None"
			],
			[
				"Permanent delegate",
				"Set",
				"None"
			],
			[
				"Futarchy vaults",
				"Incompatible",
				"Compatible"
			],
			[
				"After the window",
				"Still legacy",
				"Mint authority renounced"
			]
		].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-3 gap-2 border-b border-line px-4 py-3 text-sm last:border-b-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-mute",
					children: row[0]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row[1] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row[2] })
			]
		}, row[0]))]
	});
}
function Contracts({ onReset }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-6 border-t border-line pt-6 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Program accounts"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyRow, {
						label: "Migration program",
						value: ADDRESSES.program
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyRow, {
						label: `${LEGACY.symbol} mint`,
						value: ADDRESSES.legacyMint
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyRow, {
						label: `${NEXT.symbol} mint`,
						value: ADDRESSES.nextMint
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyRow, {
						label: "Fee vault",
						value: ADDRESSES.feeVault
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xl text-xs text-pretty text-mute",
					children: "FixySwap by PandataLabs. Hackathon build — unaudited. The desk is a demo ledger, not a mainnet deployment. Do not send real tokens to these addresses."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onReset,
					className: "h-11 rounded-full border border-line px-4 text-sm text-mute transition-transform duration-150 ease-out hover:text-paper active:scale-[0.96]",
					children: "Reset demo ledger"
				})]
			})
		]
	});
}
function CopyRow({ label, value }) {
	const [on, setOn] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => {
			navigator.clipboard.writeText(value).then(() => {
				setOn(true);
				window.setTimeout(() => setOn(false), 1200);
			});
		},
		className: "flex min-h-11 w-full items-center justify-between gap-3 border-b border-line text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-mute",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2 font-mono text-xs",
			children: [shortAddress(value), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5 text-mute" })]
		})]
	});
}
function WalletDialog({ open, connected, fixBase, mfixBase, onOpenChange, onConnect, onDisconnect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "modal-panel fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card border border-line bg-panel p-5 shadow-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-lg font-medium",
						children: connected ? "Signer" : "Connect a signer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-1 text-sm text-pretty text-mute",
						children: "Preview signer for the hackathon desk. Same ratio, fee, and burn-mint path as the program."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
						className: "flex size-11 items-center justify-center rounded-full border border-line text-mute hover:text-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Close"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 rounded-2xl border border-line bg-ink p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-11 items-center justify-center rounded-xl border border-gold/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: "PandataLabs preview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-mono text-xs text-mute",
								children: DEMO_WALLET
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 space-y-2 font-mono text-sm tabular-nums",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-mute",
								children: LEGACY.symbol
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatBase(fixBase, 2, 2) })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-mute",
								children: NEXT.symbol
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatBase(mfixBase) })]
						})]
					})]
				}),
				connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDisconnect,
					className: "mt-4 h-12 w-full rounded-xl border border-line text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
					children: "Disconnect"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onConnect,
					className: "mt-4 h-12 w-full rounded-xl bg-gold font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]",
					children: "Use preview signer"
				})
			]
		})] })
	});
}
function ReviewDialog({ open, phase, sig, quote: q, onOpenChange, onConfirm, onReject, onDone }) {
	const busy = phase === "signing" || phase === "confirming";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "modal-panel fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card border border-line bg-panel p-5",
			onPointerDownOutside: (e) => {
				if (busy) e.preventDefault();
			},
			onEscapeKeyDown: (e) => {
				if (busy) e.preventDefault();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-lg font-medium",
						children: phase === "done" ? "Swap settled" : "Review swap"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-1 text-sm text-mute",
						children: phase === "signing" ? "Approve the migration in the preview signer." : phase === "confirming" ? "Burning FIX22 and minting FIX." : phase === "done" ? "The demo ledger recorded the burn and the mint." : "Direct burn-and-mint. No slippage, no route."
					})] }), busy ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
						className: "flex size-11 items-center justify-center rounded-full border border-line text-mute hover:text-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Close"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 grid grid-cols-3 gap-2 font-mono text-xs",
					children: [
						["review", "Review"],
						["signing", "Sign"],
						["confirming", "Settle"]
					].map(([key, label], i) => {
						const active = [
							"review",
							"signing",
							"confirming",
							"done"
						].indexOf(phase) >= i;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: cn("rounded-full border px-2 py-2 text-center", active ? "border-gold text-gold" : "border-line text-mute"),
							children: label
						}, key);
					})
				}),
				q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-2 rounded-2xl border border-line bg-ink p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: `Pay ${LEGACY.symbol}`,
							v: formatBase(q.deposit, 2, 6)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Locked ratio",
							v: RATIO_LABEL
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Gross mint",
							v: formatBase(q.gross)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Fee",
							v: `−${formatBase(q.fee)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: `Receive ${NEXT.symbol}`,
							v: formatBase(q.net),
							gold: true
						})
					]
				}) : null,
				phase === "done" && sig ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						navigator.clipboard.writeText(sig);
					},
					className: "mt-3 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-line px-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-mute",
							children: "Signature"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-mono text-xs",
							children: sig
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4 shrink-0 text-gold" })]
				}) : null,
				phase === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onConfirm,
					className: "mt-4 h-12 w-full rounded-xl bg-gold font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]",
					children: "Confirm swap"
				}) : null,
				phase === "signing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReject,
						className: "h-12 rounded-xl border border-line text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Signing"]
					})]
				}) : null,
				phase === "confirming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Confirming"]
				}) : null,
				phase === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDone,
					className: "mt-4 h-12 w-full rounded-xl bg-gold font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]",
					children: "Done"
				}) : null
			]
		})] })
	});
}
function Row({ k, v, gold }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-baseline justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-mute",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: cn("font-mono tabular-nums", gold ? "text-gold" : "text-paper"),
			children: v
		})]
	});
}
function wait(ms) {
	return new Promise((resolve) => {
		window.setTimeout(resolve, ms);
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {});
}
//#endregion
export { Home as component };
