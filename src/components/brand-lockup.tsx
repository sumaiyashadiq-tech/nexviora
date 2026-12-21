import Link from 'next/link';

export function BrandLockup({
  appName = 'Nexviora',
  subtitle,
  compact = false,
  href = '/',
}: {
  appName?: string;
  subtitle?: string;
  compact?: boolean;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-lg text-[var(--fg)] focus-visible:outline-2"
    >
      {/* Cropped strictly to the penguin mascot so no misspelled wordmark appears */}
      <span
        className={`relative inline-block shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-white ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        }`}
      >
        <img
          src="/images/nexviora-penguin.webp"
          alt="Nexviora penguin learning companion mascot"
          className="h-[145%] w-full object-cover object-top"
        />
      </span>
      <div className="min-w-0 leading-tight">
        <span className="block truncate text-base font-bold tracking-tight">
          {appName}
        </span>
        {subtitle && (
          <span className="block truncate text-[11px] text-[var(--fg-muted)]">
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
