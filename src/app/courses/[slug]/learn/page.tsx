import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Lock } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { LearningWorkspaceView } from '@/components/learning/learning-workspace';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { requireAuthenticatedActor } from '@/server/services/auth';
import { getLearningWorkspace } from '@/server/services/learning';

export default async function CourseLearnPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const actor = await requireAuthenticatedActor(`/courses/${slug}/learn`);
  const result = await getLearningWorkspace(actor, slug);

  if (result.status === 'not_found') {
    notFound();
  }

  if (result.status === 'locked') {
    return (
      <ShellWrapper>
        <div className="mx-auto max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <Lock
            className="mx-auto h-10 w-10 text-[var(--fg-muted)]"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Enrollment required
          </h1>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Private voice lectures and Tanglish PDF study guides for{' '}
            <strong>{result.courseTitle}</strong> require an active enrollment.
          </p>
          <Link
            href={`/courses/${result.slug}`}
            className={buttonClasses('primary', 'md', 'mt-6')}
          >
            Go to course overview & enroll
          </Link>
        </div>
      </ShellWrapper>
    );
  }

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/courses/${result.data.course.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Course overview</span>
          </Link>
          <Badge tone="career">Audio-First Classroom</Badge>
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {result.data.course.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            Listen to each voice lecture, review your Tanglish PDF guide, and mark sessions complete as you go.
          </p>
        </div>

        <LearningWorkspaceView workspace={result.data} />
      </div>
    </ShellWrapper>
  );
}
