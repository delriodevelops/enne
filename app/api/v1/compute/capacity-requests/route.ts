import { NextResponse } from 'next/server';
import { getCapacityRequests } from '@/src/features/compute/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const requests = getCapacityRequests();
  return NextResponse.json(
    {
      requests,
      notice: 'Actualmente no hay ninguna campaña de computación activa.',
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
