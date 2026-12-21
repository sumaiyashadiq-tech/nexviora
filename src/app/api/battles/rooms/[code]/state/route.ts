import { NextResponse } from 'next/server';
import { getBattleRoom, getSafeBattleState } from '@/lib/battle-engine';

export async function GET(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const { searchParams } = new URL(request.url);
  const playerId = searchParams.get('playerId');

  const room = getBattleRoom(code);
  if (!room) {
    return NextResponse.json({ error: 'Battle room not found.' }, { status: 404 });
  }

  return NextResponse.json(getSafeBattleState(room, playerId));
}
