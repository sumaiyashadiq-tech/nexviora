import { NextResponse } from 'next/server';
import { getQuizAttempt, toSafeAttemptPayload } from '@/lib/quiz-engine';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const attempt = getQuizAttempt(id);
  if (!attempt) {
    return NextResponse.json({ error: 'Attempt not found or expired.' }, { status: 404 });
  }
  return NextResponse.json(toSafeAttemptPayload(attempt));
}
