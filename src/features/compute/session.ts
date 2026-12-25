import crypto from 'node:crypto';
import type { NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'enne_dev_participant';

export function getOrCreateParticipantId(req: NextRequest): {
  participantId: string;
  isNew: boolean;
} {
  const existing = req.cookies.get(COOKIE_NAME)?.value;
  if (existing && /^[a-f0-9-]{16,64}$/i.test(existing)) {
    return { participantId: existing, isNew: false };
  }
  return { participantId: crypto.randomUUID(), isNew: true };
}

export function attachParticipantCookie(res: NextResponse, participantId: string) {
  res.cookies.set(COOKIE_NAME, participantId, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 90,
  });
}
