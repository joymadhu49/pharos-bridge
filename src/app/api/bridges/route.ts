import { NextResponse } from 'next/server';

type BridgeLog = {
  txHash: string;
  fromChain: number;
  toChain: number;
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  fromAddress: string;
  toAddress: string;
  ts: number;
};

const recent: BridgeLog[] = [];
const MAX = 100;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<BridgeLog>;
    if (!body.txHash || typeof body.txHash !== 'string') {
      return NextResponse.json({ error: 'txHash required' }, { status: 400 });
    }
    const entry: BridgeLog = {
      txHash: body.txHash,
      fromChain: Number(body.fromChain) || 0,
      toChain: Number(body.toChain) || 0,
      fromToken: String(body.fromToken ?? ''),
      toToken: String(body.toToken ?? ''),
      fromAmount: String(body.fromAmount ?? ''),
      toAmount: String(body.toAmount ?? ''),
      fromAddress: String(body.fromAddress ?? ''),
      toAddress: String(body.toAddress ?? ''),
      ts: Number(body.ts) || Date.now(),
    };
    recent.unshift(entry);
    if (recent.length > MAX) recent.length = MAX;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ count: recent.length, recent });
}
