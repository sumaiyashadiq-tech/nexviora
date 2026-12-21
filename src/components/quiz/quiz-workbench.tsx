'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Clock, Play, Trophy } from 'lucide-react';
import { COURSE_ENRICHMENTS } from '@/data/course-enrichment';
import { DIFFICULTY_LABELS } from '@/data/aptitude-bank';
import { Button, buttonClasses } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type SafeQuestion = {
  id: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prompt: string;
  options: string[];
};

type AttemptPayload = {
  id: string;
  courseSlug: string;
  courseTitle: string;
  difficulty: 'easy' | 'medium' | 'hard';
  expiresAt: number;
  durationSeconds: number;
  questions: SafeQuestion[];
  answers: Record<string, string>;
};

type ResultPayload = {
  id: string;
  courseTitle: string;
  difficulty: string;
  score: number;
  maxScore: number;
  percent: number;
  passed: boolean;
  focusLossCount: number;
  breakdown: {
    id: string;
    topic: string;
    prompt: string;
    selectedAnswer: string | null;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string;
  }[];
};

function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

export function QuizWorkbench({ initialCourseSlug }: { initialCourseSlug?: string }) {
  const defaultSlug = COURSE_ENRICHMENTS.some((c) => c.slug === initialCourseSlug)
    ? initialCourseSlug!
    : 'data-analytics';

  const [courseSlug, setCourseSlug] = useState(defaultSlug);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [attempt, setAttempt] = useState<AttemptPayload | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [focusLossCount, setFocusLossCount] = useState(0);
  const [result, setResult] = useState<ResultPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!attempt || result) return;
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.round((attempt.expiresAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [attempt, result]);

  useEffect(() => {
    if (!attempt || result) return;
    const onVisibility = () => {
      if (document.hidden) {
        setFocusLossCount((c) => c + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [attempt, result]);

  async function startQuiz() {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/quiz/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseSlug, difficulty }),
      });
      const json = (await res.json()) as AttemptPayload & { error?: string };
      if (!res.ok) {
        setError(json.error ?? 'Could not start quiz.');
        return;
      }
      setAttempt(json);
      setAnswers({});
      setCurrentIdx(0);
      setFocusLossCount(0);
      setSecondsLeft(json.durationSeconds);
    } catch {
      setError('Network error while starting quiz.');
    } finally {
      setBusy(false);
    }
  }

  async function selectOption(questionId: string, option: string) {
    if (!attempt) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    try {
      await fetch(`/api/quiz/attempts/${attempt.id}/answers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId, selectedOption: option }),
      });
    } catch {
      // Non-blocking autosave
    }
  }

  async function submitQuiz() {
    if (!attempt) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/quiz/attempts/${attempt.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ focusLossCount }),
      });
      const json = (await res.json()) as ResultPayload & { error?: string };
      if (!res.ok) {
        setError(json.error ?? 'Could not submit quiz.');
        return;
      }
      setResult(json);
    } catch {
      setError('Network error while submitting quiz.');
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge tone={result.passed ? 'success' : 'warning'}>
                {result.passed ? 'Passed' : 'Keep Practicing'}
              </Badge>
              <h2 className="mt-2 text-2xl font-bold">
                {result.courseTitle} — {result.score}/{result.maxScore} ({result.percent}%)
              </h2>
            </div>
            <Trophy className="h-8 w-8 text-[var(--accent-career)]" aria-hidden="true" />
          </div>
          {result.focusLossCount > 0 && (
            <p className="flex items-center gap-2 rounded-lg bg-[var(--surface-muted)] px-3 py-2 text-xs text-[var(--fg-muted)]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Integrity notice (signal only, not proof): tab focus changed {result.focusLossCount} time(s).
              </span>
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-2">
            <Button type="button" onClick={() => { setAttempt(null); setResult(null); }}>
              Take another randomized quiz
            </Button>
            <Link href="/battle" className={buttonClasses('outline', 'md')}>
              Challenge a friend (2P Battle)
            </Link>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Answer Explanations</h3>
          {result.breakdown.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--fg-muted)]">
                  Q{idx + 1} · {item.topic}
                </span>
                <Badge tone={item.isCorrect ? 'success' : 'warning'}>
                  {item.isCorrect ? 'Correct' : 'Incorrect'}
                </Badge>
              </div>
              <p className="text-sm font-semibold">{item.prompt}</p>
              <p className="text-xs">
                Your answer: <strong>{item.selectedAnswer ?? 'Not answered'}</strong> · Correct:{' '}
                <strong>{item.correctAnswer}</strong>
              </p>
              <p className="rounded-lg bg-[var(--bg)] p-2.5 text-xs text-[var(--fg-muted)]">
                {item.explanation}
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  if (attempt) {
    const q = attempt.questions[currentIdx];
    const selected = q ? answers[q.id] : undefined;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div>
            <p className="text-xs font-semibold text-[var(--fg-muted)]">
              {attempt.courseTitle} · {attempt.difficulty.toUpperCase()}
            </p>
            <p className="text-sm font-bold">
              Question {currentIdx + 1} of {attempt.questions.length}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[var(--accent-career-soft)] px-3 py-1.5 font-mono text-sm font-bold">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div
            className="h-full rounded-full bg-[var(--accent-career)] transition-all"
            style={{
              width: `${((currentIdx + 1) / attempt.questions.length) * 100}%`,
            }}
          />
        </div>

        {q && (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
            <Badge tone="neutral">{q.topic}</Badge>
            <h2 className="text-xl font-semibold leading-snug">{q.prompt}</h2>
            <div className="space-y-2.5" role="radiogroup" aria-label={q.prompt}>
              {q.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected === option}
                  onClick={() => void selectOption(q.id, option)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    selected === option
                      ? 'border-[var(--accent-career)] bg-[var(--accent-career-soft)] font-semibold'
                      : 'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span>{option}</span>
                  {selected === option && (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[var(--danger)]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
              <Button
                type="button"
                variant="outline"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              >
                Previous
              </Button>
              <div className="flex gap-2">
                {currentIdx < attempt.questions.length - 1 ? (
                  <Button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(attempt.questions.length - 1, i + 1))}
                  >
                    Next question
                  </Button>
                ) : (
                  <Button type="button" disabled={busy} onClick={() => void submitQuiz()}>
                    {busy ? 'Scoring...' : 'Submit quiz'}
                  </Button>
                )}
              </div>
            </div>
          </section>
        )}

        <p className="text-xs text-[var(--fg-muted)]">
          Honest integrity notice: Question order and options are shuffled server-side and answer keys are withheld until submission. Browser controls cannot fully prevent external cameras or second devices; focus-loss events are logged as signals only.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quiz-course" className="block text-xs font-semibold">
            Select course / domain pool
          </label>
          <select
            id="quiz-course"
            value={courseSlug}
            onChange={(e) => setCourseSlug(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
          >
            {COURSE_ENRICHMENTS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title} ({c.domain})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quiz-difficulty" className="block text-xs font-semibold">
            Difficulty & time limit
          </label>
          <select
            id="quiz-difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
            className="mt-1.5 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
          >
            {(['easy', 'medium', 'hard'] as const).map((d) => (
              <option key={d} value={d}>
                {DIFFICULTY_LABELS[d]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--danger)]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <p className="text-xs text-[var(--fg-muted)]">
          One question at a time · Shuffled options · Server-side scoring · Explanations unlocked after submit
        </p>
        <Button type="button" size="lg" disabled={busy} onClick={() => void startQuiz()}>
          <Play className="h-4 w-4" aria-hidden="true" />
          <span>{busy ? 'Preparing...' : 'Start Aptitude Quiz'}</span>
        </Button>
      </div>
    </section>
  );
}
