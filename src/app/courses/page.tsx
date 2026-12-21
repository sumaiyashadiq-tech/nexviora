import Link from 'next/link';
import { Search } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { CourseCard } from '@/components/catalog/course-card';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { getCurrentActor } from '@/server/services/auth';
import { getUserEnrollments, listPublishedCourses } from '@/server/services/catalog';
import { cn, type LearningTrack } from '@/lib/utils';

type TrackFilter = LearningTrack | 'all' | 'ai_all';

const TRACK_TABS: { key: TrackFilter; label: string }[] = [
  { key: 'all', label: 'All Courses' },
  { key: 'career', label: 'Career Academy' },
  { key: 'ai_all', label: 'AI Academy (All)' },
  { key: 'ai_fundamentals', label: 'AI Fundamentals' },
  { key: 'ai_tools', label: 'AI Tools' },
  { key: 'ai_career_workflows', label: 'AI-Assisted Careers' },
];

function parseTrackFilter(raw?: string): TrackFilter {
  if (
    raw === 'career' ||
    raw === 'ai_all' ||
    raw === 'ai_fundamentals' ||
    raw === 'ai_tools' ||
    raw === 'ai_career_workflows'
  ) {
    return raw;
  }
  return 'all';
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; q?: string }>;
}) {
  const params = await searchParams;
  const track = parseTrackFilter(params.track);
  const query = params.q?.trim() ?? '';

  const [actor, courses] = await Promise.all([
    getCurrentActor(),
    listPublishedCourses({ track, query }),
  ]);

  const enrollments = actor ? await getUserEnrollments(actor.userId) : [];
  const enrollmentMap = new Map(
    enrollments.map((e) => [e.courseId, e.status]),
  );

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge tone={track === 'career' ? 'career' : track === 'all' ? 'neutral' : 'ai'}>
            Course Catalog
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Explore Published Courses
          </h1>
          <p className="max-w-2xl text-sm text-[var(--fg-muted)]">
            Non-Coding Career Paths, AI Fundamentals, AI Tools, and AI-Assisted Career Workflows are organized into distinct tracks so your learning path stays clear.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex flex-wrap gap-2" role="navigation" aria-label="Track filters">
            {TRACK_TABS.map((tab) => {
              const active = track === tab.key;
              const href =
                tab.key === 'all'
                  ? query
                    ? `/courses?q=${encodeURIComponent(query)}`
                    : '/courses'
                  : `/courses?track=${tab.key}${query ? `&q=${encodeURIComponent(query)}` : ''}`;
              return (
                <Link
                  key={tab.key}
                  href={href}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                      : 'bg-[var(--surface-muted)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
                  )}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>

          <form action="/courses" method="GET" className="flex flex-col gap-2 sm:flex-row">
            {track !== 'all' && <input type="hidden" name="track" value={track} />}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                name="q"
                defaultValue={query}
                aria-label="Search courses"
                placeholder="Search by role, AI topic, or skill..."
                className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-career)] focus:outline-none"
              />
            </div>
            <button type="submit" className={buttonClasses('primary', 'md')}>
              Search
            </button>
          </form>
        </div>

        {/* Results */}
        {courses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <h2 className="text-lg font-semibold">No matching courses found</h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Try clearing your search filter or switching to another learning track.
            </p>
            <Link
              href="/courses"
              className={buttonClasses('outline', 'sm', 'mt-4')}
            >
              Reset filters
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                enrollmentStatus={enrollmentMap.get(course.id) ?? null}
              />
            ))}
          </div>
        )}
      </div>
    </ShellWrapper>
  );
}
