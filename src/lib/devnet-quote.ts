import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
  type TransactionSignature,
} from "@solana/web3.js";

export const DEVNET_PROGRAM_ID = new PublicKey("4DBeGjnDmfzKQR71fym4sidxAmRFtx9W4t318ZKALP3d");
export const OLD_MINT = new PublicKey("ELArgtmeiKHkdYLWqqnkhMaodW2vP4GiCSGGv9yxmxuS");
export const NEW_MINT = new PublicKey("4LNqLyCgrCMxNzbiP7WkTLhocf6pdAQ8e82VbrMVU6Ea");
export const MINT_AUTHORITY = new PublicKey("Cxk9TPc77zVqbtTrHFHq9yv4VZy78xnK36KGC1JZp2bc");

const TOKEN_PROGRAM = new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
const TOKEN_2022 = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");
const ATA_PROGRAM = new PublicKey("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL");
const SWAP_DISC = new Uint8Array([0xf8, 0xc6, 0x9e, 0x91, 0xe1, 0x75, 0x87, 0xc8]);

export type ChainDesk = {
  old: bigint;
  next: bigint;
  vault: bigint;
};

function u64le(value: bigint) {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigUint64(0, value, true);
  return bytes;
}

function concat(parts: Uint8Array[]) {
  const out = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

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
  return `https://solscan.io/tx/${signature}?cluster=devnet`;
}

export function explorerAddress(address: string) {
  return `https://solscan.io/account/${address}?cluster=devnet`;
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

async function send(connection: Connection, payer: PublicKey, ixs: TransactionInstruction[], signTransaction: (tx: Transaction) => Promise<Transaction>) {
  const tx = new Transaction().add(...ixs);
  tx.feePayer = payer;
  const { blockhash } = await connection.getLatestBlockhash("confirmed");
  tx.recentBlockhash = blockhash;
  const signed = await signTransaction(tx);
  return connection.sendRawTransaction(signed.serialize(), { skipPreflight: false });
}

export async function sendSwap(input: {
  connection: Connection;
  payer: PublicKey;
  amount: bigint;
  signTransaction: (tx: Transaction) => Promise<Transaction>;
}): Promise<TransactionSignature> {
  const pool = poolAddress();
  const ix = new TransactionInstruction({
    programId: DEVNET_PROGRAM_ID,
    keys: [
      { pubkey: pool, isSigner: false, isWritable: true },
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
    data: concat([SWAP_DISC, u64le(input.amount)]) as unknown as Buffer,
  });
  const prepare = createAtaIx(input.payer, input.payer, NEW_MINT, TOKEN_PROGRAM);
  return send(input.connection, input.payer, [prepare, ix], input.signTransaction);
}

export async function mintTestTokens(input: {
  connection: Connection;
  payer: PublicKey;
  amount: bigint;
  signTransaction: (tx: Transaction) => Promise<Transaction>;
}): Promise<TransactionSignature> {
  const dest = ata(input.payer, OLD_MINT, TOKEN_2022);
  const mintIx = new TransactionInstruction({
    programId: TOKEN_2022,
    keys: [
      { pubkey: OLD_MINT, isSigner: false, isWritable: true },
      { pubkey: dest, isSigner: false, isWritable: true },
      { pubkey: input.payer, isSigner: true, isWritable: false },
    ],
    data: concat([Uint8Array.of(7), u64le(input.amount)]) as unknown as Buffer,
  });
  return send(
    input.connection,
    input.payer,
    [createAtaIx(input.payer, input.payer, OLD_MINT, TOKEN_2022), mintIx],
    input.signTransaction,
  );
}
