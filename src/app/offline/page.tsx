import Link from 'next/link';
import { WifiOff } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { buttonClasses } from '@/components/ui/button';

export default function OfflinePage() {
  return (
    <ShellWrapper>
      <div className="mx-auto max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-4">
        <WifiOff className="mx-auto h-10 w-10 text-[var(--fg-muted)]" aria-hidden="true" />
        <h1 className="text-2xl font-bold tracking-tight">You are offline</h1>
        <p className="text-sm text-[var(--fg-muted)]">
          Nexviora does not cache private user data, quiz answer keys, or private audio/PDF files offline. Reconnect to continue quizzes, battles, or authenticated lessons.
        </p>
        <Link href="/" className={buttonClasses('primary', 'md')}>
          Retry home page
        </Link>
      </div>
    </ShellWrapper>
  );
}
