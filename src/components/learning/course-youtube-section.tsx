import { ExternalLink, Languages, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { YouTubeEmbed } from '@/components/learning/youtube-embed';
import {
  buildYouTubeSearchUrl,
  getVerifiedYouTubeByLabel,
  getVerifiedYouTubeForDomain,
} from '@/data/verified-youtube-videos';

export function CourseYouTubeSection({
  courseTitle,
  domainSlug,
  categoryName,
}: {
  courseTitle: string;
  domainSlug?: string;
  categoryName?: string | null;
}) {
  const fromDomain = domainSlug ? getVerifiedYouTubeForDomain(domainSlug) : {};
  const youtubeResources =
    fromDomain.en || fromDomain.ta
      ? fromDomain
      : getVerifiedYouTubeByLabel(categoryName ?? courseTitle);

  const tamilSearchUrl = buildYouTubeSearchUrl(courseTitle, 'ta');
  const englishSearchUrl = buildYouTubeSearchUrl(courseTitle, 'en');

  return (
    <section
      id="youtube-videos"
      className="grid gap-5 md:grid-cols-2"
      aria-label={`YouTube video lessons for ${courseTitle}`}
    >
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span>Tamil Video Lessons (YouTube)</span>
          </h2>
          {youtubeResources.ta ? (
            <Badge tone="success">Verified YouTube video</Badge>
          ) : (
            <Badge tone="warning">Video resource not yet verified</Badge>
          )}
        </div>
        {youtubeResources.ta ? (
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--fg)]">
              {youtubeResources.ta.title}{' '}
              <span className="text-[var(--fg-muted)]">
                — {youtubeResources.ta.channel}
              </span>
            </p>
            <YouTubeEmbed
              urlOrId={youtubeResources.ta.videoId}
              title={youtubeResources.ta.title}
            />
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
            No verified Tamil YouTube video ID has been embedded for{' '}
            <strong>{courseTitle}</strong> yet. Use the button below to watch live Tamil tutorials on YouTube.
          </p>
        )}
        <a
          href={tamilSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses('outline', 'sm')}
        >
          <span>Search Tamil tutorials on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            <span>English Video Lessons (YouTube)</span>
          </h2>
          {youtubeResources.en ? (
            <Badge tone="success">Verified YouTube video</Badge>
          ) : (
            <Badge tone="warning">Video resource not yet verified</Badge>
          )}
        </div>
        {youtubeResources.en ? (
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--fg)]">
              {youtubeResources.en.title}{' '}
              <span className="text-[var(--fg-muted)]">
                — {youtubeResources.en.channel}
              </span>
            </p>
            <YouTubeEmbed
              urlOrId={youtubeResources.en.videoId}
              title={youtubeResources.en.title}
            />
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
            No verified English YouTube video ID has been embedded for{' '}
            <strong>{courseTitle}</strong> yet. Use the button below to watch live English tutorials on YouTube.
          </p>
        )}
        <a
          href={englishSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses('outline', 'sm')}
        >
          <span>Search English tutorials on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
