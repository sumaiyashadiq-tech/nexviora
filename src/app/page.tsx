import Link from 'next/link';
import { ArrowRight, BookOpen, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { CourseCard } from '@/components/catalog/course-card';
import { buttonClasses } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { listPublishedCourses, getUserEnrollments } from '@/server/services/catalog';
import { getCurrentActor } from '@/server/services/auth';
import { getBrandSettings } from '@/server/services/settings';
import { LandingAuthBar } from '@/components/auth/landing-auth-bar';

export default async function HomePage() {
  const [actor, brand, allCourses] = await Promise.all([
    getCurrentActor(),
    getBrandSettings(),
    listPublishedCourses(),
  ]);

  const enrollments = actor ? await getUserEnrollments(actor.userId) : [];
  const enrollmentMap = new Map(
    enrollments.map((e) => [e.courseId, e.status]),
  );

  const careerCourses = allCourses.filter((c) => c.track === 'career');
  const aiCourses = allCourses.filter((c) => c.track !== 'career');
  const displayName =
    brand.appName === 'SkillSphere Academy' ? 'Nexviora' : brand.appName;

  return (
    <ShellWrapper>
      <div className="space-y-10">
        {/* Hero */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-4">
              <Badge tone="career">Non-Coding Careers & AI Academy</Badge>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
                Build practical career skills and AI literacy with {displayName}
              </h1>
              <p className="text-base leading-relaxed text-[var(--fg-muted)]">
                Explore 12 broad domains and 115 structured courses with voice-first lessons, Tanglish printable guides, sourced career evidence (Tamil Nadu & India), resume & portfolio blueprints, timed aptitude quizzes, and 2-player course battles.
              </p>
              <LandingAuthBar />
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/domains" className={buttonClasses('primary', 'lg')}>
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Explore 12 Domains</span>
                </Link>
                <Link href="/quizzes" className={buttonClasses('ai', 'lg')}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Start Aptitude Quiz</span>
                </Link>
                <Link href="/battle" className={buttonClasses('outline', 'lg')}>
                  <span>Two Player Battle</span>
                </Link>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center md:w-56">
              <img
                src="/images/robot-guide.jpg"
                alt="SkillSphere friendly heart-themed robot guide"
                className="h-32 w-32 rounded-2xl border border-[var(--border)] object-cover"
              />
              <p className="text-xs font-semibold">Friendly Robot Guide</p>
              <p className="text-[11px] text-[var(--fg-muted)]">
                Click &ldquo;Ask Guide&rdquo; bottom-right for voice or text help.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold">Audio-First Sessions</h2>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  Structured voice lessons and study notes; video is optional supporting material.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-ai)]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold">Separate Career & AI Tracks</h2>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  AI Fundamentals, AI Tools, and AI-Assisted Careers stay cleanly separated.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-career)]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold">Verified Private Progress</h2>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  Server-verified assessments, practical feedback, and private-platform certificates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Career Academy Preview */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <Badge tone="career">Track A — Career Academy</Badge>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                Non-Coding Career Paths
              </h2>
              <p className="text-sm text-[var(--fg-muted)]">
                Role foundations, daily work, practical exercises, and realistic employer expectations.
              </p>
            </div>
            <Link
              href="/courses?track=career"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-career)] hover:underline"
            >
              <span>View all {careerCourses.length} career courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerCourses.slice(0, 3).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                enrollmentStatus={enrollmentMap.get(course.id) ?? null}
              />
            ))}
          </div>
        </section>

        {/* AI Academy Preview */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <Badge tone="ai">Track B — AI Learning Academy</Badge>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                AI Fundamentals, AI Tools & AI-Assisted Workflows
              </h2>
              <p className="text-sm text-[var(--fg-muted)]">
                Beginner-friendly AI education kept distinct from core non-coding career paths.
              </p>
            </div>
            <Link
              href="/courses?track=ai_all"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-ai)] hover:underline"
            >
              <span>View all {aiCourses.length} AI courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aiCourses.slice(0, 3).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                enrollmentStatus={enrollmentMap.get(course.id) ?? null}
              />
            ))}
          </div>
        </section>
      </div>
    </ShellWrapper>
  );
}
