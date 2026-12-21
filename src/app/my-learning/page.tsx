import Link from 'next/link';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { requireAuthenticatedActor } from '@/server/services/auth';
import { getUserEnrollments } from '@/server/services/catalog';
import { TRACK_METADATA } from '@/lib/utils';

export default async function MyLearningPage() {
  const actor = await requireAuthenticatedActor('/my-learning');
  const enrollments = await getUserEnrollments(actor.userId);

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Learning</h1>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Courses you are currently enrolled in or awaiting approval for.
            </p>
          </div>
          <Link href="/courses" className={buttonClasses('primary', 'sm')}>
            Explore more courses
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <h2 className="text-lg font-semibold">No enrollments yet</h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Explore the Career Academy or AI Learning Academy catalog to enroll.
            </p>
            <Link
              href="/courses"
              className={buttonClasses('primary', 'md', 'mt-4')}
            >
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={item.course?.track === 'career' ? 'career' : 'ai'}>
                      {item.course ? TRACK_METADATA[item.course.track].shortLabel : 'Course'}
                    </Badge>
                    <Badge tone={item.status === 'pending' ? 'warning' : 'success'}>
                      {item.status}
                    </Badge>
                  </div>
                  <h2 className="text-lg font-semibold">
                    {item.course?.title ?? 'Course'}
                  </h2>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-[var(--fg-muted)]">
                      <span>Completion</span>
                      <span>{item.progressPercent}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-career)]"
                        style={{ width: `${Math.min(100, Math.max(0, item.progressPercent))}%` }}
                      />
                    </div>
                  </div>
                </div>

                {item.course && (
                  <Link
                    href={
                      item.status === 'active' || item.status === 'completed'
                        ? `/courses/${item.course.slug}/learn`
                        : `/courses/${item.course.slug}`
                    }
                    className={buttonClasses('outline', 'sm', 'mt-5 w-full')}
                  >
                    {item.status === 'active' || item.status === 'completed'
                      ? 'Continue learning'
                      : 'View course status'}
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </ShellWrapper>
  );
}
