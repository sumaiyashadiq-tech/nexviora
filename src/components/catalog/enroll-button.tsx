'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import {
  enrollInCourseAction,
  type EnrollActionState,
} from '@/features/catalog/actions';
import { Button, buttonClasses } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Database } from '@/types/database';

type EnrollmentStatus = Database['public']['Enums']['enrollment_status'];

const initialState: EnrollActionState = {};

export function EnrollButton({
  courseId,
  slug,
  approvalRequired,
  isAuthenticated,
  userRole,
  currentStatus,
}: {
  courseId: string;
  slug: string;
  approvalRequired: boolean;
  isAuthenticated: boolean;
  userRole: Database['public']['Enums']['app_role'] | null;
  currentStatus: EnrollmentStatus | null;
}) {
  const [state, formAction, pending] = useActionState(
    enrollInCourseAction,
    initialState,
  );

  const effectiveStatus = state.status ?? currentStatus;

  if (!isAuthenticated) {
    return (
      <div className="space-y-2">
        <Link
          href={`/login?next=${encodeURIComponent(`/courses/${slug}`)}`}
          className={buttonClasses('primary', 'md', 'w-full')}
        >
          Sign in to enroll
        </Link>
        <p className="text-xs text-[var(--fg-muted)]">
          New here?{' '}
          <Link href="/signup" className="font-medium text-[var(--accent-career)] hover:underline">
            Create a free student account
          </Link>
        </p>
      </div>
    );
  }

  if (userRole && userRole !== 'student') {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--fg-muted)]">
        Signed in with staff access. Self-enrollment is limited to student accounts.
      </div>
    );
  }

  if (effectiveStatus === 'active' || effectiveStatus === 'completed') {
    return (
      <div className="space-y-3">
        <Badge tone="success">
          {effectiveStatus === 'completed' ? 'Course completed' : 'Enrolled — Active'}
        </Badge>
        <Link
          href={`/courses/${slug}/learn`}
          className={buttonClasses('primary', 'md', 'w-full')}
        >
          Open voice classroom
        </Link>
      </div>
    );
  }

  if (effectiveStatus === 'pending') {
    return (
      <div className="space-y-2">
        <Badge tone="warning">Enrollment request pending approval</Badge>
        <p className="text-xs text-[var(--fg-muted)]">
          An instructor or administrator will review your enrollment request.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="slug" value={slug} />
      {state.error && (
        <p role="alert" className="text-xs font-medium text-[var(--danger)]">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="text-xs font-medium text-[var(--success)]">
          {state.success}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending
          ? 'Submitting...'
          : approvalRequired
            ? 'Request enrollment'
            : 'Enroll in this course'}
      </Button>
    </form>
  );
}
