'use client';

import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Printer,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import type { CourseEnrichment } from '@/data/course-enrichment';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type DetailLevel = 'summary' | 'standard' | 'detailed';

const LEVEL_OPTIONS: { key: DetailLevel; label: string; hint: string }[] = [
  { key: 'summary', label: 'Quick Summary', hint: '1–2 pages · Fast revision' },
  { key: 'standard', label: 'Standard Notes', hint: '3–4 pages · Core concepts' },
  { key: 'detailed', label: 'Detailed Exam PDF', hint: 'Full manual · Examples, steps & exam Q&A' },
];

function getPracticalSnippet(enrichment: CourseEnrichment): {
  heading: string;
  caption: string;
  snippet: string;
} {
  const slug = enrichment.slug.toLowerCase();
  const title = enrichment.title;
  if (slug.includes('data') || slug.includes('power-bi') || slug.includes('tableau')) {
    return {
      heading: 'Practical Formula / Query Example',
      caption: 'Sample read-only analytics check used before building any dashboard:',
      snippet: `-- Example: Monthly Summary & Duplicate Check\nSELECT month, COUNT(*) AS orders, ROUND(SUM(revenue), 2) AS total_sales\nFROM sales_records\nWHERE status = 'completed'\nGROUP BY month\nORDER BY month ASC;`,
    };
  }
  if (slug.includes('ai') || slug.includes('prompt')) {
    return {
      heading: 'Practical Prompt Engineering Template',
      caption: 'Reusable structured prompt framework (Role + Task + Context + Format):',
      snippet: `Role: You are a senior ${title} specialist.\nContext: Review the product brief below for a beginner Tamil Nadu college team.\nTask: List 3 risks, 3 user stories, and 2 measurable KPIs.\nFormat: Clean bullet table with one-line rationale for each item.`,
    };
  }
  if (slug.includes('test') || slug.includes('qa')) {
    return {
      heading: 'Practical Bug Report & Test Case Template',
      caption: 'Clear, developer-ready defect report structure:',
      snippet: `Title: [Module] Submit button remains disabled after valid email entry\nSteps: 1) Open form  2) Enter valid email  3) Click Submit\nExpected: Form submits and shows confirmation message.\nActual: Button stays disabled with no error tooltip.\nSeverity: High | Priority: P1 | Environment: Chrome / Desktop`,
    };
  }
  return {
    heading: `Practical ${title} Execution Template`,
    caption: 'Simple repeatable checklist you can attach to your portfolio project:',
    snippet: `Project Goal: [1-sentence business outcome for ${title}]\nTarget User: [Who benefits and what problem is solved]\nInputs Needed: ${enrichment.portfolioGuide.tools.join(', ')}\nDeliverables: ${enrichment.portfolioGuide.deliverables.slice(0, 2).join(' | ')}\nSuccess Check: Measure 1 clear before-vs-after improvement.`,
  };
}

