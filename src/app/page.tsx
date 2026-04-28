import { BridgeWidget } from '@/components/BridgeWidget';
import { TopNodLogo } from '@/components/TopNodLogo';
import { WalletGate } from '@/components/WalletGate';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-topnod-purple/10 blur-3xl" />
        <div className="absolute top-40 -right-40 w-[600px] h-[600px] rounded-full bg-topnod-accent/10 blur-3xl" />
      </div>

      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TopNodLogo />
          <span className="text-topnod-muted">×</span>
          <span className="font-semibold text-topnod-ink">PharosBridge</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-topnod-surface-alt">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-topnod-ink font-medium">Pharos Mainnet · live</span>
          </span>
          <a
            href="https://pharos.socialscan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-topnod-muted hover:text-topnod-purple"
          >
            Explorer ↗
          </a>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pt-12 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-topnod-purple/10 text-topnod-purple text-sm font-semibold mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-topnod-purple" />
          Day-1 partner of Pharos · Powered by LI.FI
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-topnod-ink leading-[1.05]">
          Bridge anything to <span className="topnod-logo-text">Pharos</span>.
        </h1>
        <p className="mt-5 text-lg md:text-xl text-topnod-muted max-w-2xl mx-auto">
          The first cross-chain on-ramp built exclusively for TopNod wallet users. 30+ source
          chains. One destination.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-[1fr_minmax(0,520px)] gap-8 items-start">
          <aside className="space-y-6 lg:pr-4 lg:pt-2">
            <FeatureCard
              title="TopNod-only access"
              body="Wallet-gated. Only TopNod extension users can bridge. No MetaMask, no WalletConnect."
              icon={<LockIcon />}
            />
            <FeatureCard
              title="LI.FI routing"
              body="Best price across 30+ DEXes and bridges. Routes auto-pick fastest, cheapest path."
              icon={<RouteIcon />}
            />
            <FeatureCard
              title="Settles on Pharos"
              body="Every transaction lands on chain 1672. Real on-chain proof, every bridge."
              icon={<ChainIcon />}
            />

            <div className="grid grid-cols-3 gap-3 pt-2">
              <Stat label="Chains" value="30+" />
              <Stat label="DEXes" value="500+" />
              <Stat label="Fee" value="0%" />
            </div>
          </aside>

          <div className="relative">
            <div className="absolute -inset-1 bg-topnod-gradient rounded-[28px] opacity-20 blur" />
            <div className="relative bg-white border border-topnod-border rounded-[24px] shadow-[0_24px_64px_-16px_rgba(123,44,255,0.25)] p-3 md:p-4">
              <WalletGate>
                <BridgeWidget />
              </WalletGate>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="border-t border-topnod-border pt-10 flex flex-wrap items-center justify-between gap-6">
          <span className="text-topnod-muted text-sm font-semibold uppercase tracking-wider">
            Trusted infrastructure
          </span>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-topnod-ink/70 font-semibold">
            <span>LI.FI</span>
            <span>Pharos</span>
            <span>TopNod</span>
            <span>wagmi</span>
            <span>viem</span>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-6 py-10 text-center text-sm text-topnod-muted border-t border-topnod-border">
        Built for the @Kiwi_Nod $PROS bounty · Open source · MIT
      </footer>
    </main>
  );
}

function FeatureCard({
  title,
  body,
  icon,
}: {
  title: string;
  body: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-topnod-border rounded-2xl p-5 hover:border-topnod-purple/40 transition-colors">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-topnod-purple/10 text-topnod-purple flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-topnod-ink">{title}</h3>
          <p className="text-sm text-topnod-muted mt-1 leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-topnod-surface-alt rounded-xl px-4 py-3 text-center">
      <div className="text-xl font-extrabold text-topnod-ink">{value}</div>
      <div className="text-xs text-topnod-muted mt-0.5 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M6 17V9a4 4 0 0 1 4-4h4M18 7v8a4 4 0 0 1-4 4h-4" />
    </svg>
  );
}

function ChainIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 17H7a5 5 0 0 1 0-10h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8" />
    </svg>
  );
}
