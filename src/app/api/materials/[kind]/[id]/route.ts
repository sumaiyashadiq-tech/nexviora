import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getCurrentActor } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';

const paramsSchema = z.object({
  kind: z.enum(['audio', 'pdf']),
  id: z.string().uuid(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ kind: string; id: string }> },
) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const rawParams = await context.params;
  const parsed = paramsSchema.safeParse(rawParams);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid resource request.' }, { status: 400 });
  }

  const supabase = await createClient();
  const table =
    parsed.data.kind === 'audio' ? 'audio_lectures' : 'study_materials';
  const bucket =
    parsed.data.kind === 'audio' ? 'voice-lectures' : 'study-materials';

  const { data: item, error } = await supabase
    .from(table)
    .select('id, course_id, title, storage_path, mime_type, status')
    .eq('id', parsed.data.id)
    .maybeSingle();

  if (error || !item) {
    return NextResponse.json({ error: 'Forbidden or unavailable.' }, { status: 403 });
  }

  const isStaff = await verifyCourseInstructorAccess(actor, item.course_id);
  let isEnrolled = false;

  if (!isStaff) {
    if (item.status !== 'active') {
      return NextResponse.json({ error: 'Forbidden or unavailable.' }, { status: 403 });
    }
    const { data: enrollment } = await supabase
      .from('enrollments')
      .select('id, status')
      .eq('course_id', item.course_id)
      .eq('user_id', actor.userId)
      .in('status', ['active', 'completed'])
      .maybeSingle();
    isEnrolled = Boolean(enrollment);
  }

  if (!isStaff && !isEnrolled) {
    return NextResponse.json({ error: 'Forbidden or unavailable.' }, { status: 403 });
  }

  const { data: signed, error: signError } = await supabase.storage
    .from(bucket)
    .createSignedUrl(item.storage_path, 120);

  if (signError || !signed?.signedUrl) {
    return NextResponse.json(
      { error: 'Unable to issue temporary access URL.' },
      { status: 500 },
    );
  }

  return NextResponse.json({
    signedUrl: signed.signedUrl,
    title: item.title,
    mimeType: item.mime_type,
    expiresInSeconds: 120,
  });
}
