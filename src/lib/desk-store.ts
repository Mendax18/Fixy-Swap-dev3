import { create } from "zustand";
import { persist } from "zustand/middleware";
import { shortAddress } from "@/lib/migration";

export type Receipt = {
  id: string;
  at: string;
  who: string;
  depositBase: string;
  receiveBase: string;
  sig: string;
  you: true;
};

type DeskState = {
  history: Receipt[];
  settle: (deposit: bigint, receive: bigint, sig: string, owner: string) => void;
};

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      history: [],
      settle: (deposit, receive, sig, owner) => {
        const receipt: Receipt = {
          id: sig.slice(0, 12),
          at: new Date().toISOString(),
          who: shortAddress(owner),
          depositBase: deposit.toString(),
          receiveBase: receive.toString(),
          sig,
          you: true,
        };
        set({ history: [receipt, ...get().history].slice(0, 8) });
      },
    }),
    {
      name: "fixyswap-desk-v2",
      skipHydration: true,
      partialize: (state) => ({ history: state.history }),
    },
  ),
);
