'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { AG_CATALOG_DOMAINS } from '@/data/ag-course-catalog';
import { getCourseEnrichment } from '@/data/course-enrichment';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const LIVE_SLUG_OVERRIDES: Record<string, string> = {
  'ui-ux-design': 'ui-ux-design',
  'ai-ethics-and-governance': 'ai-ethics-governance',
  'agile-and-scrum': 'agile-scrum',
  'generative-ai-fundamentals': 'generative-ai',
  'it-service-management-itsm': 'it-service-management',
  'governance-risk-compliance-grc': 'cybersecurity-grc',
  'cloud-computing-fundamentals': 'cloud-fundamentals',
};

function resolveCourseHref(catalogSlug: string): string {
  const mapped = LIVE_SLUG_OVERRIDES[catalogSlug] ?? catalogSlug;
  if (getCourseEnrichment(mapped)) {
    return `/courses/${mapped}`;
  }
  return `/courses/library/${catalogSlug}`;
}

export function DomainsBrowser() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();
  const totalCount = AG_CATALOG_DOMAINS.reduce((sum, d) => sum + d.courses.length, 0);

  const visibleDomains = AG_CATALOG_DOMAINS.filter(
    (d) => selectedDomain === 'all' || d.slug === selectedDomain,
  )
    .map((d) => ({
      ...d,
      courses: q
        ? d.courses.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              d.name.toLowerCase().includes(q),
          )
        : d.courses,
    }))
    .filter((d) => d.courses.length > 0);

  return (
    <div className="space-y-6">
      {/* Summary & Search */}
      <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="career">{AG_CATALOG_DOMAINS.length} Domains</Badge>
            <Badge tone="ai">{totalCount} Catalogue Courses</Badge>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search domains or courses…"
              aria-label="Search domains or courses"
              className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 text-sm text-[var(--fg)]"
            />
          </div>
        </div>

        {/* Domain Filter Chips */}
        <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter by domain">
          <button
            type="button"
            onClick={() => setSelectedDomain('all')}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
              selectedDomain === 'all'
                ? 'border-transparent bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
            )}
          >
            All Domains ({totalCount})
          </button>
          {AG_CATALOG_DOMAINS.map((domain) => (
            <button
              key={domain.slug}
              type="button"
              onClick={() => setSelectedDomain(domain.slug)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                selectedDomain === domain.slug
                  ? 'border-transparent bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
              )}
            >
              {domain.name} ({domain.courses.length})
            </button>
          ))}
        </div>
      </div>

      {/* Domain Cards */}
      {visibleDomains.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm font-semibold">No matching domains or courses</p>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">
            Clear your search or choose All Domains.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {visibleDomains.map((domain) => (
            <section
              key={domain.slug}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight">
                  <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
                  <span>{domain.name}</span>
                </h2>
                <Badge tone="neutral">{domain.courses.length} courses</Badge>
              </div>
              <ul className="space-y-1.5">
                {domain.courses.map((course) => (
                  <li key={course.slug}>
                    <Link
                      href={resolveCourseHref(course.slug)}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent-career)]"
                    >
                      <span className="truncate">{course.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
