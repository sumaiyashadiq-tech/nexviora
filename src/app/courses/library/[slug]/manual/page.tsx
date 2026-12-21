import { notFound } from 'next/navigation';
import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { PrintGuideToolbar } from '@/components/catalog/print-guide-toolbar';
import { getAgCourseBySlug } from '@/data/ag-course-catalog';
import { buildCourseManual } from '@/lib/course-manual-builder';

export default async function LibraryCourseManualPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getAgCourseBySlug(slug);
  if (!course) notFound();

  const manual = buildCourseManual(course);

  return (
    <ShellWrapper>
      <div className="mx-auto max-w-4xl space-y-6">
        <PrintGuideToolbar
          slug={`library/${course.slug}`}
          title={course.title}
        />

        <article className="space-y-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
          <header className="border-b border-[var(--border)] pb-5 space-y-2">
            <Badge tone="career">Full Study Manual · Printable PDF</Badge>
            <h1 className="text-3xl font-bold tracking-tight">{manual.title}</h1>
            <p className="text-sm text-[var(--fg-muted)]">
              Domain: {manual.domainName} · Level: {manual.level} · Duration: {manual.estimatedDuration}
            </p>
          </header>

          <section className="space-y-3 text-sm leading-relaxed">
            <h2 className="text-xl font-bold">1. Overview & Why It Matters</h2>
            <p>{manual.overview}</p>
            <p className="text-[var(--fg-muted)]">{manual.whyItMatters}</p>
            <p className="text-xs text-[var(--fg-muted)]">
              <strong>Who should take this:</strong> {manual.whoShouldTake}
            </p>
            <p className="text-xs text-[var(--fg-muted)]">
              <strong>Prerequisites:</strong> {manual.prerequisites}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">2. Learning Outcomes & Skills Gained</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm">
              {manual.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {manual.skillsGained.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-xl font-bold">3. Complete Modules & Lessons</h2>
            {manual.modules.map((mod) => (
              <div
                key={mod.moduleNumber}
                className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5"
              >
                <div>
                  <h3 className="text-lg font-semibold">
                    Module {mod.moduleNumber}: {mod.title}
                  </h3>
                  <p className="text-xs text-[var(--fg-muted)]">{mod.summary}</p>
                </div>
                <div className="space-y-4 pt-1">
                  {mod.lessons.map((lesson) => (
                    <div
                      key={lesson.title}
                      className="space-y-1.5 border-l-2 border-[var(--accent-career)] pl-4 text-sm"
                    >
                      <h4 className="font-semibold">{lesson.title}</h4>
                      <p className="leading-relaxed text-[var(--fg)]">{lesson.explanation}</p>
                      <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                        {lesson.example}
                      </p>
                      <p className="text-xs font-medium">
                        Activity: {lesson.activity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h2 className="text-xl font-bold">4. Mini-Project Assignment</h2>
            <h3 className="text-sm font-semibold">{manual.assignment.title}</h3>
            <p className="text-sm text-[var(--fg-muted)]">{manual.assignment.brief}</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {manual.assignment.steps.map((st) => (
                <li key={st}>{st}</li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold">5. Key Terms Glossary</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {manual.glossary.map((g) => (
                <div
                  key={g.term}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
                >
                  <dt className="text-sm font-semibold">{g.term}</dt>
                  <dd className="mt-1 text-xs text-[var(--fg-muted)]">{g.definition}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-2 rounded-xl bg-[var(--accent-career-soft)] p-5">
            <h2 className="text-base font-bold">6. Revision Summary & Completion</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {manual.revisionSummary.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="pt-2 text-xs text-[var(--fg-muted)]">{manual.completionCriteria}</p>
          </section>
        </article>
      </div>
    </ShellWrapper>
  );
}
