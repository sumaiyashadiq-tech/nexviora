import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSafeBattleState, joinBattleRoom } from '@/lib/battle-engine';

const joinSchema = z.object({
  code: z.string().trim().min(4).max(10),
  playerId: z.string().min(2).max(80),
  displayName: z.string().trim().min(1).max(40),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = joinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid invite code or name.' }, { status: 400 });
  }

  const result = joinBattleRoom(
    parsed.data.code,
    parsed.data.playerId,
    parsed.data.displayName,
  );
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(getSafeBattleState(result.room, parsed.data.playerId));
}
