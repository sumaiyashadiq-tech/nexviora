import Link from 'next/link';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { requireRoleArea } from '@/server/services/auth';
import { createClient } from '@/lib/supabase/server';

export default async function InstructorPage() {
  const actor = await requireRoleArea('instructor', '/instructor');
  const supabase = await createClient();

  let courses: {
    id: string;
    title: string;
    slug: string;
    published: boolean;
    track: string;
  }[] = [];

  if (actor.role === 'super_admin') {
    const { data } = await supabase
      .from('courses')
      .select('id, title, slug, published, track')
      .order('sort_order', { ascending: true });
    courses = data ?? [];
  } else {
    const [{ data: directCourses }, { data: assignedLinks }] = await Promise.all([
      supabase
        .from('courses')
        .select('id, title, slug, published, track')
        .eq('instructor_id', actor.userId),
      supabase
        .from('course_instructors')
        .select('courses(id, title, slug, published, track)')
        .eq('instructor_id', actor.userId),
    ]);

    const seen = new Map<string, (typeof courses)[number]>();
    for (const c of directCourses ?? []) {
      seen.set(c.id, c);
    }
    for (const row of assignedLinks ?? []) {
      const c = Array.isArray(row.courses) ? row.courses[0] : row.courses;
      if (c) seen.set(c.id, c);
    }
    courses = Array.from(seen.values());
  }

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge tone="career">Instructor Studio</Badge>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Assigned Courses
            </h1>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Access is scoped to courses explicitly assigned to your instructor account.
            </p>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <h2 className="text-lg font-semibold">No courses assigned yet</h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              A super admin must assign you to one or more courses before you can manage sessions and learner submissions.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge tone={course.published ? 'success' : 'warning'}>
                      {course.published ? 'Published' : 'Draft'}
                    </Badge>
                    <span className="text-xs text-[var(--fg-muted)]">
                      {course.track}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold">{course.title}</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={`/instructor/courses/${course.id}`}
                    className={buttonClasses('primary', 'sm')}
                  >
                    Manage content
                  </Link>
                  <Link
                    href={`/courses/${course.slug}`}
                    className={buttonClasses('outline', 'sm')}
                  >
                    Public view
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ShellWrapper>
  );
}
