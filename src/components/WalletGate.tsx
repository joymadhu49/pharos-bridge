'use client';

import { useEffect, useState } from 'react';
import { detectEip6963TopNod, getTopNodProvider, type TopNodProvider } from '@/lib/topnod';
import { InstallTopNodCard } from './InstallTopNodCard';

type GateState =
  | { status: 'detecting' }
  | { status: 'missing' }
  | { status: 'present'; provider: TopNodProvider };

export function WalletGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GateState>({ status: 'detecting' });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function detect() {
      const legacy = getTopNodProvider();
      if (legacy) {
        if (!cancelled) setState({ status: 'present', provider: legacy });
        return;
      }
      const eip6963 = await detectEip6963TopNod(800);
      if (cancelled) return;
      if (eip6963) setState({ status: 'present', provider: eip6963 });
      else setState({ status: 'missing' });
    }
    detect();
    return () => {
      cancelled = true;
    };
  }, [tick]);

  if (state.status === 'detecting') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-topnod-muted">Detecting TopNod…</div>
      </div>
    );
  }

  if (state.status === 'missing') {
    return <InstallTopNodCard onRetry={() => setTick((n) => n + 1)} />;
  }

  return <>{children}</>;
}
