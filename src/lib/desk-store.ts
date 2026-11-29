import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEMO_FIX_BASE,
  DEMO_WALLET,
  quote,
  SEED_MIGRATED_BASE,
  shortAddress,
} from "@/lib/migration";

export type Receipt = {
  id: string;
  at: string;
  who: string;
  depositBase: string;
  receiveBase: string;
  sig: string;
  you: boolean;
};

function seeded(id: string, at: string, who: string, deposit: bigint, sig: string): Receipt {
  const q = quote(deposit);
  return {
    id,
    at,
    who,
    depositBase: deposit.toString(),
    receiveBase: q.net.toString(),
    sig,
    you: false,
  };
}

export const SEED_HISTORY: Receipt[] = [
  seeded(
    "m-a",
    "2026-11-27T21:14:00.000Z",
    "8kPq…wL2a",
    500_000_000_000n,
    "5YhGk3mN8pQ2rS4tU6vW9xYaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7p",
  ),
  seeded(
    "m-b",
    "2026-11-27T18:02:00.000Z",
    "3nRd…qT8c",
    12_500_000_000n,
    "3nRdQ8cT2uVwXyZaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7pQ8rS9tU",
  ),
  seeded(
    "m-c",
    "2026-11-26T09:41:00.000Z",
    "9sLm…bV4e",
    80_000_000n,
    "9sLmB4eV2uVwXyZaBcDeFgHjKmNpQrStUvWxYz1aB2cD3eF4gH5jK6mN7pQ8rS9t",
  ),
];

type DeskState = {
  connected: boolean;
  fixBase: string;
  mfixBase: string;
  migratedBase: string;
  history: Receipt[];
  connect: () => void;
  disconnect: () => void;
  settle: (deposit: bigint, receive: bigint, sig: string) => void;
  reset: () => void;
};

const initial = {
  connected: false,
  fixBase: DEMO_FIX_BASE.toString(),
  mfixBase: "0",
  migratedBase: SEED_MIGRATED_BASE.toString(),
  history: SEED_HISTORY,
};

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      ...initial,
      connect: () => set({ connected: true }),
      disconnect: () => set({ connected: false }),
      settle: (deposit, receive, sig) => {
        const fix = BigInt(get().fixBase) - deposit;
        const mfix = BigInt(get().mfixBase) + receive;
        const migrated = BigInt(get().migratedBase) + deposit;
        const receipt: Receipt = {
          id: sig.slice(0, 12),
          at: new Date().toISOString(),
          who: shortAddress(DEMO_WALLET),
          depositBase: deposit.toString(),
          receiveBase: receive.toString(),
          sig,
          you: true,
        };
        set({
          fixBase: fix.toString(),
          mfixBase: mfix.toString(),
          migratedBase: migrated.toString(),
          history: [receipt, ...get().history].slice(0, 8),
        });
      },
      reset: () => set({ ...initial, history: SEED_HISTORY.map((r) => ({ ...r })) }),
    }),
    {
      name: "fixyswap-desk-v1",
      skipHydration: true,
      partialize: (s) => ({
        connected: s.connected,
        fixBase: s.fixBase,
        mfixBase: s.mfixBase,
        migratedBase: s.migratedBase,
        history: s.history,
      }),
    },
  ),
);

export function useDemoWallet() {
  return DEMO_WALLET;
}
