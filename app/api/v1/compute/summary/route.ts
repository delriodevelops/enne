import { NextResponse } from 'next/server';
import { getPublicComputeSummary } from '@/src/features/compute/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const summary = getPublicComputeSummary();
  return NextResponse.json(summary, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
