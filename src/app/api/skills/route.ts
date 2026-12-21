import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getCurrentActor } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';

const createSkillSchema = z.object({
  courseId: z.string().uuid('Select a valid course.'),
  name: z.string().trim().min(2, 'Skill name must be at least 2 characters.').max(100),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get('courseId');

  const supabase = await createClient();
  let query = supabase
    .from('skills')
    .select('id, course_id, name, sort_order, courses(id, title, slug, track)')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });

  if (courseId) {
    query = query.eq('course_id', courseId);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json(
      { error: `Failed to load skills from database: ${error.message}` },
      { status: 500 },
    );
  }

  return NextResponse.json({
    skills: (data ?? []).map((row) => {
      const c = Array.isArray(row.courses) ? row.courses[0] ?? null : row.courses ?? null;
      return {
        id: row.id,
        courseId: row.course_id,
        name: row.name,
        sortOrder: row.sort_order ?? 0,
        course: c,
      };
    }),
    source: 'supabase:public.skills',
  });
}

export async function POST(request: Request) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (actor.role !== 'instructor' && actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = createSkillSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid skill input.' },
      { status: 400 },
    );
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Forbidden: not assigned to this course.' },
      { status: 403 },
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('skills')
    .insert({
      course_id: parsed.data.courseId,
      name: parsed.data.name,
      sort_order: parsed.data.sortOrder,
    })
    .select('id, course_id, name, sort_order')
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Failed to save skill: ${error.message}` },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, skill: data }, { status: 201 });
}
