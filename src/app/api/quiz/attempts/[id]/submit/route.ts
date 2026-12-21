import { NextResponse } from 'next/server';
import { z } from 'zod';
import { submitQuizAttempt, toAttemptResultPayload } from '@/lib/quiz-engine';

const submitSchema = z.object({
  focusLossCount: z.number().int().min(0).max(999).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  let focusLossCount = 0;
  try {
    const body = (await request.json()) as unknown;
    const parsed = submitSchema.safeParse(body);
    if (parsed.success && parsed.data.focusLossCount) {
      focusLossCount = parsed.data.focusLossCount;
    }
  } catch {
    // Allow empty body submit
  }

  const attempt = submitQuizAttempt(id, focusLossCount);
  if (!attempt) {
    return NextResponse.json({ error: 'Attempt not found.' }, { status: 404 });
  }

  return NextResponse.json(toAttemptResultPayload(attempt));
}
