import { createClient } from '@/lib/supabase/server';
import type { AuthenticatedActor } from '@/server/services/auth';
import type { Database } from '@/types/database';

export async function verifyCourseInstructorAccess(
  actor: AuthenticatedActor,
  courseId: string,
): Promise<boolean> {
  if (actor.role === 'super_admin') return true;
  if (actor.role !== 'instructor') return false;

  const supabase = await createClient();
  const [{ data: course }, { data: link }] = await Promise.all([
    supabase
      .from('courses')
      .select('id')
      .eq('id', courseId)
      .eq('instructor_id', actor.userId)
      .maybeSingle(),
    supabase
      .from('course_instructors')
      .select('id')
      .eq('course_id', courseId)
      .eq('instructor_id', actor.userId)
      .maybeSingle(),
  ]);

  return Boolean(course || link);
}

export async function listAdminCmsOverview() {
  const supabase = await createClient();
  const [
    { data: categories },
    { data: courses },
    { data: profiles },
    { data: assignments },
    { data: roleAudit },
  ] = await Promise.all([
    supabase
      .from('categories')
      .select('id, name, slug, track, is_published, sort_order')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true }),
    supabase
      .from('courses')
      .select(
        'id, title, slug, track, published, approval_status, approval_required, instructor_id, difficulty, duration, sort_order, categories(name)',
      )
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true }),
    supabase
      .from('profiles')
      .select('id, full_name, role, status')
      .order('full_name', { ascending: true }),
    supabase
      .from('course_instructors')
      .select('id, course_id, instructor_id'),
    supabase
      .from('role_audit')
      .select('id, actor_id, target_user_id, old_role, new_role, reason, created_at')
      .order('created_at', { ascending: false })
      .limit(20),
  ]);

  const allProfiles = profiles ?? [];
  const instructors = allProfiles.filter(
    (p) =>
      p.status === 'active' &&
      (p.role === 'instructor' || p.role === 'super_admin'),
  );

  return {
    categories: categories ?? [],
    courses: (courses ?? []).map((c) => {
      const cat = Array.isArray(c.categories)
        ? c.categories[0] ?? null
        : c.categories ?? null;
      return {
        ...c,
        categoryName: cat?.name ?? 'Uncategorized',
      };
    }),
    profiles: allProfiles,
    instructors,
    assignments: assignments ?? [],
    roleAudit: roleAudit ?? [],
  };
}

export async function getInstructorCourseWorkspace(
  actor: AuthenticatedActor,
  courseId: string,
) {
  const allowed = await verifyCourseInstructorAccess(actor, courseId);
  if (!allowed) return null;

  const supabase = await createClient();

  const [
    { data: course },
    { data: sessions },
    { data: audioLectures },
    { data: studyMaterials },
    { data: pendingEnrollments },
  ] = await Promise.all([
    supabase
      .from('courses')
      .select(
        'id, title, slug, description, difficulty, duration, track, published, approval_status, approval_required, pass_score',
      )
      .eq('id', courseId)
      .maybeSingle(),
    supabase
      .from('sessions')
      .select('id, title, description, objectives, youtube_url, sort_order, status')
      .eq('course_id', courseId)
      .order('sort_order', { ascending: true }),
    supabase
      .from('audio_lectures')
      .select('id, session_id, title, description, mime_type, file_size, duration_seconds, version, status, created_at')
      .eq('course_id', courseId)
      .order('created_at', { ascending: false }),
    supabase
      .from('study_materials')
      .select('id, session_id, title, description, mime_type, file_size, language_style, version, status, created_at')
      .eq('course_id', courseId)
      .order('created_at', { ascending: false }),
    supabase
      .from('enrollments')
      .select('id, user_id, status, created_at')
      .eq('course_id', courseId)
      .eq('status', 'pending')
      .order('created_at', { ascending: true }),
  ]);

  if (!course) return null;

  return {
    course,
    sessions: (sessions ?? []).map((s) => ({
      ...s,
      objectives: Array.isArray(s.objectives)
        ? (s.objectives.filter((o): o is string => typeof o === 'string'))
        : [],
    })),
    audioLectures: audioLectures ?? [],
    studyMaterials: studyMaterials ?? [],
    pendingEnrollments: pendingEnrollments ?? [],
  };
}

export type EnrollmentRow = Database['public']['Tables']['enrollments']['Row'];
