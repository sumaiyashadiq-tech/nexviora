import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createBattleRoom, getSafeBattleState } from '@/lib/battle-engine';

const createRoomSchema = z.object({
  courseSlug: z.string().min(1),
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

  const parsed = createRoomSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid room creation fields.' }, { status: 400 });
  }

  const room = createBattleRoom(
    parsed.data.courseSlug,
    parsed.data.playerId,
    parsed.data.displayName,
  );
  if (!room) {
    return NextResponse.json({ error: 'Course not found.' }, { status: 404 });
  }

  return NextResponse.json(getSafeBattleState(room, parsed.data.playerId), {
    status: 201,
  });
}
