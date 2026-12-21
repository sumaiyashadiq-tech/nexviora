'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { buttonClasses } from '@/components/ui/button';

function GoogleG() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.6H1.28a12 12 0 0 0 0 10.8l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.11c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  );
}

export function LandingAuthBar() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function continueWithGoogle() {
    setError(null);
    setBusy(true);
    try {
      const providerRes = await fetch('/api/auth/providers', { cache: 'no-store' });
      if (providerRes.ok) {
        const status = (await providerRes.json()) as {
          google?: boolean;
          checkedLive?: boolean;
        };
        if (status.checkedLive && !status.google) {
          setError(
            'Google Sign-In is not enabled yet on your Supabase project. Enable it in Supabase Dashboard → Authentication → Providers → Google. Email Sign up and Log in work right now.',
          );
          return;
        }
      }

      const supabase = createClient();
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      if (oauthErr) {
        setError(
          `Google sign-in requires Google OAuth enabled in Supabase Dashboard (${oauthErr.message}).`,
        );
      }
    } catch {
      setError('Could not connect to authentication service.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 pt-1">
      <div className="flex flex-wrap items-center gap-2.5">
        <Link href="/signup" className={buttonClasses('primary', 'md')}>
          Sign up
        </Link>
        <Link href="/login" className={buttonClasses('outline', 'md')}>
          Log in
        </Link>
        <button
          type="button"
          disabled={busy}
          onClick={() => void continueWithGoogle()}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-60"
        >
          <GoogleG />
          <span>{busy ? 'Redirecting…' : 'Continue with Google'}</span>
        </button>
      </div>
      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
