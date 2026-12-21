'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, Swords, Trophy } from 'lucide-react';
import { COURSE_ENRICHMENTS } from '@/data/course-enrichment';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type BattlePlayerSummary = {
  id: string;
  displayName: string;
  answeredCount: number;
  totalQuestions: number;
  totalScore: number;
  correctCount: number;
  finished: boolean;
};

type BattleQuestion = {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  answered: boolean;
};

type BattleState = {
  code: string;
  courseTitle: string;
  status: 'waiting' | 'active' | 'finished';
  scoringRules: {
    correctPoints: number;
    maxTimeBonusPerQuestion: number;
    completionBonus: number;
    questionTimeSeconds: number;
  };
  winnerId: string | 'tie' | null;
  players: BattlePlayerSummary[];
  viewerQuestions: BattleQuestion[];
};

function nowMs(): number {
  return Date.now();
}

export function BattleWorkbench({
  initialCourseSlug,
  initialJoinCode,
}: {
  initialCourseSlug?: string;
  initialJoinCode?: string;
}) {
  const defaultSlug = COURSE_ENRICHMENTS.some((c) => c.slug === initialCourseSlug)
    ? initialCourseSlug!
    : 'data-analytics';

  const [playerId] = useState(() => `p-${Math.random().toString(36).slice(2, 10)}`);
  const [displayName, setDisplayName] = useState('');
  const [courseSlug, setCourseSlug] = useState(defaultSlug);
  const [joinCode, setJoinCode] = useState((initialJoinCode ?? '').toUpperCase());
  const [room, setRoom] = useState<BattleState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const questionShownAtRef = useRef<number>(0);

  useEffect(() => {
    questionShownAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!room || room.status === 'finished') return;
    const poll = window.setInterval(async () => {
      try {
        const res = await fetch(
          `/api/battles/rooms/${room.code}/state?playerId=${encodeURIComponent(playerId)}`,
        );
        if (res.ok) {
          const data = (await res.json()) as BattleState;
          setRoom(data);
        }
      } catch {
        // Ignore transient poll error
      }
    }, 3000);
    return () => window.clearInterval(poll);
  }, [room, playerId]);

  async function createRoom() {
    setError(null);
    const name = displayName.trim() || 'Player 1';
    const res = await fetch('/api/battles/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseSlug, playerId, displayName: name }),
    });
    const json = (await res.json()) as BattleState & { error?: string };
    if (!res.ok) {
      setError(json.error ?? 'Could not create battle room.');
      return;
    }
    questionShownAtRef.current = Date.now();
    setRoom(json);
  }

  async function joinRoom() {
    setError(null);
    const name = displayName.trim() || 'Player 2';
    const res = await fetch('/api/battles/rooms/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: joinCode.trim().toUpperCase(),
        playerId,
        displayName: name,
      }),
    });
    const json = (await res.json()) as BattleState & { error?: string };
    if (!res.ok) {
      setError(json.error ?? 'Could not join battle room.');
      return;
    }
    questionShownAtRef.current = Date.now();
    setRoom(json);
  }

  async function answerQuestion(questionId: string, selectedAnswer: string) {
    if (!room) return;
    const elapsedMs = Math.max(0, nowMs() - questionShownAtRef.current);
    const res = await fetch(`/api/battles/rooms/${room.code}/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerId, questionId, selectedAnswer, elapsedMs }),
    });
    const json = (await res.json()) as BattleState & { error?: string };
    if (res.ok) {
      questionShownAtRef.current = nowMs();
      setRoom(json);
    } else {
      setError(json.error ?? 'Failed to record answer.');
    }
  }

  if (room) {
    const nextQ = room.viewerQuestions.find((q) => !q.answered);
    const winner =
      room.winnerId === 'tie'
        ? 'Shared Tie!'
        : room.players.find((p) => p.id === room.winnerId)?.displayName ?? null;

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge tone="career">{room.status.toUpperCase()}</Badge>
              <h2 className="mt-2 text-2xl font-bold">{room.courseTitle} Battle</h2>
            </div>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(room.code);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono text-lg font-bold tracking-widest"
            >
              <span>{room.code}</span>
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copied && <span className="font-sans text-xs font-normal">Copied</span>}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {room.players.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold">
                    {p.displayName} {p.id === playerId ? '(You)' : ''}
                  </p>
                  <Badge tone="neutral">{p.totalScore} pts</Badge>
                </div>
                <p className="mt-1 text-xs text-[var(--fg-muted)]">
                  Progress: {p.answeredCount}/{p.totalQuestions} · Correct: {p.correctCount}
                </p>
              </div>
            ))}
          </div>

          {room.status === 'waiting' && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm text-[var(--fg-muted)]">
              <span>
                Share invite code <strong className="font-mono text-[var(--fg)]">{room.code}</strong> or send the invite link (expires in 30 minutes).
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={async () => {
                  try {
                    const url = `${window.location.origin}/battle?code=${encodeURIComponent(room.code)}`;
                    await navigator.clipboard.writeText(url);
                    setLinkCopied(true);
                    window.setTimeout(() => setLinkCopied(false), 2000);
                  } catch {
                    // ignore
                  }
                }}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{linkCopied ? 'Invite link copied' : 'Copy Invite Link'}</span>
              </Button>
            </div>
          )}

          {room.status === 'finished' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--accent-career-soft)] p-4 font-semibold">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5" aria-hidden="true" />
                <span>Battle complete — Winner: {winner}</span>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setRoom(null);
                  setJoinCode('');
                  setError(null);
                }}
              >
                Rematch / New Battle
              </Button>
            </div>
          )}
        </section>

        {nextQ && room.status !== 'finished' && (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
            <Badge tone="neutral">{nextQ.topic}</Badge>
            <h3 className="text-xl font-semibold">{nextQ.prompt}</h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {nextQ.options.map((opt) => (
                <Button
                  key={opt}
                  type="button"
                  variant="outline"
                  className="h-auto justify-start py-3 text-left"
                  onClick={() => void answerQuestion(nextQ.id, opt)}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </section>
        )}

        {!nextQ && room.status !== 'finished' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--fg-muted)]">
            You have completed all synchronized battle questions! Waiting for your opponent to finish…
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-xs text-[var(--fg-muted)]">
        <p className="font-semibold text-[var(--fg)]">Transparent Scoring Rules (Published Before Start)</p>
        <p className="mt-1">
          +100 pts per correct answer · Up to +30 pts speed bonus · +50 pts completion bonus. Ties break by correct answers, then lower total response time, then shared tie. Both players receive the exact same synchronized questions in the same order.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Swords className="h-5 w-5" aria-hidden="true" />
            <span>Create Battle Room</span>
          </h2>
          <div>
            <label htmlFor="battle-name" className="block text-xs font-medium">
              Your display name
            </label>
            <input
              id="battle-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g., Asha"
              className="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="battle-course" className="block text-xs font-medium">
              Course
            </label>
            <select
              id="battle-course"
              value={courseSlug}
              onChange={(e) => setCourseSlug(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
            >
              {COURSE_ENRICHMENTS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <Button type="button" onClick={() => void createRoom()} className="w-full">
            Create Room & Get Invite Code
          </Button>
        </section>

        <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Join Existing Room</h2>
          <div>
            <label htmlFor="battle-code" className="block text-xs font-medium">
              6-character invite code
            </label>
            <input
              id="battle-code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="ABC123"
              maxLength={8}
              className="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm uppercase tracking-widest"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => void joinRoom()}
            disabled={joinCode.trim().length < 4}
            className="w-full"
          >
            Join Battle
          </Button>
        </section>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-[var(--surface-muted)] px-4 py-3 text-sm font-medium text-[var(--danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
