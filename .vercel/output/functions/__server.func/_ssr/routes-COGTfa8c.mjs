import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as LoaderCircle, c as Check, i as Lock, l as ArrowUpDown, n as Wallet, o as Droplets, s as Copy, t as X, u as ArrowLeftRight } from "../_libs/lucide-react.mjs";
import { a as SystemProgram, d as init_index_esm, i as PublicKey, o as Transaction, r as LAMPORTS_PER_SOL, s as TransactionInstruction } from "../_libs/@coral-xyz/anchor.mjs";
import { i as useConnection, n as useWallet } from "../_libs/@solana/wallet-adapter-react+[...].mjs";
import { _ as shortAddress, a as NEXT, c as SOLANA_CLUSTER, d as bpsOf, f as formatBase, g as quote, h as parseAmount, i as LEGACY, l as WINDOW_CLOSE_ISO, m as formatWhen, n as ADDRESSES, o as PROPOSAL_ID, p as formatBaseRaw, r as FEE_BPS, s as RATIO_LINES, u as WINDOW_CLOSE_LABEL } from "./router-CqE3E4dU.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { Buffer } from "buffer";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-COGTfa8c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
init_index_esm();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn("text-gold", className),
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "16",
			cy: "16",
			r: "13.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M10.2 13.2h8.2l-2.1-2.1M21.8 18.8h-8.2l2.1 2.1",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	});
}
var useDesk = create()(persist((set, get) => ({
	history: [],
	settle: (deposit, receive, sig, owner) => {
		set({ history: [{
			id: sig.slice(0, 12),
			at: (/* @__PURE__ */ new Date()).toISOString(),
			who: shortAddress(owner),
			depositBase: deposit.toString(),
			receiveBase: receive.toString(),
			sig,
			you: true
		}, ...get().history].slice(0, 8) });
	}
}), {
	name: "fixyswap-desk-v2",
	skipHydration: true,
	partialize: (state) => ({ history: state.history })
}));
globalThis.Buffer ??= Buffer;
var DEVNET_PROGRAM_ID = new PublicKey(ADDRESSES.program);
var OLD_MINT = new PublicKey(ADDRESSES.legacyMint);
var NEW_MINT = new PublicKey(ADDRESSES.nextMint);
var TOKEN_PROGRAM = new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
var TOKEN_2022 = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");
var ATA_PROGRAM = new PublicKey("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL");
var SWAP_IDL = {
	version: "0.1.0",
	name: "pdata_bridge",
	instructions: [{
		name: "swap",
		accounts: [
			{
				name: "pool",
				isMut: false,
				isSigner: false
			},
			{
				name: "vaultAuthority",
				isMut: false,
				isSigner: false
			},
			{
				name: "oldMint",
				isMut: true,
				isSigner: false
			},
			{
				name: "newMint",
				isMut: false,
				isSigner: false
			},
			{
				name: "userOldAta",
				isMut: true,
				isSigner: false
			},
			{
				name: "userNewAta",
				isMut: true,
				isSigner: false
			},
			{
				name: "vault",
				isMut: true,
				isSigner: false
			},
			{
				name: "user",
				isMut: true,
				isSigner: true
			},
			{
				name: "tokenProgram",
				isMut: false,
				isSigner: false
			},
			{
				name: "oldTokenProgram",
				isMut: false,
				isSigner: false
			},
			{
				name: "associatedTokenProgram",
				isMut: false,
				isSigner: false
			},
			{
				name: "systemProgram",
				isMut: false,
				isSigner: false
			}
		],
		args: [{
			name: "amountIn",
			type: "u64"
		}]
	}],
	accounts: [{
		name: "Pool",
		type: {
			kind: "struct",
			fields: [
				{
					name: "creator",
					type: "publicKey"
				},
				{
					name: "oldMint",
					type: "publicKey"
				},
				{
					name: "newMint",
					type: "publicKey"
				},
				{
					name: "numerator",
					type: "u64"
				},
				{
					name: "denominator",
					type: "u64"
				},
				{
					name: "vaultBump",
					type: "u8"
				},
				{
					name: "bump",
					type: "u8"
				}
			]
		}
	}]
};
async function loadAnchorCoders() {
	const { BorshAccountsCoder, BorshInstructionCoder, BN } = await import("../_libs/@coral-xyz/anchor.mjs").then((n) => n.t);
	return {
		swapCoder: new BorshInstructionCoder(SWAP_IDL),
		poolCoder: new BorshAccountsCoder(SWAP_IDL),
		BN
	};
}
var anchorCodersPromise = null;
function getAnchorCoders() {
	anchorCodersPromise ??= loadAnchorCoders();
	return anchorCodersPromise;
}
function pda(seeds) {
	return PublicKey.findProgramAddressSync(seeds, DEVNET_PROGRAM_ID)[0];
}
function poolAddress() {
	return pda([
		new TextEncoder().encode("pool"),
		OLD_MINT.toBytes(),
		NEW_MINT.toBytes()
	]);
}
function vaultAddress() {
	return pda([new TextEncoder().encode("vault"), poolAddress().toBytes()]);
}
function vaultAuthAddress() {
	return pda([new TextEncoder().encode("vault_auth"), poolAddress().toBytes()]);
}
function ata(owner, mint, tokenProgram) {
	return PublicKey.findProgramAddressSync([
		owner.toBytes(),
		tokenProgram.toBytes(),
		mint.toBytes()
	], ATA_PROGRAM)[0];
}
function explorerTx(signature) {
	return `https://solscan.io/tx/${signature}?cluster=${SOLANA_CLUSTER}`;
}
function explorerAddress(address) {
	return `https://solscan.io/account/${address}?cluster=${SOLANA_CLUSTER}`;
}
async function tokenAmount(connection, account) {
	try {
		const balance = await connection.getTokenAccountBalance(account);
		return BigInt(balance.value.amount);
	} catch {
		return 0n;
	}
}
async function readDesk(connection, owner) {
	const [old, next, vault] = await Promise.all([
		tokenAmount(connection, ata(owner, OLD_MINT, TOKEN_2022)),
		tokenAmount(connection, ata(owner, NEW_MINT, TOKEN_PROGRAM)),
		tokenAmount(connection, vaultAddress())
	]);
	return {
		old,
		next,
		vault
	};
}
function createAtaIx(payer, owner, mint, tokenProgram) {
	return new TransactionInstruction({
		programId: ATA_PROGRAM,
		keys: [
			{
				pubkey: payer,
				isSigner: true,
				isWritable: true
			},
			{
				pubkey: ata(owner, mint, tokenProgram),
				isSigner: false,
				isWritable: true
			},
			{
				pubkey: owner,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: mint,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: SystemProgram.programId,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: tokenProgram,
				isSigner: false,
				isWritable: false
			}
		],
		data: Uint8Array.of(1)
	});
}
async function send(connection, payer, ixs, signTransaction) {
	const tx = new Transaction().add(...ixs);
	tx.feePayer = payer;
	const { blockhash } = await connection.getLatestBlockhash("confirmed");
	tx.recentBlockhash = blockhash;
	const signed = await signTransaction(tx);
	return connection.sendRawTransaction(signed.serialize(), { skipPreflight: false });
}
async function assertPoolConfiguration(connection) {
	const address = poolAddress();
	const info = await connection.getAccountInfo(address, "confirmed");
	if (!info || !info.owner.equals(DEVNET_PROGRAM_ID)) throw new Error("The configured Devnet pool is not initialized for these token mints.");
	const { poolCoder } = await getAnchorCoders();
	const state = poolCoder.decode("Pool", info.data);
	if (!state.oldMint.equals(OLD_MINT) || !state.newMint.equals(NEW_MINT) || state.numerator.toString() !== "1" || state.denominator.toString() !== "1") throw new Error("The Devnet pool configuration does not match the displayed 1:1 swap.");
}
async function sendSwap(input) {
	if (input.amount <= 0n) throw new Error("Swap amount must be greater than zero.");
	await assertPoolConfiguration(input.connection);
	const pool = poolAddress();
	const { swapCoder, BN } = await getAnchorCoders();
	const ix = new TransactionInstruction({
		programId: DEVNET_PROGRAM_ID,
		keys: [
			{
				pubkey: pool,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: vaultAuthAddress(),
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: OLD_MINT,
				isSigner: false,
				isWritable: true
			},
			{
				pubkey: NEW_MINT,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: ata(input.payer, OLD_MINT, TOKEN_2022),
				isSigner: false,
				isWritable: true
			},
			{
				pubkey: ata(input.payer, NEW_MINT, TOKEN_PROGRAM),
				isSigner: false,
				isWritable: true
			},
			{
				pubkey: vaultAddress(),
				isSigner: false,
				isWritable: true
			},
			{
				pubkey: input.payer,
				isSigner: true,
				isWritable: true
			},
			{
				pubkey: TOKEN_PROGRAM,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: TOKEN_2022,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: ATA_PROGRAM,
				isSigner: false,
				isWritable: false
			},
			{
				pubkey: SystemProgram.programId,
				isSigner: false,
				isWritable: false
			}
		],
		data: swapCoder.encode("swap", { amountIn: new BN(input.amount.toString()) })
	});
	const prepare = createAtaIx(input.payer, input.payer, NEW_MINT, TOKEN_PROGRAM);
	return send(input.connection, input.payer, [prepare, ix], input.signTransaction);
}
var LANES = [{
	id: "swap",
	label: "Swap",
	icon: ArrowLeftRight
}, {
	id: "pool",
	label: "Pool",
	icon: Droplets
}];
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
	const history = useDesk((s) => s.history);
	const settle = useDesk((s) => s.settle);
	const { connection } = useConnection();
	const { publicKey, connected: walletOn, signTransaction } = useWallet();
	const live = walletOn && publicKey != null;
	const [amount, setAmount] = (0, import_react.useState)("");
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [phase, setPhase] = (0, import_react.useState)("review");
	const [sig, setSig] = (0, import_react.useState)("");
	const [txError, setTxError] = (0, import_react.useState)("");
	const [chain, setChain] = (0, import_react.useState)(null);
	const [lane, setLane] = (0, import_react.useState)("swap");
	const run = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		useDesk.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!publicKey) {
			setChain(null);
			return;
		}
		let gone = false;
		readDesk(connection, publicKey).then((next) => {
			if (!gone) setChain(next);
		});
		return () => {
			gone = true;
		};
	}, [connection, publicKey]);
	const spendable = live && chain ? chain.old : 0n;
	const parsed = parseAmount(amount);
	const over = live && parsed !== null && parsed > spendable;
	const activeQuote = parsed !== null && parsed > 0n && !over ? quote(parsed) : null;
	const vaultShort = Boolean(live && chain && activeQuote && activeQuote.net > chain.vault);
	const barQuote = activeQuote ?? quote(1000000n);
	function setFraction(num, den) {
		if (!live) {
			setDialog("wallet");
			return;
		}
		setAmount(formatBaseRaw(spendable * num / den));
	}
	function onAmount(value) {
		if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;
		const frac = value.split(".")[1];
		if (frac && frac.length > 6) return;
		setAmount(value);
	}
	function openReview() {
		if (!live) {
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
	async function confirm(q) {
		const id = ++run.current;
		setTxError("");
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
				signTransaction
			});
			if (run.current !== id) return;
			setPhase("confirming");
			if ((await connection.confirmTransaction(signature, "confirmed")).value.err) throw new Error("The swap failed on Devnet.");
			if (run.current !== id) return;
			settle(q.deposit, q.net, signature, publicKey.toBase58());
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
	const cta = vaultShort ? "Vault is short" : ctaLabel(live, parsed, over);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "stage min-h-screen text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line/70 bg-ink/70 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-9 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 leading-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-lg font-medium tracking-tight",
									children: ["Fixy", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gold",
										children: "SWAP"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 hidden text-xs text-mute sm:block",
									children: "PandataLabs"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-1 rounded-full border border-line bg-ink/80 p-1 md:flex",
							"aria-label": "Desk",
							children: LANES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaneButton, {
								item,
								active: lane === item.id,
								onSelect: setLane
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDialog("wallet"),
								className: "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-panel px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4 text-gold" }), live && publicKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs",
									children: shortAddress(publicKey.toBase58())
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connect" })]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex gap-1 overflow-x-auto px-4 pb-3 md:hidden",
					"aria-label": "Desk",
					children: LANES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaneButton, {
						item,
						active: lane === item.id,
						onSelect: setLane
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto w-full min-w-0 max-w-6xl px-4 py-6 sm:px-6 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "sr-only",
						children: "FixySwap by PandataLabs. Migrate Token-2022 into the MetaDAO mint."
					}),
					lane === "swap" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatCoins, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "relative z-10 mt-1 rounded-[1.6rem] border border-line bg-panel/95 p-3 shadow-[0_24px_80px_rgb(0_0_0/0.45)] sm:-mt-2 sm:p-4",
								onSubmit: (e) => {
									e.preventDefault();
									openReview();
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwapRow, {
										coin: "/coins/fix-dark.png",
										symbol: LEGACY.symbol,
										value: amount,
										onChange: onAmount,
										placeholder: "0.0",
										over,
										balance: live ? chain ? formatBase(chain.old, 2, 2) : "…" : "—",
										input: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative z-10 -my-3 flex justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex size-11 items-center justify-center rounded-full border border-gold/50 bg-ink text-gold shadow-[0_0_18px_color-mix(in_srgb,var(--color-gold)_55%,transparent)]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "size-4" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-ink/80 px-3 py-3 sm:px-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex shrink-0 items-center gap-2 rounded-full bg-panel py-1 pr-3 pl-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/coins/fix-orange.png",
													alt: "",
													className: "size-9 rounded-full"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-medium",
													children: NEXT.symbol
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												"aria-live": "polite",
												className: cn("min-w-0 flex-1 text-right font-mono text-2xl tabular-nums", activeQuote ? "text-paper" : "text-mute"),
												children: activeQuote ? formatBase(activeQuote.net, 1, 2) : "0.0"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 text-right font-mono text-xs text-mute tabular-nums",
											children: [
												"Balance:",
												" ",
												live ? chain ? formatBase(chain.next, 2, 2) : "…" : "—"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex flex-wrap justify-end gap-1.5 px-1",
										children: FRACTIONS.map((f) => {
											const selected = live && parsed !== null && parsed === spendable * f.num / f.den && parsed > 0n;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setFraction(f.num, f.den),
												className: cn("h-11 rounded-full border px-3 font-mono text-xs transition-transform duration-150 ease-out active:scale-[0.96]", selected ? "border-gold text-gold" : "border-line text-mute hover:text-paper"),
												children: f.label
											}, f.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteBlock, { quote: activeQuote }),
									txError && dialog !== "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-center text-xs text-danger",
										children: txError
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: live && (!activeQuote || vaultShort),
										className: "mt-4 h-14 w-full rounded-full bg-gold text-lg font-medium text-ink shadow-[0_8px_32px_color-mix(in_srgb,var(--color-gold)_45%,transparent)] transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96] disabled:cursor-not-allowed disabled:bg-panel-2 disabled:text-mute disabled:shadow-none disabled:active:scale-100",
										children: cta === "Review swap" ? "Swap" : cta
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 text-center text-xs text-pretty text-mute",
										children: [
											"1 ",
											LEGACY.symbol,
											" burns for ",
											"1",
											" ",
											NEXT.symbol,
											" from the Devnet vault."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "plinth",
								"aria-hidden": "true"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaneNote, {
						lane,
						onSwap: () => setLane("swap")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-12 grid max-w-5xl items-start gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatioPanel, {
							bar: barQuote,
							labeled: activeQuote ? "This deposit" : "Per 1 PDATA"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowPanel, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mt-4 min-w-0 max-w-5xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { history })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto min-w-0 max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettlePath, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contracts, {})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletDialog, {
				open: dialog === "wallet",
				onOpenChange: (open) => {
					if (!open) closeDialog();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDialog, {
				open: dialog === "review",
				phase,
				sig,
				error: txError,
				quote: activeQuote,
				onOpenChange: (open) => {
					if (!open) closeDialog();
				},
				onConfirm: () => {
					if (activeQuote) confirm(activeQuote);
				},
				onDone: closeDialog
			})
		]
	});
}
function ctaLabel(connected, parsed, over) {
	if (!connected) return "Connect wallet";
	if (parsed === null || parsed === 0n) return "Enter an amount";
	if (over) return `Insufficient ${LEGACY.symbol}`;
	return "Review swap";
}
function LaneButton({ item, active, onSelect }) {
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onSelect(item.id),
		className: cn("inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]", active ? "bg-gold text-ink" : "text-mute hover:text-paper"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), item.label]
	});
}
function FloatCoins() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mx-auto h-44 w-full sm:h-64",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit-ring" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/coins/fix-dark.png",
				alt: "",
				className: "coin coin-a"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/coins/fix-orange.png",
				alt: "",
				className: "coin coin-b"
			})
		]
	});
}
function SwapRow({ coin, symbol, value, onChange, placeholder, over, balance }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-2xl bg-ink/80 px-3 py-3 sm:px-4", over && "ring-1 ring-danger"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex shrink-0 items-center gap-2 rounded-full bg-panel py-1 pr-3 pl-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: coin,
						alt: "",
						className: "size-9 rounded-full"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-medium",
						children: symbol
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
					placeholder,
					value,
					onChange: (e) => onChange(e.target.value),
					className: cn("min-w-0 flex-1 bg-transparent text-right font-mono text-2xl tabular-nums outline-none placeholder:text-mute/40", over ? "text-danger" : "text-paper")
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: cn("mt-2 text-right font-mono text-xs tabular-nums", over ? "text-danger" : "text-mute"),
			children: ["Balance: ", balance]
		})]
	});
}
function LaneNote({ lane, onSwap }) {
	const copy = {
		swap: "Burn PDATA. The vault pays umeta at the pool rate.",
		pool: "The umeta vault is already funded on Devnet. This screen only runs the swap."
	}[lane];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative mx-auto mt-16 max-w-md rounded-[1.6rem] border border-line bg-panel p-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg font-medium capitalize",
				children: lane
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-pretty text-mute",
				children: copy
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onSwap,
				className: "mt-5 h-12 rounded-full bg-gold px-6 font-medium text-ink transition-transform duration-150 ease-out hover:bg-gold-hot active:scale-[0.96]",
				children: "Back to swap"
			})
		]
	});
}
function QuoteBlock({ quote: q }) {
	if (!q) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-center text-xs text-pretty text-mute",
		children: "Pool rate on Devnet. No fee."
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
				className: cn("min-w-0 text-pretty", row.strong ? "text-paper" : "text-mute"),
				children: row.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: cn("shrink-0 font-mono tabular-nums", row.strong ? "text-gold" : "text-paper"),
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
				className: "mt-3 font-mono text-3xl text-gold tabular-nums sm:text-4xl",
				children: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-mute",
				children: [
					NEXT.symbol,
					" paid from the vault per 1 ",
					LEGACY.symbol,
					"."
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
function WindowPanel() {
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "Migration window"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-line px-2 py-1 text-xs text-mute",
					children: "Devnet"
				})]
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
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Recent swaps"
			}),
			history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-mute",
				children: "Your confirmed swaps will appear here."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: history.slice(0, 5).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3",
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
			})
		]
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
			className: "grid grid-cols-3 gap-2 border-b border-line px-3 py-3 text-xs last:border-b-0 sm:px-4 sm:text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 text-pretty text-mute",
					children: row[0]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 text-pretty",
					children: row[1]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 text-pretty",
					children: row[2]
				})
			]
		}, row[0]))]
	});
}
function Contracts() {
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
						label: "umeta vault",
						value: ADDRESSES.feeVault
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-xl text-xs text-pretty text-mute",
				children: "FixySwap by PandataLabs. Hackathon build — unaudited. Wallet traffic is Devnet only. Do not send mainnet tokens to these addresses."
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
function WalletDialog({ open, onOpenChange }) {
	const { publicKey, connected, wallets, wallet, select, connect, disconnect, connecting } = useWallet();
	const { connection } = useConnection();
	const [sol, setSol] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const want = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!publicKey) {
			setSol(null);
			return;
		}
		let gone = false;
		connection.getBalance(publicKey).then((lamports) => {
			if (!gone) setSol(lamports / LAMPORTS_PER_SOL);
		});
		return () => {
			gone = true;
		};
	}, [connection, publicKey]);
	(0, import_react.useEffect)(() => {
		if (!want.current || !wallet || connected) return;
		if (wallet.adapter.name !== want.current) return;
		want.current = null;
		connect().catch((err) => {
			setError(err instanceof Error ? err.message : "Could not connect.");
		});
	}, [
		wallet,
		connected,
		connect
	]);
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
						children: connected ? "Devnet wallet" : "Connect a wallet"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-1 text-sm text-pretty text-mute",
						children: "Connect a wallet to read your Devnet balances and submit a real on-chain swap."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
						className: "flex size-11 items-center justify-center rounded-full border border-line text-mute hover:text-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Close"
						})]
					})]
				}),
				connected && publicKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 rounded-2xl border border-line bg-ink p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gold",
							children: "Devnet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 truncate font-mono text-sm",
							children: publicKey.toBase58()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-sm text-mute tabular-nums",
							children: sol == null ? "Reading balance…" : `${sol.toFixed(4)} SOL`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: explorerAddress(publicKey.toBase58()),
							target: "_blank",
							rel: "noreferrer",
							className: "mt-3 inline-flex text-sm text-gold",
							children: "View on Solscan"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2",
					children: wallets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-2xl border border-line px-4 py-3 text-sm text-mute",
						children: "Looking for Phantom and Solflare…"
					}) : wallets.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: connecting,
						onClick: () => {
							setError("");
							want.current = w.adapter.name;
							select(w.adapter.name);
						},
						className: "flex h-12 w-full items-center justify-between rounded-xl border border-line px-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w.adapter.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-mute",
							children: w.readyState === "Installed" ? "Detected" : "Install"
						})]
					}) }, w.adapter.name))
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-danger",
					children: error
				}) : null,
				connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						disconnect();
					},
					className: "mt-4 h-12 w-full rounded-xl border border-line text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
					children: "Disconnect"
				}) : null
			]
		})] })
	});
}
function ReviewDialog({ open, phase, sig, error, quote: q, onOpenChange, onConfirm, onDone }) {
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
						children: phase === "signing" ? "Approve the swap in your wallet. Network must be Devnet." : phase === "confirming" ? "Waiting for the Devnet confirmation." : phase === "done" ? "PDATA was burned. umeta left the vault." : "Burns PDATA and pays umeta from the vault. Rate 1:1."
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
							k: "Rate",
							v: "1"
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
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pretty text-danger",
					children: error
				}) : null,
				phase === "done" && sig ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: explorerTx(sig),
					target: "_blank",
					rel: "noreferrer",
					className: "mt-3 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-line px-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-mute",
							children: "Devnet transaction signature"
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
					className: "mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Signing"]
				}) : null,
				phase === "confirming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-panel-2 text-sm text-mute",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Confirming on Devnet"]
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
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {});
}
//#endregion
export { Home as component };
