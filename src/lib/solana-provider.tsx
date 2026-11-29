import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import type { Adapter } from "@solana/wallet-adapter-base";
import { clusterApiUrl, type Cluster } from "@solana/web3.js";
import { SOLANA_CLUSTER } from "@/lib/migration";

const endpoint = clusterApiUrl(SOLANA_CLUSTER as Cluster);

export function SolanaProvider({ children }: { children: ReactNode }) {
  const [wallets, setWallets] = useState<Adapter[]>([]);

  useEffect(() => {
    let gone = false;
    void Promise.all([
      import("@solana/wallet-adapter-phantom"),
      import("@solana/wallet-adapter-solflare"),
    ]).then(([phantom, solflare]) => {
      if (gone) return;
      setWallets([new phantom.PhantomWalletAdapter(), new solflare.SolflareWalletAdapter()]);
    });
    return () => {
      gone = true;
    };
  }, []);

  const stableEndpoint = useMemo(() => endpoint, []);

  return (
    <ConnectionProvider endpoint={stableEndpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        {children}
      </WalletProvider>
    </ConnectionProvider>
  );
}
