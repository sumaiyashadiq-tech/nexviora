import Link from 'next/link';
import { BookOpen, Compass, GraduationCap } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { requireAuthenticatedActor } from '@/server/services/auth';
import { getUserEnrollments } from '@/server/services/catalog';
import { ROLE_LABELS } from '@/lib/permissions/roles';
import { TRACK_METADATA } from '@/lib/utils';

export default async function DashboardPage() {
  const actor = await requireAuthenticatedActor('/dashboard');
  const enrollments = await getUserEnrollments(actor.userId);

  const activeCount = enrollments.filter((e) => e.status === 'active').length;
  const completedCount = enrollments.filter((e) => e.status === 'completed').length;
  const pendingCount = enrollments.filter((e) => e.status === 'pending').length;

  return (
    <ShellWrapper>
      <div className="space-y-8">
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="career">{ROLE_LABELS[actor.role]}</Badge>
              <span className="text-xs text-[var(--fg-muted)]">
                Verified session
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome, {actor.fullName}
            </h1>
            <p className="text-sm text-[var(--fg-muted)]">
              Track your enrolled Career Academy and AI Learning Academy progress.
            </p>
          </div>
          <Link href="/courses" className={buttonClasses('primary', 'md')}>
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Browse catalog</span>
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Active Courses
            </p>
            <p className="mt-2 text-3xl font-bold">{activeCount}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Completed
            </p>
            <p className="mt-2 text-3xl font-bold">{completedCount}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Pending Approval
            </p>
            <p className="mt-2 text-3xl font-bold">{pendingCount}</p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent enrollments</h2>
            <Link
              href="/my-learning"
              className="text-sm font-medium text-[var(--accent-career)] hover:underline"
            >
              View all
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
              <GraduationCap
                className="mx-auto h-8 w-8 text-[var(--fg-muted)]"
                aria-hidden="true"
              />
              <h3 className="mt-3 text-base font-semibold">
                You have not enrolled in a course yet
              </h3>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                Choose a Non-Coding Career Path or AI Learning Academy course to begin.
              </p>
              <div className="mt-4 flex justify-center gap-3">
                <Link href="/courses?track=career" className={buttonClasses('primary', 'sm')}>
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Career Paths</span>
                </Link>
                <Link href="/courses?track=ai_all" className={buttonClasses('ai', 'sm')}>
                  <span>AI Academy</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {enrollments.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={item.course?.track === 'career' ? 'career' : 'ai'}>
                      {item.course ? TRACK_METADATA[item.course.track].shortLabel : 'Course'}
                    </Badge>
                    <Badge tone={item.status === 'pending' ? 'warning' : 'success'}>
                      {item.status}
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">
                    {item.course?.title ?? 'Course'}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    Progress: {item.progressPercent}%
                  </p>
                  {item.course && (
                    <Link
                      href={
                        item.status === 'active' || item.status === 'completed'
                          ? `/courses/${item.course.slug}/learn`
                          : `/courses/${item.course.slug}`
                      }
                      className={buttonClasses('outline', 'sm', 'mt-4')}
                    >
                      {item.status === 'active' || item.status === 'completed'
                        ? 'Resume lessons'
                        : 'Open course'}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </ShellWrapper>
  );
}
