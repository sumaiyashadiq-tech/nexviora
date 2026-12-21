import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getCurrentActor } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (actor.role !== 'instructor' && actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: 'Invalid skill ID.' }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: existing, error: readErr } = await supabase
    .from('skills')
    .select('id, course_id')
    .eq('id', id)
    .maybeSingle();

  if (readErr || !existing) {
    return NextResponse.json({ error: 'Skill not found.' }, { status: 404 });
  }

  if (existing.course_id) {
    const allowed = await verifyCourseInstructorAccess(actor, existing.course_id);
    if (!allowed) {
      return NextResponse.json(
        { error: 'Forbidden: not assigned to this course.' },
        { status: 403 },
      );
    }
  } else if (actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) {
    return NextResponse.json(
      { error: `Failed to delete skill: ${error.message}` },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
