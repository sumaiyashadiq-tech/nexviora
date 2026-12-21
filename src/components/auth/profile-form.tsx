'use client';

import { useActionState } from 'react';
import {
  updateProfileAction,
  type AuthActionState,
} from '@/features/auth/actions';
import { Button } from '@/components/ui/button';

const initialState: AuthActionState = {};

export function ProfileForm({
  defaultFullName,
  defaultBio,
}: {
  defaultFullName: string;
  defaultBio: string | null;
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
        >
          {state.error}
        </div>
      )}
      {state.success && (
        <div
          role="status"
          className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          {state.success}
        </div>
      )}

      <div>
        <label htmlFor="profile-name" className="block text-sm font-medium">
          Full name
        </label>
        <input
          id="profile-name"
          name="fullName"
          type="text"
          required
          defaultValue={defaultFullName}
          className="mt-1.5 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="profile-bio" className="block text-sm font-medium">
          Short bio (optional)
        </label>
        <textarea
          id="profile-bio"
          name="bio"
          rows={3}
          maxLength={400}
          defaultValue={defaultBio ?? ''}
          placeholder="Tell instructors about your career goals..."
          className="mt-1.5 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none"
        />
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? 'Saving...' : 'Save profile'}
      </Button>
    </form>
  );
}
