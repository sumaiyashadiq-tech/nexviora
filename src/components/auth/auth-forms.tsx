'use client';

import { useActionState, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import {
  forgotPasswordAction,
  loginAction,
  resendVerificationAction,
  resetPasswordAction,
  signupAction,
  type AuthActionState,
} from '@/features/auth/actions';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';

const initialState: AuthActionState = {};

const inputClassName =
  'mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20';

function GoogleIcon() {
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

function StatusBanner({ state }: { state: AuthActionState }) {
  if (state.error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
      >
        {state.error}
      </div>
    );
  }
  if (state.success) {
    return (
      <div
        role="status"
        className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800"
      >
        {state.success}
      </div>
    );
  }
  return null;
}

function SocialAndPhoneAuth({ nextPath }: { nextPath?: string }) {
  const [oauthBusy, setOauthBusy] = useState(false);
  const [oauthError, setOauthError] = useState<string | null>(null);

  async function startGoogleOAuth() {
    setOauthError(null);
    setOauthBusy(true);
    try {
      const providerRes = await fetch('/api/auth/providers', { cache: 'no-store' });
      if (providerRes.ok) {
        const status = (await providerRes.json()) as {
          google?: boolean;
          checkedLive?: boolean;
        };
        if (status.checkedLive && !status.google) {
          setOauthError(
            'Google Sign-In is not enabled yet on your Supabase project. Enable it in Supabase Dashboard → Authentication → Providers → Google. Email sign-in & sign-up work right now.',
          );
          return;
        }
      }

      const supabase = createClient();
      const target = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath || '/dashboard')}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: target,
        },
      });
      if (error) {
        setOauthError(
          `Google sign-in failed: ${error.message}. Ensure Google is enabled in Supabase Authentication → Providers.`,
        );
      }
    } catch {
      setOauthError('Unable to start Google sign-in. Please check your connection and try again.');
    } finally {
      setOauthBusy(false);
    }
  }

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={() => void startGoogleOAuth()}
        disabled={oauthBusy}
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60"
      >
        <GoogleIcon />
        <span>{oauthBusy ? 'Redirecting to Google…' : 'Continue with Google'}</span>
      </button>

      {oauthError && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          {oauthError}
        </p>
      )}

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-3 font-medium text-slate-500">OR</span>
        </div>
      </div>
    </div>
  );
}

function ResendVerificationBox() {
  const [cooldown, setCooldown] = useState(0);
  const [state, formAction, pending] = useActionState(
    async (prev: AuthActionState, fd: FormData) => {
      const next = await resendVerificationAction(prev, fd);
      if (next.success) setCooldown(60);
      return next;
    },
    initialState,
  );

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [cooldown]);

  return (
    <details className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
      <summary className="cursor-pointer font-medium text-blue-700 hover:underline">
        Didn&apos;t receive a verification email? Resend it
      </summary>
      <form action={formAction} className="mt-3 space-y-2.5">
        <StatusBanner state={state} />
        <label htmlFor="resend-email" className="block font-medium text-slate-700">
          Registered email address
        </label>
        <input
          id="resend-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className={inputClassName}
        />
        <button
          type="submit"
          disabled={pending || cooldown > 0}
          className="h-9 w-full rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50"
        >
          {pending
            ? 'Requesting…'
            : cooldown > 0
              ? `Resend available in ${cooldown}s`
              : 'Resend verification email'}
        </button>
      </form>
    </details>
  );
}

export function LoginForm({
  nextPath,
  callbackError,
}: {
  nextPath?: string;
  callbackError?: boolean;
}) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4">
      <SocialAndPhoneAuth nextPath={nextPath} />

      <form action={formAction} className="space-y-4">
        {nextPath && <input type="hidden" name="next" value={nextPath} />}
        {callbackError && !state.error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
          >
            Authentication link could not be verified. Please sign in or request a new link.
          </div>
        )}
        <StatusBanner state={state} />

        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-slate-800">
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClassName}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-800">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              className={`${inputClassName} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          {pending ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <ResendVerificationBox />
    </div>
  );
}

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signupAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4">
      <SocialAndPhoneAuth nextPath="/dashboard" />

      <form action={formAction} className="space-y-4">
        <StatusBanner state={state} />

        <div>
          <label htmlFor="signup-name" className="block text-sm font-medium text-slate-800">
            Full name
          </label>
          <input
            id="signup-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-slate-800">
            Email address
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium text-slate-800">
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className={`${inputClassName} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="signup-confirm" className="block text-sm font-medium text-slate-800">
            Confirm password
          </label>
          <input
            id="signup-confirm"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Repeat your password"
            className={inputClassName}
          />
        </div>

        <p className="text-xs text-slate-500">
          Public registration creates a Student learning account. Instructor and admin access is provisioned by an administrator.
        </p>

        <button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          {pending ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <ResendVerificationBox />
    </div>
  );
}

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    forgotPasswordAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <StatusBanner state={state} />
      <div>
        <label htmlFor="forgot-email" className="block text-sm font-medium text-slate-800">
          Account email
        </label>
        <input
          id="forgot-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClassName}
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full bg-blue-600 text-white hover:bg-blue-700">
        {pending ? 'Sending reset link...' : 'Send password reset link'}
      </Button>
    </form>
  );
}

export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(
    resetPasswordAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <StatusBanner state={state} />
      <div>
        <label htmlFor="reset-password" className="block text-sm font-medium text-slate-800">
          New password
        </label>
        <input
          id="reset-password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          className={inputClassName}
        />
      </div>
      <div>
        <label htmlFor="reset-confirm" className="block text-sm font-medium text-slate-800">
          Confirm new password
        </label>
        <input
          id="reset-confirm"
          name="confirmPassword"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Repeat your new password"
          className={inputClassName}
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full bg-blue-600 text-white hover:bg-blue-700">
        {pending ? 'Updating password...' : 'Update password'}
      </Button>
    </form>
  );
}
