export const PHAROS_CHAIN_ID = 1672;

export const PHAROS_MAINNET = {
  id: PHAROS_CHAIN_ID,
  name: 'Pharos Mainnet',
  nativeCurrency: { name: 'Pharos', symbol: 'PROS', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.pharos.xyz'] },
    public: { http: ['https://rpc.pharos.xyz'] },
  },
  blockExplorers: {
    default: { name: 'PharosScan', url: 'https://pharos.socialscan.io' },
  },
} as const;

export const POPULAR_CHAINS = [PHAROS_CHAIN_ID, 1, 8453, 42161, 10, 137, 56];
