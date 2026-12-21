import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Printer,
  ShieldCheck,
  Swords,
  Trophy,
} from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { ShareCourseButton } from '@/components/catalog/share-course-button';
import { CourseYouTubeSection } from '@/components/learning/course-youtube-section';
import { TrilingualLessonExplorer } from '@/components/learning/trilingual-lesson-explorer';
import { getAgCourseBySlug, getAgDomainBySlug } from '@/data/ag-course-catalog';
import { buildCourseManual } from '@/lib/course-manual-builder';

export default async function LibraryCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getAgCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const manual = buildCourseManual(course);
  const domain = getAgDomainBySlug(course.domainSlug);
  const related = (domain?.courses ?? [])
    .filter((c) => c.slug !== course.slug)
    .slice(0, 6);

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/domains"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {course.domainName}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/courses/library/${course.slug}/manual`}
              className={buttonClasses('primary', 'sm')}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Printable Manual</span>
            </Link>
            <ShareCourseButton
              title={course.title}
              path={`/courses/library/${course.slug}`}
            />
          </div>
        </div>

        {/* Hero Overview */}
        <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="career">{course.domainName}</Badge>
            <Badge tone="neutral">{manual.level}</Badge>
            <Badge tone="neutral">{manual.estimatedDuration}</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{manual.title}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--fg)]">
            {manual.overview}
          </p>
          <p className="max-w-3xl text-xs leading-relaxed text-[var(--fg-muted)]">
            <strong>Why it matters:</strong> {manual.whyItMatters}
          </p>
          <div className="grid gap-3 border-t border-[var(--border)] pt-4 text-xs text-[var(--fg-muted)] sm:grid-cols-2">
            <p>
              <strong className="text-[var(--fg)]">Who should take this:</strong>{' '}
              {manual.whoShouldTake}
            </p>
            <p>
              <strong className="text-[var(--fg)]">Prerequisites:</strong>{' '}
              {manual.prerequisites}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/quizzes" className={buttonClasses('primary', 'sm')}>
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Aptitude Quiz</span>
            </Link>
            <Link href="/battle" className={buttonClasses('outline', 'sm')}>
              <Swords className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Two Player Battle</span>
            </Link>
          </div>
        </section>

        {/* Complete Trilingual Teaching Guide + Matching Voice */}
        <TrilingualLessonExplorer
          courseTitle={course.title}
          domainName={course.domainName}
        />

        {/* Learning Outcomes & Skills */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold">What You Will Learn</h2>
            <ul className="space-y-2 text-sm">
              {manual.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold">Skills Gained</h2>
            <div className="flex flex-wrap gap-2">
              {manual.skillsGained.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
            <p className="pt-2 text-xs text-[var(--fg-muted)]">
              Explore live relational skills stored in Supabase at{' '}
              <Link href="/skills" className="font-semibold underline">
                /skills
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Full 4-Module Syllabus & Lessons */}
        <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold">
                Structured Modules & Lessons ({manual.modules.length} Modules)
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Step-by-step explanations, practical examples, and beginner exercises.
              </p>
            </div>
            <Link
              href={`/courses/library/${course.slug}/manual`}
              className={buttonClasses('outline', 'sm')}
            >
              Open Full Study Manual
            </Link>
          </div>

          <div className="space-y-4">
            {manual.modules.map((mod) => (
              <div
                key={mod.moduleNumber}
                className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <div>
                  <h3 className="text-base font-semibold">
                    Module {mod.moduleNumber}: {mod.title}
                  </h3>
                  <p className="text-xs text-[var(--fg-muted)]">{mod.summary}</p>
                </div>
                <div className="space-y-3">
                  {mod.lessons.map((lesson) => (
                    <div
                      key={lesson.title}
                      className="space-y-1 border-l-2 border-[var(--accent-career)] pl-3.5 text-sm"
                    >
                      <h4 className="font-semibold">{lesson.title}</h4>
                      <p className="text-xs leading-relaxed text-[var(--fg)]">
                        {lesson.explanation}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)]">{lesson.example}</p>
                      <p className="text-xs font-medium">
                        Exercise: {lesson.activity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mini-Project & Glossary */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold">{manual.assignment.title}</h2>
            <p className="text-xs text-[var(--fg-muted)]">{manual.assignment.brief}</p>
            <ol className="list-decimal space-y-1 pl-5 text-xs">
              {manual.assignment.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold">Key Terms Glossary</h2>
            <dl className="space-y-2 text-xs">
              {manual.glossary.map((g) => (
                <div key={g.term} className="rounded-lg bg-[var(--bg)] p-2.5">
                  <dt className="font-semibold">{g.term}</dt>
                  <dd className="text-[var(--fg-muted)]">{g.definition}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Tamil & English YouTube Video Sections */}
        <CourseYouTubeSection
          courseTitle={course.title}
          domainSlug={course.domainSlug}
        />

        <section className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
            <h2 className="text-base font-semibold">Completion Criteria & Certification</h2>
          </div>
          <p className="text-xs text-[var(--fg-muted)]">{manual.completionCriteria}</p>
        </section>

        {related.length > 0 && (
          <section className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold">
              Related courses in {course.domainName}
            </h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/courses/library/${r.slug}`}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium hover:border-[var(--accent-career)]"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </ShellWrapper>
  );
}
