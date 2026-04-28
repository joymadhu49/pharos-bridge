# PharosBridge — KiwiNod $PROS Bounty Pitch

TopNod-gated LI.FI cross-chain bridge to Pharos Network. First-mover Day-1 funnel.

## Goal

Win share of 100,000 $PROS prize pool from @Kiwi_Nod by shipping a real, demo-able product that:
- Drives TopNod wallet installs (only TopNod users can use it)
- Drives Pharos on-chain activity (every bridge tx lands on Pharos)
- Composes with LI.FI's Day-1 Pharos partnership (amplifies, not competes)

## Pitch one-liner

> PharosBridge — first cross-chain on-ramp to Pharos exclusive to TopNod wallet users. LI.FI under hood. Day-1 liquidity funnel.

## References

- KiwiNod bounty: https://x.com/Kiwi_Nod (100k $PROS, 3 attempts, pitch via Twitter tag or Telegram t.me/Top_Nod)
- TopNod airdrop: https://topnod.com/activity/kiwinod-airdrop?source_caller=ui&shortlink=kiwinod&c=TopNodX_KiwiNod&pid=Social_twitter&af_xp=social
- TopNod Chrome extension: https://chromewebstore.google.com/detail/topnod/dplmpomngmlplmdbloihfopnnakiddfm
- LI.FI docs: https://docs.li.fi/introduction/introduction
- LI.FI Pharos Day-1 partner: https://x.com/lifiprotocol (announced)
- Pharos Network: @Pharos_Network on X

## Pre-flight (verify before coding)

1. **Install TopNod extension** — Chrome store link above
2. **Inspect injected provider** — DevTools console, check `window.topnod`, `window.ethereum`, custom keys. Document shape.
3. **Confirm Pharos on LI.FI** — `curl https://li.quest/v1/chains | jq '.chains[] | select(.name | test("Pharos"; "i"))'`
   - If supported → ship now
   - If not → pitch becomes "Day-1-ready, deploys when LI.FI adds Pharos chainId"
4. **Pharos chainId + RPC** — note testnet vs mainnet, native token, block explorer
5. **PROS token contract** — needed for leaderboard / display

## Stack

- Next.js 14 (App Router) + TypeScript
- wagmi v2 + viem
- `@lifi/widget` (fast path) OR `@lifi/sdk` (custom UI, slicker)
- TailwindCSS + shadcn/ui
- Vercel deploy
- Optional: Supabase for tx leaderboard (or pure on-chain events)

## Architecture

```
[User] → [TopNod extension check] → [LI.FI widget locked to Pharos dest] → [Pharos chain]
              ↓ no extension
         [Install TopNod CTA]
```

Wallet gate is the moat. No WalletConnect. No MetaMask fallback. TopNod only.

## Build steps

### 1. Scaffold
```bash
pnpm create next-app pharos-bridge --typescript --tailwind --app
cd pharos-bridge
pnpm add @lifi/widget @lifi/sdk wagmi viem @tanstack/react-query
pnpm add -D @types/node
```

### 2. TopNod-only wallet gate
- Detect injected provider (key TBD after pre-flight step 2)
- If missing → render install card with Chrome store link
- If present → init wagmi with custom connector wrapping TopNod provider
- Refuse to render bridge UI without TopNod

### 3. LI.FI integration
- Widget config:
  - `toChain = <Pharos chainId>`
  - `toChainLocked = true`
  - `fromChains = [1, 8453, 42161, 10, 137, ...]` (popular sources)
  - Theme matches TopNod purple/N1 brand
- OR SDK: build custom UI calling `getQuote`, `getStatus`, `executeRoute`

### 4. Proof / leaderboard
- Listen for successful bridge completion
- Append `{txHash, fromChain, toToken, amount, timestamp, address}` to Supabase
- Public `/leaderboard` page — proves "real on-chain activity" for judging axis #2

### 5. Polish
- Landing copy: "The only bridge to Pharos. TopNod required."
- Stats counter: bridges completed, total volume, unique wallets
- Footer: "Built for KiwiNod $PROS bounty | Open source"

### 6. Deploy
- Vercel (free tier fine)
- Custom domain optional (pharosbridge.xyz / .app)

## Deliverables for KiwiNod DM

1. GitHub repo (public, MIT, clean README)
2. Live URL
3. 30-second Loom screen recording: install TopNod → connect → bridge USDC Base→Pharos → land
4. Tweet thread tagging @Kiwi_Nod @Pharos_Network @lifiprotocol
5. Telegram DM to t.me/Top_Nod with same pitch + links

## Pitch text (Twitter/Telegram, 3 bullets)

> Built **PharosBridge** — TopNod-exclusive cross-chain bridge to @Pharos_Network. Live: [url]
>
> 1/ Drives TopNod installs (gated wallet) + Pharos TVL (every tx lands on Pharos). Day-1 ecosystem funnel.
> 2/ Powered by @lifiprotocol — composes with their Day-1 partnership, doesn't compete.
> 3/ Open-source MIT. Ready for TopNod team fork/whitelabel. GitHub: [url]

## Risks

- **Pharos not on LI.FI yet** → pitch shifts to "Day-1 ready" + show working code on testnet
- **TopNod provider undocumented** → fallback: detect extension via DOM/cookies, prompt user to copy address manually (worse UX, last resort)
- **Bounty saturation** → 3 attempts allowed, plus competitors. Differentiator = shipped product, not deck.

## Timeline

- Day 0 (tonight): pre-flight checks 1-5
- Day 1: scaffold + wallet gate + LI.FI widget wired
- Day 2: leaderboard + polish + deploy
- Day 3: Loom + DM KiwiNod

## Open decisions

- [ ] Widget vs SDK (widget = ~4hr, SDK = ~2 days, slicker)
- [ ] Domain name
- [ ] Leaderboard storage: Supabase vs on-chain events vs none for v1
- [ ] Brand: lean into TopNod purple/N1 or own identity
