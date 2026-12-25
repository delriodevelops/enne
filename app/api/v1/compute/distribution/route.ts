import { NextResponse } from 'next/server';
import { getPublicDistribution } from '@/src/features/compute/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const items = getPublicDistribution();
  return NextResponse.json(
    {
      items,
      totalSystems: items.length,
      notice: 'Distribución anónima de inventario autodeclarado.',
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
