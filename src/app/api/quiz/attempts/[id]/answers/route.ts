import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveAttemptAnswer } from '@/lib/quiz-engine';

const answerSchema = z.object({
  questionId: z.string().min(1),
  selectedOption: z.string().min(1),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = answerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid answer payload.' }, { status: 400 });
  }

  const attempt = saveAttemptAnswer(
    id,
    parsed.data.questionId,
    parsed.data.selectedOption,
  );
  if (!attempt) {
    return NextResponse.json(
      { error: 'Attempt not found or already submitted.' },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true, savedCount: Object.keys(attempt.answers).length });
}
