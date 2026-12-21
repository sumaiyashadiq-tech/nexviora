import Link from 'next/link';
import { ArrowRight, Clock, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { isAiTrack, TRACK_METADATA } from '@/lib/utils';
import type { CatalogCourse } from '@/server/services/catalog';
import type { Database } from '@/types/database';

type EnrollmentStatus = Database['public']['Enums']['enrollment_status'];

export function CourseCard({
  course,
  enrollmentStatus,
}: {
  course: CatalogCourse;
  enrollmentStatus?: EnrollmentStatus | null;
}) {
  const ai = isAiTrack(course.track);
  const trackMeta = TRACK_METADATA[course.track];

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent-career)]/50">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={ai ? 'ai' : 'career'}>{trackMeta.shortLabel}</Badge>
          {enrollmentStatus && (
            <Badge
              tone={
                enrollmentStatus === 'active' ||
                enrollmentStatus === 'completed'
                  ? 'success'
                  : 'warning'
              }
            >
              {enrollmentStatus === 'pending'
                ? 'Pending approval'
                : enrollmentStatus === 'completed'
                  ? 'Completed'
                  : 'Enrolled'}
            </Badge>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            <Link
              href={`/courses/${course.slug}`}
              className="hover:text-[var(--accent-career)] hover:underline"
            >
              {course.title}
            </Link>
          </h3>
          {course.category && (
            <p className="mt-0.5 text-xs font-medium text-[var(--fg-muted)]">
              {course.category.name}
            </p>
          )}
        </div>

        {course.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-[var(--fg-muted)]">
            {course.description}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--fg-muted)]">
          {course.difficulty && (
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {course.difficulty}
            </span>
          )}
          {course.duration && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {course.duration}
            </span>
          )}
          {course.approvalRequired && (
            <span className="text-amber-700 dark:text-amber-300">
              Approval required
            </span>
          )}
        </div>

        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-career)] hover:underline"
        >
          <span>View course outline</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
