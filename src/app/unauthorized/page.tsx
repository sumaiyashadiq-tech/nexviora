import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { buttonClasses } from '@/components/ui/button';

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const params = await searchParams;
  const inactive = params.reason === 'account_inactive';

  return (
    <ShellWrapper>
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <ShieldAlert
          className="mx-auto h-10 w-10 text-[var(--danger)]"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">
          {inactive ? 'Account inactive' : 'Access restricted'}
        </h1>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">
          {inactive
            ? 'Your account is currently suspended or archived. Please contact a Nexviora administrator.'
            : 'You do not have permission to view this workspace. Role-restricted areas require verified server authorization.'}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className={buttonClasses('outline', 'md')}>
            Return home
          </Link>
          <Link href="/courses" className={buttonClasses('primary', 'md')}>
            Browse courses
          </Link>
        </div>
      </div>
    </ShellWrapper>
  );
}
