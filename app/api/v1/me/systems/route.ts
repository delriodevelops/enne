import { NextRequest, NextResponse } from 'next/server';
import {
  attachParticipantCookie,
  getOrCreateParticipantId,
} from '@/src/features/compute/session';
import {
  createSystemRecord,
  listSystemsByParticipant,
} from '@/src/features/compute/store';
import { validateSystemPayload } from '@/src/features/compute/validation';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { participantId, isNew } = getOrCreateParticipantId(req);
  const systems = listSystemsByParticipant(participantId);
  const res = NextResponse.json(
    {
      systems,
      authMode: 'development-adapter',
      notice:
        'Sesión local de desarrollo. En producción, la propiedad de recursos se vinculará mediante Discord OAuth2.',
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
  if (isNew) attachParticipantCookie(res, participantId);
  return res;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  const parsed = validateSystemPayload(body, true);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { participantId, isNew } = getOrCreateParticipantId(req);
  const created = createSystemRecord(participantId, parsed.data);
  const res = NextResponse.json({ system: created }, { status: 201 });
  if (isNew) attachParticipantCookie(res, participantId);
  return res;
}
