import { NextResponse } from 'next/server';
import { getCurrentActor } from '@/server/services/auth';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const supabase = await createClient();
  const [
    { count: totalUsers },
    { count: totalCourses },
    { count: totalEnrollments },
    { count: totalCompletions },
    { count: totalQuizAttempts },
  ] = await Promise.all([
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('courses').select('id', { count: 'exact', head: true }),
    supabase.from('enrollments').select('id', { count: 'exact', head: true }),
    supabase
      .from('enrollments')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'completed'),
    supabase.from('quiz_attempts').select('id', { count: 'exact', head: true }),
  ]);

  return NextResponse.json({
    metrics: {
      totalRegisteredUsers: totalUsers ?? 0,
      totalCourses: totalCourses ?? 0,
      totalEnrollments: totalEnrollments ?? 0,
      totalCompletions: totalCompletions ?? 0,
      totalQuizAttempts: totalQuizAttempts ?? 0,
    },
    freshness: new Date().toISOString(),
    privacyNotice:
      'Aggregate counts only. Names, emails, and individual answers are excluded by default.',
  });
}
