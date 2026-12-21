import Link from 'next/link';
import { AlertTriangle, ArrowRight, Wrench } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/server';
import { toSkillSlug } from '@/lib/skill-guide-builder';

export default async function SkillsPage() {
  const supabase = await createClient();

  const [skillsRes, coursesRes] = await Promise.all([
    supabase
      .from('skills')
      .select('id, course_id, name, sort_order, courses(id, title, slug, track)')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true }),
    supabase
      .from('courses')
      .select('id, title, slug, track, skills')
      .eq('published', true)
      .order('sort_order', { ascending: true }),
  ]);

  const dbError = skillsRes.error?.message ?? coursesRes.error?.message ?? null;
  const relationalSkills = skillsRes.data ?? [];
  const coursesWithSkills = (coursesRes.data ?? []).filter(
    (c) => Array.isArray(c.skills) && c.skills.length > 0,
  );

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge tone="career">Backend Connected · Supabase</Badge>
          <h1 className="text-3xl font-bold tracking-tight">Skills Directory</h1>
          <p className="max-w-3xl text-sm text-[var(--fg-muted)]">
            Live skills fetched directly from Supabase (<code className="font-mono text-xs">public.skills</code> and <code className="font-mono text-xs">public.courses.skills</code>). No static sample fallback is shown if a database query fails.
          </p>
        </div>

        {dbError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Database error loading skills</p>
              <p className="mt-0.5 text-xs">{dbError}</p>
            </div>
          </div>
        )}

        {!dbError && (
          <>
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                  Relational Skills (<code className="font-mono">public.skills</code>)
                </p>
                <p className="mt-2 text-3xl font-bold">{relationalSkills.length}</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                  Courses with Mapped Skills (<code className="font-mono">courses.skills</code>)
                </p>
                <p className="mt-2 text-3xl font-bold">{coursesWithSkills.length}</p>
              </div>
            </section>

            {relationalSkills.length === 0 && coursesWithSkills.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center space-y-2">
                <Wrench className="mx-auto h-8 w-8 text-[var(--fg-muted)]" aria-hidden="true" />
                <h2 className="text-lg font-semibold">No skills recorded in Supabase yet</h2>
                <p className="text-sm text-[var(--fg-muted)]">
                  Authorized instructors and super admins can add skills via <code className="font-mono text-xs">POST /api/skills</code>.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {coursesWithSkills.map((course) => (
                  <section
                    key={course.id}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-semibold">{course.title}</h2>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-career)] hover:underline"
                      >
                        <span>Open course</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(course.skills ?? []).map((skill) => (
                        <Link
                          key={skill}
                          href={`/skills/${toSkillSlug(skill)}?name=${encodeURIComponent(skill)}&course=${encodeURIComponent(course.title)}`}
                          className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-career)] hover:text-[var(--accent-career)]"
                        >
                          {skill}
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {relationalSkills.length > 0 && (
              <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <h2 className="text-lg font-semibold">Relational Skill Entries</h2>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {relationalSkills.map((row) => {
                    const c = Array.isArray(row.courses)
                      ? row.courses[0] ?? null
                      : row.courses ?? null;
                    return (
                      <li
                        key={row.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                      >
                        <Link
                          href={`/skills/${toSkillSlug(row.name)}?name=${encodeURIComponent(row.name)}${c ? `&course=${encodeURIComponent(c.title)}` : ''}`}
                          className="font-medium hover:text-[var(--accent-career)] hover:underline"
                        >
                          {row.name}
                        </Link>
                        {c && (
                          <Link
                            href={`/courses/${c.slug}`}
                            className="block text-xs text-[var(--accent-career)] hover:underline"
                          >
                            {c.title}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </ShellWrapper>
  );
}
