'use client';

import { LiFiWidget, WidgetSkeleton, type WidgetConfig } from '@lifi/widget';
import { ClientOnly } from './ClientOnly';
import { WidgetEvents } from './WidgetEvents';
import { PHAROS_CHAIN_ID, POPULAR_FROM_CHAINS } from '@/lib/chains';

const config: Partial<WidgetConfig> = {
  integrator: 'PharosBridge-TopNod',
  appearance: 'light',
  variant: 'compact',
  subvariant: 'default',
  toChain: PHAROS_CHAIN_ID,
  chains: {
    from: { allow: POPULAR_FROM_CHAINS },
    to: { allow: [PHAROS_CHAIN_ID] },
  },
  hiddenUI: ['poweredBy', 'walletMenu'],
  theme: {
    palette: {
      primary: { main: '#7B2CFF' },
      secondary: { main: '#22D3EE' },
    },
    shape: {
      borderRadius: 16,
      borderRadiusSecondary: 24,
    },
    typography: {
      fontFamily: 'Inter, system-ui, sans-serif',
    },
    container: {
      boxShadow: 'none',
      borderRadius: '24px',
      border: 'none',
      background: 'transparent',
    },
  },
};

export function BridgeWidget() {
  return (
    <ClientOnly fallback={<WidgetSkeleton config={config} />}>
      <LiFiWidget integrator={config.integrator!} config={config} />
      <WidgetEvents />
    </ClientOnly>
  );
}
