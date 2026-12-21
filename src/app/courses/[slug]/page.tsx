import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  HelpCircle,
  Layers,
  ListOrdered,
} from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { EnrollButton } from '@/components/catalog/enroll-button';
import { CourseEnrichmentTabs } from '@/components/catalog/course-enrichment-tabs';
import { ShareCourseButton } from '@/components/catalog/share-course-button';
import { CourseVoiceExplainer } from '@/components/learning/course-voice-explainer';
import { CourseYouTubeSection } from '@/components/learning/course-youtube-section';
import { getCourseEnrichment } from '@/data/course-enrichment';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { getCurrentActor } from '@/server/services/auth';
import {
  getEnrollmentForCourse,
  getPublishedCourseBySlug,
} from '@/server/services/catalog';
import { isAiTrack, TRACK_METADATA } from '@/lib/utils';

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [actor, course] = await Promise.all([
    getCurrentActor(),
    getPublishedCourseBySlug(slug),
  ]);

  if (!course) {
    notFound();
  }

  const enrollment = actor
    ? await getEnrollmentForCourse(actor.userId, course.id)
    : null;

  const ai = isAiTrack(course.track);
  const trackMeta = TRACK_METADATA[course.track];
  const enrichment = getCourseEnrichment(course.slug);

  return (
    <ShellWrapper>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to catalog</span>
          </Link>
          <ShareCourseButton title={course.title} path={`/courses/${course.slug}`} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Course Main Content */}
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={ai ? 'ai' : 'career'}>{trackMeta.label}</Badge>
                {course.category && (
                  <Badge tone="neutral">{course.category.name}</Badge>
                )}
              </div>

              <h1 className="mt-3 text-3xl font-bold tracking-tight">
                {course.title}
              </h1>

              {course.description && (
                <p className="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">
                  {course.description}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--border)] pt-4 text-sm text-[var(--fg-muted)]">
                {course.difficulty && (
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    Level: {course.difficulty}
                  </span>
                )}
                {course.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Estimated duration: {course.duration}
                  </span>
                )}
              </div>

              {!ai && (
                <p className="mt-4 rounded-lg bg-[var(--surface-muted)] px-3.5 py-2.5 text-xs text-[var(--fg-muted)]">
                  Career expectation note: This course focuses on non-coding workflows, tools, and collaboration. Actual coding expectations vary by employer and team.
                </p>
              )}
            </section>

            {/* Objectives */}
            {course.details && course.details.objectives.length > 0 && (
              <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-xl font-semibold">Learning objectives</h2>
                <ul className="mt-4 space-y-2.5">
                  {course.details.objectives.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-career)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Ordered Sessions (Structured Expandable Modules) */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ListOrdered className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
                  <h2 className="text-xl font-semibold">
                    Course Curriculum ({course.sessions.length} Sessions)
                  </h2>
                </div>
                {enrichment && (
                  <Link
                    href={`/courses/${course.slug}/guide`}
                    className={buttonClasses('outline', 'sm')}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tanglish PDF Notes</span>
                  </Link>
                )}
              </div>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">
                Expand any session below to inspect objectives, study materials, and the quick practice quiz.
              </p>

              {course.sessions.length === 0 ? (
                <p className="mt-3 text-sm text-[var(--fg-muted)]">
                  Sessions are being prepared by the course team.
                </p>
              ) : (
                <ol className="mt-4 space-y-3">
                  {course.sessions.map((session, index) => (
                    <li key={session.id}>
                      <details
                        className="nx-accordion nx-card-lift rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
                        open={index === 0}
                      >
                        <summary className="flex cursor-pointer items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-career-soft)] text-xs font-bold text-[var(--accent-career)]">
                              {index + 1}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[11px] font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                                Session {index + 1}
                              </span>
                              <h3 className="truncate text-sm font-semibold sm:text-base">
                                {session.title}
                              </h3>
                            </div>
                          </div>
                          <ChevronDown
                            className="nx-chevron h-4 w-4 shrink-0 text-[var(--fg-muted)]"
                            aria-hidden="true"
                          />
                        </summary>

                        <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
                          {session.description && (
                            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                              {session.description}
                            </p>
                          )}
                          {session.objectives.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                                What you&apos;ll cover & detailed notes
                              </p>
                              <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--fg)]">
                                {session.objectives.map((obj, idx) => (
                                  <li key={idx}>{obj}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {enrichment && (
                              <Link
                                href={`/courses/${course.slug}/guide`}
                                className={buttonClasses('outline', 'sm')}
                              >
                                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Tanglish Notes (PDF)</span>
                              </Link>
                            )}
                            <Link
                              href="/quizzes"
                              className={buttonClasses('ai', 'sm')}
                            >
                              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Session Practice Quiz</span>
                            </Link>
                          </div>
                        </div>
                      </details>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {/* Visible YouTube Video Lessons (Tamil & English) */}
            <CourseYouTubeSection
              courseTitle={course.title}
              categoryName={enrichment?.domain ?? course.category?.name ?? course.title}
            />

            {/* Enriched Kit Sections */}
            {enrichment && (
              <>
                <CourseVoiceExplainer enrichment={enrichment} />
                <CourseEnrichmentTabs courseId={course.id} enrichment={enrichment} />
              </>
            )}
          </div>

          {/* Enrollment Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-lg font-semibold">Start this course</h2>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                Includes voice-first lessons, Tanglish study materials, practice lab, and assessment (pass mark: {course.passScore}%).
              </p>

              <div className="mt-5">
                <EnrollButton
                  courseId={course.id}
                  slug={course.slug}
                  approvalRequired={course.approvalRequired}
                  isAuthenticated={Boolean(actor)}
                  userRole={actor?.role ?? null}
                  currentStatus={enrollment?.status ?? null}
                />
              </div>

              <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
                Certificates are issued by Nexviora upon completing published course requirements and do not represent academic or government accreditation.
              </p>
            </div>

            {course.skills.length > 0 && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  Skills covered
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {course.skills.map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </ShellWrapper>
  );
}
