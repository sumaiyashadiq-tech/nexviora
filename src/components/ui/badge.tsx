import { cn } from '@/lib/utils';

type BadgeTone = 'neutral' | 'career' | 'ai' | 'success' | 'warning';

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--surface-muted)] text-[var(--fg-muted)] border-[var(--border)]',
  career:
    'bg-[var(--accent-career)] text-[var(--accent-career-fg)] border-transparent',
  ai: 'bg-[var(--accent-ai)] text-[var(--accent-ai-fg)] border-transparent',
  success:
    'bg-[var(--accent-career-soft)] text-[var(--fg)] border-[var(--accent-career)]/40',
  warning:
    'bg-[var(--surface-muted)] text-[var(--fg)] border-[var(--accent-career)]/60',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
