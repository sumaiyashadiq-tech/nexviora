import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthLayoutFrame } from '@/components/auth/auth-layout-frame';
import { SignupForm } from '@/components/auth/auth-forms';
import { getCurrentActor } from '@/server/services/auth';
import { getDefaultHomeForRole } from '@/lib/permissions/roles';

export default async function SignupPage() {
  const actor = await getCurrentActor();
  if (actor) {
    redirect(getDefaultHomeForRole(actor.role));
  }

  return (
    <AuthLayoutFrame
      title="Create your student account"
      subtitle="Start learning non-coding career skills and practical AI fundamentals."
      footer={
        <>
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-[var(--accent-career)] hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthLayoutFrame>
  );
}
