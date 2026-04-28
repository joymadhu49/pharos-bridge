# PharosBridge

The first cross-chain on-ramp to **Pharos Network** — exclusive to **TopNod** wallet users. Powered by **LI.FI**.

Built for the [@Kiwi_Nod 100k $PROS bounty](https://x.com/Kiwi_Nod).

## Why

- **Drives TopNod installs** — wallet gate forces extension install before bridging.
- **Drives Pharos TVL** — every bridge tx lands on Pharos chainId `1672`.
- **Composes with LI.FI** — Day-1 partner of Pharos, no competition, only amplification.

## Stack

- Next.js 14 (App Router) + TypeScript
- `@lifi/widget` (cross-chain routing across 30+ chains)
- TopNod-only wallet gate (EIP-6963 + legacy `window.ethereum.isTopNod`)
- TailwindCSS, TopNod-themed

## Run

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>. Install TopNod from the [Chrome Web Store](https://chromewebstore.google.com/detail/topnod/dplmpomngmlplmdbloihfopnnakiddfm).

## Pharos chain config

| Field    | Value                          |
| -------- | ------------------------------ |
| Chain ID | `1672`                         |
| Symbol   | `PROS`                         |
| RPC      | `https://rpc.pharos.xyz`       |
| Explorer | `https://pharos.socialscan.io` |

LI.FI has Pharos as a Day-1 supported chain.

## License

MIT — open for TopNod team to fork or whitelabel.
