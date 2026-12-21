'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  FileText,
  Headphones,
  HelpCircle,
  Video,
} from 'lucide-react';
import type { LearningCourseWorkspace } from '@/server/services/learning';
import { toggleSessionCompleteAction } from '@/features/learning/actions';
import { Button, buttonClasses } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AudioLecturePlayer } from './audio-player';
import { PdfMaterialCard } from './pdf-download-button';
import { YouTubeEmbed } from './youtube-embed';
import { cn } from '@/lib/utils';

export function LearningWorkspaceView({
  workspace,
}: {
  workspace: LearningCourseWorkspace;
}) {
  const [selectedId, setSelectedId] = useState<string>(
    workspace.sessions[0]?.id ?? '',
  );
  const [showVideo, setShowVideo] = useState(false);

  const activeIndex = Math.max(
    0,
    workspace.sessions.findIndex((s) => s.id === selectedId),
  );
  const activeSession = workspace.sessions[activeIndex] ?? workspace.sessions[0] ?? null;
  const prevSession = activeIndex > 0 ? workspace.sessions[activeIndex - 1] : null;
  const nextSession =
    activeIndex >= 0 && activeIndex < workspace.sessions.length - 1
      ? workspace.sessions[activeIndex + 1]
      : null;

  const completedCount = workspace.sessions.filter((s) => s.completed).length;
  const totalCount = workspace.sessions.length;
  const computedPercent = Math.min(100, Math.max(0, workspace.enrollmentProgress));
  const isCourseCompleted =
    computedPercent >= 100 || (totalCount > 0 && completedCount === totalCount);

  return (
    <div className="space-y-6">
      {/* Progress Bar & Course Completion Status */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Course Progress
              </p>
              {isCourseCompleted && (
                <Badge tone="success">
                  <Award className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                  COMPLETED
                </Badge>
              )}
              {workspace.isStaffPreview && (
                <Badge tone="warning">Instructor/Admin Preview Mode</Badge>
              )}
            </div>
            <p className="text-xl font-bold tracking-tight">
              {computedPercent}% complete
              <span className="ml-2 text-sm font-normal text-[var(--fg-muted)]">
                ({completedCount} of {totalCount} session{totalCount === 1 ? '' : 's'} done)
              </span>
            </p>
          </div>
          <Link href="/dashboard" className={buttonClasses('outline', 'sm')}>
            View on Dashboard
          </Link>
        </div>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]"
          role="progressbar"
          aria-valuenow={computedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course completion progress"
        >
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500 ease-out',
              isCourseCompleted ? 'bg-[var(--success)]' : 'bg-[var(--accent-career)]',
            )}
            style={{ width: `${computedPercent}%` }}
          />
        </div>

        {isCourseCompleted && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--success)]/30 bg-[var(--surface-muted)] px-4 py-3 text-sm">
            <p className="font-medium text-[var(--fg)]">
              Congratulations! All sessions in this course are marked <strong>COMPLETED</strong>. It stays saved on your dashboard for revision anytime.
            </p>
            <Link href="/quizzes" className={buttonClasses('primary', 'sm')}>
              Take Final Aptitude Quiz
            </Link>
          </div>
        )}
      </section>

      {workspace.sessions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <h2 className="text-lg font-semibold">No active sessions yet</h2>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            Your instructor is preparing the audio-first lessons for this course.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Structured Module / Session Sidebar */}
          <nav
            aria-label="Course sessions"
            className="h-fit space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:sticky lg:top-6 lg:col-span-1"
          >
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Course Modules & Sessions
              </h2>
              <Badge tone={isCourseCompleted ? 'success' : 'neutral'}>
                {completedCount}/{totalCount}
              </Badge>
            </div>
            <ul className="space-y-2">
              {workspace.sessions.map((session, idx) => {
                const isSelected = activeSession?.id === session.id;
                return (
                  <li key={session.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(session.id);
                        setShowVideo(false);
                      }}
                      className={cn(
                        'nx-card-lift flex w-full items-start gap-2.5 rounded-xl border px-3 py-3 text-left text-sm transition-colors',
                        isSelected
                          ? 'border-[var(--accent-career)] bg-[var(--accent-career-soft)] font-semibold text-[var(--accent-career)]'
                          : 'border-transparent bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--border)]',
                      )}
                    >
                      {session.completed ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                          aria-label="Completed"
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-muted)]"
                          aria-label="Not completed"
                        />
                      )}
                      <span className="min-w-0 flex-1 space-y-0.5">
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                          Session {idx + 1}
                        </span>
                        <span className="line-clamp-2 block">{session.title}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Active Session Structured Flow */}
          {activeSession && (
            <div key={activeSession.id} className="nx-fade-in space-y-5 lg:col-span-2">
              {/* Session Header + Completion Control */}
              <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="career">
                        Session {activeIndex + 1} of {totalCount}
                      </Badge>
                      <Badge tone={activeSession.completed ? 'success' : 'neutral'}>
                        {activeSession.completed ? 'Completed' : 'In Progress'}
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {activeSession.title}
                    </h2>
                  </div>

                  {!workspace.isStaffPreview && (
                    <form action={toggleSessionCompleteAction}>
                      <input type="hidden" name="sessionId" value={activeSession.id} />
                      <input type="hidden" name="courseId" value={workspace.course.id} />
                      <input type="hidden" name="slug" value={workspace.course.slug} />
                      <input
                        type="hidden"
                        name="completed"
                        value={String(!activeSession.completed)}
                      />
                      <Button
                        type="submit"
                        variant={activeSession.completed ? 'outline' : 'primary'}
                        size="sm"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {activeSession.completed
                            ? 'Completed (Undo)'
                            : 'Mark session complete'}
                        </span>
                      </Button>
                    </form>
                  )}
                </div>

                {activeSession.description && (
                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                    {activeSession.description}
                  </p>
                )}

                {activeSession.objectives.length > 0 && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Learning Objectives & Session Notes</span>
                    </h3>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                      {activeSession.objectives.map((obj, idx) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* 1. Video Lecture (Expandable) */}
              {activeSession.youtubeId && (
                <details
                  className="nx-accordion rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  open={showVideo}
                  onToggle={(e) => setShowVideo((e.currentTarget as HTMLDetailsElement).open)}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-2 text-base font-semibold">
                    <span className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
                      <span>1. Video Lecture (Supporting Visual)</span>
                    </span>
                    <ChevronDown className="nx-chevron h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  </summary>
                  <div className="mt-4">
                    <YouTubeEmbed
                      urlOrId={activeSession.youtubeId}
                      title={`${activeSession.title} supporting video`}
                    />
                  </div>
                </details>
              )}

              {/* 2. Voice Lectures (Expandable, Open by Default) */}
              <details
                className="nx-accordion rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                open
              >
                <summary className="flex cursor-pointer items-center justify-between gap-2 text-base font-semibold">
                  <span className="flex items-center gap-2">
                    <Headphones className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
                    <span>Voice Lectures ({activeSession.audioLectures.length})</span>
                  </span>
                  <ChevronDown className="nx-chevron h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                </summary>
                <div className="mt-4 space-y-3">
                  <p className="text-xs text-[var(--fg-muted)]">
                    Primary audio instruction with playback speed control and automatic resume.
                  </p>
                  {activeSession.audioLectures.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[var(--border)] p-4 text-sm text-[var(--fg-muted)]">
                      No voice lectures uploaded for this session yet.
                    </p>
                  ) : (
                    activeSession.audioLectures.map((lecture) => (
                      <AudioLecturePlayer
                        key={lecture.id}
                        lectureId={lecture.id}
                        title={lecture.title}
                        description={lecture.description}
                        initialPositionSeconds={lecture.positionSeconds}
                        initialCompletedAt={lecture.completedAt}
                        canTrackProgress={!workspace.isStaffPreview}
                      />
                    ))
                  )}
                </div>
              </details>

              {/* 3. Learning Materials & Detailed Tanglish Notes (Expandable, Open by Default) */}
              <details
                className="nx-accordion rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                open
              >
                <summary className="flex cursor-pointer items-center justify-between gap-2 text-base font-semibold">
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
                    <span>Study Materials & Detailed Tanglish Notes</span>
                  </span>
                  <ChevronDown className="nx-chevron h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                </summary>
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg)] p-3.5 text-xs">
                    <span className="text-[var(--fg-muted)]">
                      Open the printable Tanglish PDF guide with Summary, Standard, or Detailed Exam-Ready notes.
                    </span>
                    <Link
                      href={`/courses/${workspace.course.slug}/guide`}
                      className={buttonClasses('outline', 'sm')}
                    >
                      Open Tanglish PDF Guide
                    </Link>
                  </div>

                  {activeSession.studyMaterials.length === 0 &&
                  workspace.courseLevelMaterials.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[var(--border)] p-4 text-sm text-[var(--fg-muted)]">
                      No additional PDF files uploaded to this session yet. Use the Tanglish PDF Guide above for detailed notes.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {activeSession.studyMaterials.map((mat) => (
                        <PdfMaterialCard
                          key={mat.id}
                          materialId={mat.id}
                          title={mat.title}
                          description={mat.description}
                          languageStyle={mat.languageStyle}
                          version={mat.version}
                        />
                      ))}
                      {workspace.courseLevelMaterials.map((mat) => (
                        <PdfMaterialCard
                          key={mat.id}
                          materialId={mat.id}
                          title={`${mat.title} (Course Guide)`}
                          description={mat.description}
                          languageStyle={mat.languageStyle}
                          version={mat.version}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </details>

              {/* 4. Session Quiz (Immediately Below the Lecture) */}
              <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="flex items-center gap-2 text-base font-semibold">
                      <HelpCircle className="h-4 w-4 text-[var(--accent-ai)]" aria-hidden="true" />
                      <span>Practice Quiz — Check Your Understanding</span>
                    </h3>
                    <p className="text-xs text-[var(--fg-muted)]">
                      Test yourself right after completing <strong>{activeSession.title}</strong> with instant server-scored explanations.
                    </p>
                  </div>
                  <Link href="/quizzes" className={buttonClasses('ai', 'sm')}>
                    Start Session Quiz
                  </Link>
                </div>
              </section>

              {/* Previous / Next Session Navigation */}
              <nav
                aria-label="Session navigation"
                className="flex flex-wrap items-center justify-between gap-3 pt-1"
              >
                {prevSession ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedId(prevSession.id);
                      setShowVideo(false);
                    }}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous: {prevSession.title}</span>
                  </Button>
                ) : (
                  <span />
                )}

                {nextSession ? (
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setSelectedId(nextSession.id);
                      setShowVideo(false);
                    }}
                  >
                    <span>Next: {nextSession.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Link href="/quizzes" className={buttonClasses('outline', 'sm')}>
                    <span>All sessions done — Take Quiz</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
