import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getCurrentActor } from '@/server/services/auth';

const progressSchema = z.object({
  audioLectureId: z.string().uuid(),
  positionSeconds: z.number().int().min(0).max(86400),
  completed: z.boolean().optional(),
});

export async function POST(request: Request) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid progress payload.' },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const { data: lecture } = await supabase
    .from('audio_lectures')
    .select('id, course_id, status')
    .eq('id', parsed.data.audioLectureId)
    .maybeSingle();

  if (!lecture || lecture.status !== 'active') {
    return NextResponse.json({ error: 'Audio lecture not accessible.' }, { status: 403 });
  }

  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id')
    .eq('course_id', lecture.course_id)
    .eq('user_id', actor.userId)
    .in('status', ['active', 'completed'])
    .maybeSingle();

  if (!enrollment && actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Active enrollment required.' }, { status: 403 });
  }

  const now = new Date().toISOString();
  const { error } = await supabase.from('audio_progress').upsert(
    {
      user_id: actor.userId,
      audio_lecture_id: parsed.data.audioLectureId,
      position_seconds: parsed.data.positionSeconds,
      completed_at: parsed.data.completed ? now : undefined,
      updated_at: now,
    },
    { onConflict: 'user_id,audio_lecture_id' },
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
