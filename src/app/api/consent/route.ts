import { NextResponse } from 'next/server';
import { z } from 'zod';

const CONSENT_VERSION = '2026-12-v1';

const consentSchema = z.object({
  decision: z.enum(['accepted', 'declined']),
  version: z.string().default(CONSENT_VERSION),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = consentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid consent payload.' }, { status: 400 });
  }

  const timestamp = new Date().toISOString();
  const response = NextResponse.json({
    ok: true,
    decision: parsed.data.decision,
    version: CONSENT_VERSION,
    recordedAt: timestamp,
  });

  response.cookies.set(
    'ss_consent',
    JSON.stringify({
      decision: parsed.data.decision,
      version: CONSENT_VERSION,
      recordedAt: timestamp,
    }),
    {
      httpOnly: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    },
  );

  return response;
}
