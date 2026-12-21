import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { InstructorCoursePanel } from '@/components/cms/instructor-course-panel';
import { requireRoleArea } from '@/server/services/auth';
import { getInstructorCourseWorkspace } from '@/server/services/cms';

export default async function InstructorCourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const actor = await requireRoleArea(
    'instructor',
    `/instructor/courses/${courseId}`,
  );
  const workspace = await getInstructorCourseWorkspace(actor, courseId);

  if (!workspace) {
    notFound();
  }

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/instructor"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Instructor Studio</span>
          </Link>
          <div className="flex gap-2">
            <Link
              href={`/courses/${workspace.course.slug}/learn`}
              className={buttonClasses('outline', 'sm')}
            >
              Preview learner view
            </Link>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="career">Course Workspace</Badge>
            <Badge tone={workspace.course.published ? 'success' : 'warning'}>
              {workspace.course.published ? 'Published' : 'Draft'}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {workspace.course.title}
          </h1>
          <p className="text-sm text-[var(--fg-muted)]">
            Manage ordered sessions, optional supporting video links, private voice lectures, Tanglish PDF study guides, and enrollment approvals.
          </p>
        </div>

        <InstructorCoursePanel
          course={workspace.course}
          sessions={workspace.sessions}
          audioLectures={workspace.audioLectures}
          studyMaterials={workspace.studyMaterials}
          pendingEnrollments={workspace.pendingEnrollments}
        />
      </div>
    </ShellWrapper>
  );
}
