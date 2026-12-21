'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioLecturePlayer({
  lectureId,
  title,
  description,
  initialPositionSeconds,
  initialCompletedAt,
  canTrackProgress,
}: {
  lectureId: string;
  title: string;
  description: string | null;
  initialPositionSeconds: number;
  initialCompletedAt: string | null;
  canTrackProgress: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSavedAtRef = useRef<number>(0);

  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [loadingUrl, setLoadingUrl] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialPositionSeconds);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [completed, setCompleted] = useState(Boolean(initialCompletedAt));

  const persistProgress = useCallback(
    async (seconds: number, markCompleted = false) => {
      if (!canTrackProgress) return;
      try {
        await fetch('/api/learning/audio-progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audioLectureId: lectureId,
            positionSeconds: Math.max(0, Math.floor(seconds)),
            completed: markCompleted || undefined,
          }),
        });
      } catch {
        // Non-blocking progress save failure
      }
    },
    [canTrackProgress, lectureId],
  );

  const loadSignedAudio = useCallback(async () => {
    setLoadingUrl(true);
    setError(null);
    try {
      const res = await fetch(`/api/materials/audio/${lectureId}`, {
        cache: 'no-store',
      });
      const json = (await res.json()) as { signedUrl?: string; error?: string };
      if (!res.ok || !json.signedUrl) {
        setError(json.error ?? 'Could not load audio lecture.');
        return null;
      }
      setSignedUrl(json.signedUrl);
      return json.signedUrl;
    } catch {
      setError('Network error while requesting audio access.');
      return null;
    } finally {
      setLoadingUrl(false);
    }
  }, [lectureId]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  async function handleTogglePlay() {
    if (!signedUrl) {
      const url = await loadSignedAudio();
      if (!url) return;
      // Wait one tick for <audio src={url}> to attach
      requestAnimationFrame(() => {
        const el = audioRef.current;
        if (!el) return;
        if (initialPositionSeconds > 0 && el.currentTime < 1) {
          el.currentTime = initialPositionSeconds;
        }
        el.playbackRate = speed;
        void el.play().then(
          () => setPlaying(true),
          () => setError('Playback could not start. Check audio support or retry.'),
        );
      });
      return;
    }

    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
      void persistProgress(el.currentTime);
    } else {
      el.playbackRate = speed;
      void el.play().then(
        () => setPlaying(true),
        () => setError('Playback interrupted. Try reloading audio access.'),
      );
    }
  }

  function handleSeek(nextTime: number) {
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
    void persistProgress(nextTime);
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <Headphones
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-career)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold">{title}</p>
            {description && (
              <p className="text-xs text-[var(--fg-muted)]">{description}</p>
            )}
          </div>
        </div>
        {completed && (
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            Listened
          </span>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-[var(--danger)]"
        >
          <span>{error}</span>
          <Button type="button" variant="outline" size="sm" onClick={loadSignedAudio}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </Button>
        </div>
      )}

      {signedUrl && (
        <audio
          ref={audioRef}
          src={signedUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            if (Number.isFinite(el.duration)) setDuration(el.duration);
            if (initialPositionSeconds > 0 && initialPositionSeconds < el.duration) {
              el.currentTime = initialPositionSeconds;
              setCurrentTime(initialPositionSeconds);
            }
          }}
          onTimeUpdate={(e) => {
            const sec = e.currentTarget.currentTime;
            setCurrentTime(sec);
            const now = Date.now();
            if (now - lastSavedAtRef.current > 10_000) {
              lastSavedAtRef.current = now;
              void persistProgress(sec);
            }
          }}
          onEnded={(e) => {
            setPlaying(false);
            setCompleted(true);
            void persistProgress(e.currentTarget.duration || currentTime, true);
          }}
          onError={() => {
            setPlaying(false);
            setError('Audio stream interrupted or access link expired.');
          }}
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          size="sm"
          onClick={handleTogglePlay}
          disabled={loadingUrl}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {loadingUrl
              ? 'Loading...'
              : playing
                ? 'Pause'
                : currentTime > 0 && !signedUrl
                  ? `Resume (${formatTime(currentTime)})`
                  : 'Play'}
          </span>
        </Button>

        <div className="flex min-w-[160px] flex-1 items-center gap-2">
          <span className="w-10 text-right font-mono text-xs text-[var(--fg-muted)]">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            aria-label={`Seek ${title}`}
            min={0}
            max={duration > 0 ? Math.floor(duration) : Math.max(1, Math.floor(currentTime))}
            value={Math.floor(currentTime)}
            disabled={!signedUrl}
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="h-2 flex-1 cursor-pointer accent-[var(--accent-career)] disabled:cursor-not-allowed disabled:opacity-50"
          />
          <span className="w-10 font-mono text-xs text-[var(--fg-muted)]">
            {formatTime(duration)}
          </span>
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
          <span>Speed</span>
          <select
            aria-label={`Playback speed for ${title}`}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--fg)]"
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>
                {s}x
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
