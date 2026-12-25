import { NextRequest, NextResponse } from 'next/server';
import { getOrCreateParticipantId } from '@/src/features/compute/session';
import {
  deleteSystemRecord,
  updateSystemRecord,
} from '@/src/features/compute/store';
import { validateSystemPayload } from '@/src/features/compute/validation';

export const dynamic = 'force-dynamic';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  const parsed = validateSystemPayload(body, false);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { participantId } = getOrCreateParticipantId(req);
  const updated = updateSystemRecord(participantId, id, parsed.data);
  if (!updated) {
    return NextResponse.json(
      { error: 'Recurso no encontrado o sin permiso de edición.' },
      { status: 404 }
    );
  }
  return NextResponse.json({ system: updated });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { participantId } = getOrCreateParticipantId(req);
  const ok = deleteSystemRecord(participantId, id);
  if (!ok) {
    return NextResponse.json(
      { error: 'Recurso no encontrado o sin permiso de eliminación.' },
      { status: 404 }
    );
  }
  return NextResponse.json({ deleted: true, id });
}
