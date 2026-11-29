import type { Idl } from "@coral-xyz/anchor";
import { Buffer } from "buffer";
import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
  type TransactionSignature,
} from "@solana/web3.js";
import { ADDRESSES, SOLANA_CLUSTER } from "@/lib/migration";

globalThis.Buffer ??= Buffer;

export const DEVNET_PROGRAM_ID = new PublicKey(ADDRESSES.program);
export const OLD_MINT = new PublicKey(ADDRESSES.legacyMint);
export const NEW_MINT = new PublicKey(ADDRESSES.nextMint);

const TOKEN_PROGRAM = new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
const TOKEN_2022 = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");
const ATA_PROGRAM = new PublicKey("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL");

const SWAP_IDL: Idl = {
  version: "0.1.0",
  name: "pdata_bridge",
  instructions: [
    {
      name: "swap",
      accounts: [
        { name: "pool", isMut: false, isSigner: false },
        { name: "vaultAuthority", isMut: false, isSigner: false },
        { name: "oldMint", isMut: true, isSigner: false },
        { name: "newMint", isMut: false, isSigner: false },
        { name: "userOldAta", isMut: true, isSigner: false },
        { name: "userNewAta", isMut: true, isSigner: false },
        { name: "vault", isMut: true, isSigner: false },
        { name: "user", isMut: true, isSigner: true },
        { name: "tokenProgram", isMut: false, isSigner: false },
        { name: "oldTokenProgram", isMut: false, isSigner: false },
        { name: "associatedTokenProgram", isMut: false, isSigner: false },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [{ name: "amountIn", type: "u64" }],
    },
  ],
  accounts: [
    {
      name: "Pool",
      type: {
        kind: "struct",
        fields: [
          { name: "creator", type: "publicKey" },
          { name: "oldMint", type: "publicKey" },
          { name: "newMint", type: "publicKey" },
          { name: "numerator", type: "u64" },
          { name: "denominator", type: "u64" },
          { name: "vaultBump", type: "u8" },
          { name: "bump", type: "u8" },
        ],
      },
    },
  ],
};

async function loadAnchorCoders() {
  const { BorshAccountsCoder, BorshInstructionCoder, BN } = await import("@coral-xyz/anchor");
  return {
    swapCoder: new BorshInstructionCoder(SWAP_IDL),
    poolCoder: new BorshAccountsCoder(SWAP_IDL),
    BN,
  };
}

let anchorCodersPromise: ReturnType<typeof loadAnchorCoders> | null = null;

function getAnchorCoders() {
  anchorCodersPromise ??= loadAnchorCoders();
  return anchorCodersPromise;
}

export type ChainDesk = {
  old: bigint;
  next: bigint;
  vault: bigint;
};

function pda(seeds: (Uint8Array | Buffer)[]) {
  return PublicKey.findProgramAddressSync(seeds, DEVNET_PROGRAM_ID)[0];
}

export function poolAddress() {
  return pda([new TextEncoder().encode("pool"), OLD_MINT.toBytes(), NEW_MINT.toBytes()]);
}

export function vaultAddress() {
  return pda([new TextEncoder().encode("vault"), poolAddress().toBytes()]);
}

function vaultAuthAddress() {
  return pda([new TextEncoder().encode("vault_auth"), poolAddress().toBytes()]);
}

export function ata(owner: PublicKey, mint: PublicKey, tokenProgram: PublicKey) {
  return PublicKey.findProgramAddressSync(
    [owner.toBytes(), tokenProgram.toBytes(), mint.toBytes()],
    ATA_PROGRAM,
  )[0];
}

export function explorerTx(signature: string) {
  return `https://solscan.io/tx/${signature}?cluster=${SOLANA_CLUSTER}`;
}

export function explorerAddress(address: string) {
  return `https://solscan.io/account/${address}?cluster=${SOLANA_CLUSTER}`;
}

async function tokenAmount(connection: Connection, account: PublicKey) {
  try {
    const balance = await connection.getTokenAccountBalance(account);
    return BigInt(balance.value.amount);
  } catch {
    return 0n;
  }
}

export async function readDesk(connection: Connection, owner: PublicKey): Promise<ChainDesk> {
  const [old, next, vault] = await Promise.all([
    tokenAmount(connection, ata(owner, OLD_MINT, TOKEN_2022)),
    tokenAmount(connection, ata(owner, NEW_MINT, TOKEN_PROGRAM)),
    tokenAmount(connection, vaultAddress()),
  ]);
  return { old, next, vault };
}

function createAtaIx(payer: PublicKey, owner: PublicKey, mint: PublicKey, tokenProgram: PublicKey) {
  return new TransactionInstruction({
    programId: ATA_PROGRAM,
    keys: [
      { pubkey: payer, isSigner: true, isWritable: true },
      { pubkey: ata(owner, mint, tokenProgram), isSigner: false, isWritable: true },
      { pubkey: owner, isSigner: false, isWritable: false },
      { pubkey: mint, isSigner: false, isWritable: false },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
      { pubkey: tokenProgram, isSigner: false, isWritable: false },
    ],
    data: Uint8Array.of(1) as unknown as Buffer,
  });
}

async function send(
  connection: Connection,
  payer: PublicKey,
  ixs: TransactionInstruction[],
  signTransaction: (tx: Transaction) => Promise<Transaction>,
) {
  const tx = new Transaction().add(...ixs);
  tx.feePayer = payer;
  const { blockhash } = await connection.getLatestBlockhash("confirmed");
  tx.recentBlockhash = blockhash;
  const signed = await signTransaction(tx);
  return connection.sendRawTransaction(signed.serialize(), { skipPreflight: false });
}

async function assertPoolConfiguration(connection: Connection) {
  const address = poolAddress();
  const info = await connection.getAccountInfo(address, "confirmed");
  if (!info || !info.owner.equals(DEVNET_PROGRAM_ID)) {
    throw new Error("The configured Devnet pool is not initialized for these token mints.");
  }

  const { poolCoder } = await getAnchorCoders();
  const state = poolCoder.decode("Pool", info.data) as {
    oldMint: PublicKey;
    newMint: PublicKey;
    numerator: { toString(): string };
    denominator: { toString(): string };
  };
  if (
    !state.oldMint.equals(OLD_MINT) ||
    !state.newMint.equals(NEW_MINT) ||
    state.numerator.toString() !== "1" ||
    state.denominator.toString() !== "1"
  ) {
    throw new Error("The Devnet pool configuration does not match the displayed 1:1 swap.");
  }
}

export const DEMO_TRANSFER_LAMPORTS = 1_000_000n;

export async function sendDemoProof(input: {
  connection: Connection;
  payer: PublicKey;
  signTransaction: (tx: Transaction) => Promise<Transaction>;
}): Promise<TransactionSignature> {
  if (SOLANA_CLUSTER !== "devnet") throw new Error("Demo transactions are Devnet-only.");
  const instruction = SystemProgram.transfer({
    fromPubkey: input.payer,
    toPubkey: input.payer,
    lamports: Number(DEMO_TRANSFER_LAMPORTS),
  });
  return send(input.connection, input.payer, [instruction], input.signTransaction);
}

export async function sendSwap(input: {
  connection: Connection;
  payer: PublicKey;
  amount: bigint;
  signTransaction: (tx: Transaction) => Promise<Transaction>;
}): Promise<TransactionSignature> {
  if (input.amount <= 0n) throw new Error("Swap amount must be greater than zero.");
  await assertPoolConfiguration(input.connection);
  const pool = poolAddress();

  const { swapCoder, BN } = await getAnchorCoders();
  const ix = new TransactionInstruction({
    programId: DEVNET_PROGRAM_ID,
    keys: [
      { pubkey: pool, isSigner: false, isWritable: false },
      { pubkey: vaultAuthAddress(), isSigner: false, isWritable: false },
      { pubkey: OLD_MINT, isSigner: false, isWritable: true },
      { pubkey: NEW_MINT, isSigner: false, isWritable: false },
      { pubkey: ata(input.payer, OLD_MINT, TOKEN_2022), isSigner: false, isWritable: true },
      { pubkey: ata(input.payer, NEW_MINT, TOKEN_PROGRAM), isSigner: false, isWritable: true },
      { pubkey: vaultAddress(), isSigner: false, isWritable: true },
      { pubkey: input.payer, isSigner: true, isWritable: true },
      { pubkey: TOKEN_PROGRAM, isSigner: false, isWritable: false },
      { pubkey: TOKEN_2022, isSigner: false, isWritable: false },
      { pubkey: ATA_PROGRAM, isSigner: false, isWritable: false },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
    ],
    data: swapCoder.encode("swap", { amountIn: new BN(input.amount.toString()) }),
  });
  const prepare = createAtaIx(input.payer, input.payer, NEW_MINT, TOKEN_PROGRAM);
  return send(input.connection, input.payer, [prepare, ix], input.signTransaction);
}
