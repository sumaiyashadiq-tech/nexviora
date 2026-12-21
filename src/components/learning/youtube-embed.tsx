'use client';

import { ExternalLink, VideoOff } from 'lucide-react';
import { extractSafeYoutubeId } from '@/lib/validation/cms';

export function YouTubeEmbed({
  urlOrId,
  title,
}: {
  urlOrId: string | null | undefined;
  title: string;
}) {
  const safeId =
    urlOrId && /^[a-zA-Z0-9_-]{11}$/.test(urlOrId)
      ? urlOrId
      : extractSafeYoutubeId(urlOrId);

  if (!safeId) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)] p-4 text-xs text-[var(--fg-muted)]">
        <VideoOff className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>No verified YouTube video URL is available for this lesson yet.</span>
      </div>
    );
  }

  const watchUrl = `https://www.youtube.com/watch?v=${safeId}`;

  return (
    <div className="space-y-2">
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${safeId}`}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
        <span>If embedding is disabled by the video owner, watch directly on YouTube.</span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] underline hover:opacity-80"
        >
          <span>Open on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
