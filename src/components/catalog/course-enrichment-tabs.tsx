'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  Languages,
  MapPin,
  Printer,
  Star,
  Swords,
  Trophy,
} from 'lucide-react';
import type { CourseEnrichment } from '@/data/course-enrichment';
import {
  buildYouTubeSearchUrl,
  VERIFIED_DOMAIN_YOUTUBE_VIDEOS,
} from '@/data/verified-youtube-videos';
import { YouTubeEmbed } from '@/components/learning/youtube-embed';
import { Badge } from '@/components/ui/badge';
import { Button, buttonClasses } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TabKey =
  | 'roadmap'
  | 'career'
  | 'resume'
  | 'resources'
  | 'tanglish'
  | 'rating';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'roadmap', label: 'Roadmap & Practice' },
  { key: 'career', label: 'Career Evidence (TN / India)' },
  { key: 'resume', label: 'Resume & Portfolio' },
  { key: 'resources', label: 'English / Tamil Resources' },
  { key: 'tanglish', label: 'Tanglish Guide' },
  { key: 'rating', label: 'Rate Course' },
];

export function CourseEnrichmentTabs({
  courseId,
  enrichment,
}: {
  courseId: string;
  enrichment: CourseEnrichment;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>('roadmap');
  const [locationFilter, setLocationFilter] = useState<'all' | 'Tamil Nadu' | 'India (Pan-India)'>('all');
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [ratingMsg, setRatingMsg] = useState<{ error?: string; success?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const filteredCareer =
    locationFilter === 'all'
      ? enrichment.careerEvidence
      : enrichment.careerEvidence.filter((item) => item.state === locationFilter);

  async function submitRating(e: React.FormEvent) {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setRatingMsg({ error: 'Please select a star rating from 1 to 5.' });
      return;
    }
    setSubmitting(true);
    setRatingMsg({});
    try {
      const res = await fetch(`/api/courses/${courseId}/ratings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment }),
      });
      const json = (await res.json()) as { error?: string; average?: number; count?: number };
      if (!res.ok) {
        setRatingMsg({ error: json.error ?? 'Could not save rating.' });
      } else {
        setRatingMsg({
          success: `Thank you! Recorded (${json.count} rating${json.count === 1 ? '' : 's'}, average ${json.average}/5).`,
        });
        setComment('');
      }
    } catch {
      setRatingMsg({ error: 'Network error while submitting rating.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
      <div
        role="tablist"
        aria-label="Course details sections"
        className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-3"
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            type="button"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
              activeTab === tab.key
                ? 'bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                : 'bg-[var(--surface-muted)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Roadmap & Practice */}
      {activeTab === 'roadmap' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold">Module Roadmap & Assessment</h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Audience: {enrichment.audience}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/quizzes?course=${enrichment.slug}`}
                className={buttonClasses('primary', 'sm')}
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start Aptitude Quiz</span>
              </Link>
              <Link
                href={`/battle?course=${enrichment.slug}`}
                className={buttonClasses('outline', 'sm')}
              >
                <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2P Battle</span>
              </Link>
            </div>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {enrichment.roadmapModules.map((mod) => (
              <li
                key={mod.module}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1"
              >
                <p className="text-sm font-semibold">{mod.module}</p>
                <p className="text-xs text-[var(--fg-muted)]">{mod.focus}</p>
                <p className="pt-1 text-xs font-medium">
                  Deliverable: {mod.deliverable}
                </p>
              </li>
            ))}
          </ol>
          <p className="text-xs text-[var(--fg-muted)]">
            Prerequisites: {enrichment.prerequisites}
          </p>
        </div>
      )}

      {/* Career Evidence */}
      {activeTab === 'career' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Career Opportunities & Evidence</span>
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Employer targets are clearly separated from verified live vacancies. No placement or salary guarantees.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Tamil Nadu', 'India (Pan-India)'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocationFilter(loc)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium',
                    locationFilter === loc
                      ? 'border-transparent bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]',
                  )}
                >
                  {loc === 'all' ? 'All locations' : loc}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredCareer.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">{item.roleTitle}</h3>
                    <p className="text-xs text-[var(--fg-muted)]">{item.employerName}</p>
                  </div>
                  <Badge tone={item.verificationStatus === 'current_verified' ? 'success' : 'warning'}>
                    {item.verificationStatus === 'current_verified'
                      ? `Current opening verified (${item.checkedAt})`
                      : item.verificationStatus === 'employer_target'
                        ? 'Employer to explore'
                        : 'Not verified'}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-[var(--fg-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.city}, {item.state} ({item.workMode})
                  </span>
                  <span>Experience: {item.experienceBand}</span>
                  <span>Salary: {item.salaryDisplay}</span>
                  <span>Last checked: {item.checkedAt}</span>
                </div>
                <p className="text-xs text-[var(--fg-muted)]">{item.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resume & Portfolio */}
      {activeTab === 'resume' && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <h2 className="text-base font-semibold">Resume Template</h2>
            <p className="text-xs font-medium text-[var(--fg-muted)]">
              Headline: {enrichment.resumeTemplate.targetHeadline}
            </p>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Recommended Sections
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                {enrichment.resumeTemplate.sections.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Truthful Sample Bullet Templates
              </h3>
              <ul className="mt-1.5 space-y-1.5 text-xs text-[var(--fg-muted)]">
                {enrichment.resumeTemplate.sampleBullets.map((b, i) => (
                  <li key={i} className="rounded-lg bg-[var(--surface)] p-2.5">
                    • {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <h2 className="text-base font-semibold">
              Portfolio Project: {enrichment.portfolioGuide.projectTitle}
            </h2>
            <p className="text-xs text-[var(--fg-muted)]">
              {enrichment.portfolioGuide.brief}
            </p>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Deliverables
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                {enrichment.portfolioGuide.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Quality Checklist
              </h3>
              <ul className="mt-1.5 space-y-1 text-xs">
                {enrichment.portfolioGuide.checklist.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* English & Tamil Resources */}
      {activeTab === 'resources' && (() => {
        const domainKey = enrichment.domain.toLowerCase();
        const verified = domainKey.includes('data analytics')
          ? VERIFIED_DOMAIN_YOUTUBE_VIDEOS['data-analytics-business-intelligence']
          : domainKey.includes('ui/ux') || domainKey.includes('design')
            ? VERIFIED_DOMAIN_YOUTUBE_VIDEOS['ui-ux-design']
            : domainKey.includes('testing') || domainKey.includes('qa')
              ? VERIFIED_DOMAIN_YOUTUBE_VIDEOS['software-testing-quality-assurance']
              : {};

        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span>English Resources</span>
              </h2>
              {verified?.en ? (
                <div className="space-y-2">
                  <Badge tone="success">Verified YouTube video</Badge>
                  <p className="text-xs font-medium">
                    {verified.en.title}{' '}
                    <span className="text-[var(--fg-muted)]">— {verified.en.channel}</span>
                  </p>
                  <YouTubeEmbed urlOrId={verified.en.videoId} title={verified.en.title} />
                </div>
              ) : (
                enrichment.englishResources.map((r) => (
                  <div key={r.label} className="space-y-1 text-xs">
                    <p className="font-semibold">{r.label}</p>
                    <Badge tone={r.status === 'available' ? 'success' : 'warning'}>
                      {r.status === 'available'
                        ? 'Available — verified link'
                        : r.status === 'not_verified'
                          ? 'Not currently verified'
                          : 'Not available in this language'}
                    </Badge>
                    <p className="text-[var(--fg-muted)]">{r.note}</p>
                  </div>
                ))
              )}
              <a
                href={buildYouTubeSearchUrl(enrichment.title, 'en')}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('outline', 'sm')}
              >
                <span>Search English videos on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span>Tamil / Tanglish Resources</span>
              </h2>
              {verified?.ta ? (
                <div className="space-y-2">
                  <Badge tone="success">Verified YouTube video</Badge>
                  <p className="text-xs font-medium">
                    {verified.ta.title}{' '}
                    <span className="text-[var(--fg-muted)]">— {verified.ta.channel}</span>
                  </p>
                  <YouTubeEmbed urlOrId={verified.ta.videoId} title={verified.ta.title} />
                </div>
              ) : (
                enrichment.tamilResources.map((r) => (
                  <div key={r.label} className="space-y-1 text-xs">
                    <p className="font-semibold">{r.label}</p>
                    <Badge tone={r.status === 'available' ? 'success' : 'warning'}>
                      {r.status === 'available'
                        ? 'Available — verified link'
                        : r.status === 'not_verified'
                          ? 'Not currently verified'
                          : 'Not available in this language'}
                    </Badge>
                    <p className="text-[var(--fg-muted)]">{r.note}</p>
                  </div>
                ))
              )}
              <a
                href={buildYouTubeSearchUrl(enrichment.title, 'ta')}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('outline', 'sm')}
              >
                <span>Search Tamil videos on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        );
      })()}

      {/* Tanglish Guide */}
      {activeTab === 'tanglish' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Tanglish Learning Guide</span>
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Beginner-friendly Tamil-English explanation with glossary and practice questions.
              </p>
            </div>
            <Link
              href={`/courses/${enrichment.slug}/guide`}
              className={buttonClasses('primary', 'sm')}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Printable / PDF View</span>
            </Link>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2 text-sm">
            <p className="font-medium">{enrichment.tanglishGuide.intro}</p>
            <p className="text-xs text-[var(--fg-muted)]">
              {enrichment.tanglishGuide.simpleExplanation}
            </p>
          </div>
        </div>
      )}

      {/* Optional Course Rating */}
      {activeTab === 'rating' && (
        <form onSubmit={submitRating} className="max-w-lg space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Optional Course Rating</h2>
            <p className="text-xs text-[var(--fg-muted)]">
              Share honest feedback to help improve Nexviora. Ratings are optional and aggregated privately for admins.
            </p>
          </div>
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Course star rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                aria-label={`Rate ${value} out of 5`}
                onClick={() => setRating(value)}
                className={cn(
                  'rounded-lg border p-2 transition-colors',
                  value <= rating
                    ? 'border-[var(--accent-career)] bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]',
                )}
              >
                <Star className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Optional comment or improvement suggestion…"
            aria-label="Optional rating comment"
            className="block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none"
          />
          {ratingMsg.error && (
            <p role="alert" className="text-xs font-medium text-[var(--danger)]">
              {ratingMsg.error}
            </p>
          )}
          {ratingMsg.success && (
            <p role="status" className="text-xs font-medium text-[var(--success)]">
              {ratingMsg.success}
            </p>
          )}
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit rating'}
          </Button>
        </form>
      )}
    </section>
  );
}
