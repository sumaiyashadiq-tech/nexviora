import { NextResponse } from 'next/server';
import { getQuizAttempt, toAttemptResultPayload } from '@/lib/quiz-engine';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const attempt = getQuizAttempt(id);
  if (!attempt) {
    return NextResponse.json({ error: 'Attempt not found.' }, { status: 404 });
  }
  const result = toAttemptResultPayload(attempt);
  if (!result) {
    return NextResponse.json(
      { error: 'Results and answer explanations are withheld until submission.' },
      { status: 403 },
    );
  }
  return NextResponse.json(result);
}
