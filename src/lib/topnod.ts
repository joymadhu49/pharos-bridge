export const TOPNOD_EXTENSION_URL =
  'https://chromewebstore.google.com/detail/topnod/dplmpomngmlplmdbloihfopnnakiddfm';

export type TopNodProvider = {
  isTopNod?: boolean;
  request: (args: { method: string; params?: unknown[] | object }) => Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
};

declare global {
  interface Window {
    topnod?: TopNodProvider;
    ethereum?: TopNodProvider & { providers?: TopNodProvider[] };
  }
}

export function getTopNodProvider(): TopNodProvider | null {
  if (typeof window === 'undefined') return null;

  if (window.topnod && typeof window.topnod.request === 'function') {
    return window.topnod;
  }

  const eth = window.ethereum;
  if (!eth) return null;

  if (Array.isArray(eth.providers)) {
    const match = eth.providers.find((p) => p.isTopNod);
    if (match) return match;
  }

  if (eth.isTopNod) return eth;

  return null;
}

export function detectEip6963TopNod(timeoutMs = 500): Promise<TopNodProvider | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    let resolved = false;
    const handler = (event: Event) => {
      const detail = (event as CustomEvent).detail as
        | { info: { name: string; rdns: string }; provider: TopNodProvider }
        | undefined;
      if (!detail) return;
      const { name, rdns } = detail.info;
      const isTopNod =
        /topnod/i.test(name) || /topnod/i.test(rdns) || detail.provider.isTopNod === true;
      if (isTopNod && !resolved) {
        resolved = true;
        resolve(detail.provider);
      }
    };
    window.addEventListener('eip6963:announceProvider', handler);
    window.dispatchEvent(new Event('eip6963:requestProvider'));
    setTimeout(() => {
      window.removeEventListener('eip6963:announceProvider', handler);
      if (!resolved) resolve(null);
    }, timeoutMs);
  });
}
