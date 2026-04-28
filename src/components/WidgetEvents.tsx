'use client';

import { useWidgetEvents, WidgetEvent, type Route, type RouteExecutionUpdate } from '@lifi/widget';
import { useEffect, useState } from 'react';

type Toast = { id: number; kind: 'info' | 'success' | 'error'; text: string };

export function WidgetEvents() {
  const events = useWidgetEvents();
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const push = (kind: Toast['kind'], text: string) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, kind, text }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 6000);
    };

    const onStarted = (route: Route) => {
      console.log('[PharosBridge] route started', route);
      push('info', `Bridging ${route.fromAmount} ${route.fromToken.symbol} → Pharos`);
    };
    const onCompleted = (route: Route) => {
      console.log('[PharosBridge] route completed', route);
      const lastTx = lastTxHash(route);
      push('success', `Landed on Pharos${lastTx ? ` · ${lastTx.slice(0, 10)}…` : ''}`);
      void persistTx(route);
    };
    const onFailed = (update: RouteExecutionUpdate) => {
      console.warn('[PharosBridge] route failed', update);
      push('error', 'Bridge failed. Check wallet + retry.');
    };

    events.on(WidgetEvent.RouteExecutionStarted, onStarted);
    events.on(WidgetEvent.RouteExecutionCompleted, onCompleted);
    events.on(WidgetEvent.RouteExecutionFailed, onFailed);

    return () => {
      events.off(WidgetEvent.RouteExecutionStarted, onStarted);
      events.off(WidgetEvent.RouteExecutionCompleted, onCompleted);
      events.off(WidgetEvent.RouteExecutionFailed, onFailed);
    };
  }, [events]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)] border text-sm font-medium animate-in fade-in slide-in-from-right-4 ${
            t.kind === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : t.kind === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-white border-topnod-border text-topnod-ink'
          }`}
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}

function lastTxHash(route: Route): string | undefined {
  for (let i = route.steps.length - 1; i >= 0; i--) {
    const step = route.steps[i] as unknown as {
      execution?: { process?: Array<{ txHash?: string }> };
    };
    const procs = step.execution?.process ?? [];
    for (let j = procs.length - 1; j >= 0; j--) {
      if (procs[j]?.txHash) return procs[j].txHash;
    }
  }
  return undefined;
}

async function persistTx(route: Route) {
  try {
    const lastTx = lastTxHash(route);
    if (!lastTx) return;
    const payload = {
      txHash: lastTx,
      fromChain: route.fromChainId,
      toChain: route.toChainId,
      fromToken: route.fromToken.symbol,
      toToken: route.toToken.symbol,
      fromAmount: route.fromAmount,
      toAmount: route.toAmount,
      fromAddress: route.fromAddress,
      toAddress: route.toAddress,
      ts: Date.now(),
    };
    await fetch('/api/bridges', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch (e) {
    console.warn('persistTx failed', e);
  }
}