export function TanglishGuideView({ enrichment }: { enrichment: CourseEnrichment }) {
  const [level, setLevel] = useState<DetailLevel>('detailed');
  const snippet = getPracticalSnippet(enrichment);

  const showStandard = level === 'standard' || level === 'detailed';
  const showDetailed = level === 'detailed';

  const stepByStep = [
    {
      step: 'Step 1 — Problem-a Purinjikonga (Understand the Goal)',
      detail: `${enrichment.title} start panrathuku munnadi, business/team enna problem solve panna try panranga nu clear-ah note pannunga. Clear goal illana wrong effort pogum.`,
    },
    {
      step: 'Step 2 — Raw Info & Inputs Collect Pannunga',
      detail: `Work start panna needed inputs (${enrichment.portfolioGuide.tools.join(', ')}) collect panni, missing values / doubts irundhaa stakeholders kitta clarify pannunga.`,
    },
    {
      step: 'Step 3 — Structured Draft / Solution Build Pannunga',
      detail: `Small, clear sections-ah divide panni (${enrichment.roadmapModules.map((m) => m.module).slice(0, 2).join(' → ')}) first working version create pannunga.`,
    },
    {
      step: 'Step 4 — Review, Check & Improve Pannunga',
      detail: `Checklist use panni quality verify pannunga (${enrichment.portfolioGuide.checklist[0] ?? 'Check clarity and accuracy'}). Simple feedback vaangi polish pannunga.`,
    },
    {
      step: 'Step 5 — Clear-ah Present & Document Pannunga',
      detail: `Final output-a simple language-la explain panni portfolio / resume bullet-ah save pannunga so interviews-la confident-ah showcase panna mudiyum.`,
    },
  ];

  const importantPoints = [
    `Core skills focus: ${enrichment.requiredSkills.join(', ')}.`,
    `Beginner mistake to avoid: Theory mattum padichu practice project build pannama irukkadheenga.`,
    `Always connect your ${enrichment.title} work to a real user problem or business metric.`,
    `Target entry roles: ${enrichment.illustrativeRoles.join(', ')}.`,
    `Resume keywords to include naturally: ${enrichment.resumeTemplate.keywords.join(', ')}.`,
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Toolbar (hidden in print) */}
      <div className="no-print space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/courses/${enrichment.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {enrichment.title}</span>
          </Link>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </Button>
        </div>

        <div className="space-y-2 border-t border-[var(--border)] pt-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Choose PDF Note Depth
          </p>
          <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="PDF detail level">
            {LEVEL_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={level === opt.key}
                onClick={() => setLevel(opt.key)}
                className={cn(
                  'rounded-xl border px-3.5 py-2.5 text-left transition-all',
                  level === opt.key
                    ? 'border-[var(--accent-career)] bg-[var(--accent-career-soft)] text-[var(--fg)]'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
                )}
              >
                <span className="block text-sm font-semibold">{opt.label}</span>
                <span className="block text-[11px]">{opt.hint}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Printable Article */}
      <article className="print-card nx-fade-in space-y-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <header className="print-avoid-break border-b border-[var(--border)] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="career">
              Tanglish Study Guide · {LEVEL_OPTIONS.find((o) => o.key === level)?.label}
            </Badge>
            <Badge tone="neutral">{enrichment.domain}</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {enrichment.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Nexviora Structured Tanglish Notes · Audience: {enrichment.audience} · Prerequisites: {enrichment.prerequisites}
          </p>
        </header>

        {/* 1. Intro & Explanation */}
        <section className="print-avoid-break space-y-3">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <BookOpen className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
            <span>1. Simple Intro & Detailed Explanation (Tanglish)</span>
          </h2>
          <p className="text-sm leading-relaxed">{enrichment.tanglishGuide.intro}</p>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
            {enrichment.tanglishGuide.simpleExplanation}
          </p>
          {showDetailed && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm leading-relaxed">
              <p className="font-semibold">Why Companies Hire for {enrichment.title}:</p>
              <p className="mt-1 text-[var(--fg-muted)]">
                Modern teams need professionals who can combine clear thinking, practical tools ({enrichment.portfolioGuide.tools.join(', ')}), and structured communication to turn ambiguous tasks into measurable outcomes. Entry-level roles such as{' '}
                <strong>{enrichment.illustrativeRoles.join(', ')}</strong> focus heavily on consistent execution, documentation, and problem-solving — not just memorizing terminology.
              </p>
            </div>
          )}
        </section>

        {/* 2. Definitions & Glossary */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">2. Key Definitions & Glossary</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {enrichment.tanglishGuide.glossary.map((item) => (
              <div
                key={item.term}
                className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <dt className="text-sm font-semibold">{item.term}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {item.tanglishMeaning}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Step-by-Step Workflow (Standard + Detailed) */}
        {showStandard && (
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <ListChecks className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
              <span>3. Step-by-Step Practical Workflow</span>
            </h2>
            <ol className="space-y-2.5">
              {stepByStep.map((item) => (
                <li
                  key={item.step}
                  className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm"
                >
                  <p className="font-semibold">{item.step}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 4. Roadmap & Practical Applications */}
        {showStandard && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold">4. Module Roadmap & Deliverables</h2>
            <ol className="space-y-2.5 text-sm">
              {enrichment.roadmapModules.map((mod) => (
                <li
                  key={mod.module}
                  className="print-avoid-break rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
                >
                  <p className="font-semibold">{mod.module}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {mod.focus}
                  </p>
                  <p className="mt-1.5 text-xs font-medium">
                    Practical Deliverable: {mod.deliverable}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 5. Detailed Real-World Example & Practical Template (Detailed Only) */}
        {showDetailed && (
          <>
            <section className="print-avoid-break space-y-3">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Lightbulb className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
                <span>5. Real-World Example & Portfolio Application</span>
              </h2>
              <div className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 text-sm">
                <h3 className="text-base font-semibold">
                  Case Study: {enrichment.portfolioGuide.projectTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {enrichment.portfolioGuide.brief}
                </p>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                    Expected Deliverables
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                    {enrichment.portfolioGuide.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                    Quality Review Checklist
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs">
                    {enrichment.portfolioGuide.checklist.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 6. Practical Code / Prompt / Template Snippet */}
            <section className="print-avoid-break space-y-2.5">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Code2 className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
                <span>6. {snippet.heading}</span>
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">{snippet.caption}</p>
              <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--nx-navy)] p-4 text-xs leading-relaxed text-slate-100">
                <code>{snippet.snippet}</code>
              </pre>
            </section>

            {/* 7. Important Points & Exam Tips */}
            <section className="print-avoid-break space-y-2.5">
              <h2 className="text-xl font-bold">7. Important Points & Common Mistakes</h2>
              <ul className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm">
                {importantPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
                    <span className="text-xs leading-relaxed sm:text-sm">{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* 8. Exam & Practice Questions */}
        <section className="print-avoid-break space-y-3">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <HelpCircle className="h-5 w-5 text-[var(--accent-career)]" aria-hidden="true" />
            <span>
              {showDetailed ? '8. Exam & Practice Questions' : 'Practice Questions'}
            </span>
          </h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed">
            {enrichment.tanglishGuide.practiceQuestions.map((q, idx) => (
              <li key={idx}>
                <span className="font-medium">{q}</span>
                {showDetailed && (
                  <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                    Answer tip: Explain with one clear definition, one real-world example from {enrichment.title}, and one measurable outcome.
                  </p>
                )}
              </li>
            ))}
            {showDetailed && (
              <>
                <li>
                  <span className="font-medium">
                    Describe a complete end-to-end mini-project workflow for &ldquo;{enrichment.portfolioGuide.projectTitle}&rdquo;.
                  </span>
                  <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                    Answer tip: Walk through all 5 steps above and mention which tools you used ({enrichment.portfolioGuide.tools.join(', ')}).
                  </p>
                </li>
                <li>
                  <span className="font-medium">
                    Which common beginner mistakes hurt quality in {enrichment.title}, and how do you prevent them?
                  </span>
                  <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                    Answer tip: Highlight skipping requirements clarification, poor documentation, and lack of testing/review checkpoints.
                  </p>
                </li>
              </>
            )}
          </ol>
        </section>

        {/* Summary */}
        <section className="print-avoid-break rounded-xl bg-[var(--accent-career-soft)] p-5">
          <h2 className="text-base font-bold">Summary & Revision Next Steps</h2>
          <p className="mt-1.5 text-sm leading-relaxed">{enrichment.tanglishGuide.summary}</p>
          <p className="mt-2 text-xs text-[var(--fg-muted)]">
            Resume Headline Idea: <strong>{enrichment.resumeTemplate.targetHeadline}</strong>
          </p>
        </section>

        <footer className="border-t border-[var(--border)] pt-4 text-xs text-[var(--fg-muted)]">
          Nexviora — Private Learning Platform. No guaranteed job placement or external academic accreditation is implied.
        </footer>
      </article>
    </div>
  );
}
