'use client';

import { TOPNOD_EXTENSION_URL } from '@/lib/topnod';
import { TopNodLogo } from './TopNodLogo';

export function InstallTopNodCard({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl border border-topnod-border shadow-sm p-8 flex flex-col items-center gap-6">
      <TopNodLogo className="text-3xl" />

      <div className="w-16 h-16 rounded-2xl bg-topnod-surface-alt flex items-center justify-center">
        <LockIcon />
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-topnod-ink">TopNod required</h1>
        <p className="text-topnod-muted">
          PharosBridge is exclusive to TopNod wallet users. Install the extension to continue.
        </p>
      </div>

      <a
        href={TOPNOD_EXTENSION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-4 rounded-pill bg-topnod-purple hover:bg-topnod-purple-deep transition-colors text-white font-semibold text-center"
      >
        Install TopNod
      </a>

      <button
        onClick={onRetry}
        className="text-topnod-ink font-semibold hover:text-topnod-purple transition-colors"
      >
        I've installed it — retry
      </button>
    </div>
  );
}

function LockIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-topnod-ink"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
