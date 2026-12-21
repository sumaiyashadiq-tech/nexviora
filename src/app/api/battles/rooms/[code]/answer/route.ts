import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSafeBattleState, submitBattleAnswer } from '@/lib/battle-engine';

const answerSchema = z.object({
  playerId: z.string().min(2).max(80),
  questionId: z.string().min(1),
  selectedAnswer: z.string().min(1),
  elapsedMs: z.number().int().min(0).max(600_000),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = answerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid battle answer.' }, { status: 400 });
  }

  const result = submitBattleAnswer(
    code,
    parsed.data.playerId,
    parsed.data.questionId,
    parsed.data.selectedAnswer,
    parsed.data.elapsedMs,
  );
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(getSafeBattleState(result.room, parsed.data.playerId));
}
