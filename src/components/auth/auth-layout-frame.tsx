import { getBrandSettings } from '@/server/services/settings';
import { ThemeToggle } from '@/components/theme-toggle';
import { BrandLockup } from '@/components/brand-lockup';

export async function AuthLayoutFrame({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const brand = await getBrandSettings();
  const displayName =
    brand.appName === 'SkillSphere Academy' ? 'Nexviora' : brand.appName;

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[var(--bg)] px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <BrandLockup appName={displayName} compact />
        <ThemeToggle />
      </div>

      {/* Clean rounded auth card */}
      <main className="mx-auto my-8 w-full max-w-md rounded-2xl border border-[var(--border)] bg-white p-6 text-slate-900 shadow-sm sm:p-8 dark:bg-white dark:text-slate-900">
        <div className="mb-6 space-y-1.5 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>
        {children}
        {footer && (
          <div className="mt-6 border-t border-slate-200 pt-4 text-center text-sm text-slate-600">
            {footer}
          </div>
        )}
      </main>

      <footer className="text-center text-xs text-[var(--fg-muted)]">
        {displayName} — Private Learning Platform
      </footer>
    </div>
  );
}
