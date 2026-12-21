import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthLayoutFrame } from '@/components/auth/auth-layout-frame';
import { LoginForm } from '@/components/auth/auth-forms';
import { getCurrentActor } from '@/server/services/auth';
import { getDefaultHomeForRole } from '@/lib/permissions/roles';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const actor = await getCurrentActor();
  if (actor) {
    redirect(getDefaultHomeForRole(actor.role));
  }

  const params = await searchParams;

  return (
    <AuthLayoutFrame
      title="Welcome Back!"
      subtitle="Sign in to continue to your account"
      footer={
        <>
          New to Nexviora?{' '}
          <Link
            href="/signup"
            className="font-semibold text-blue-600 hover:underline"
          >
            Create New Account
          </Link>
        </>
      }
    >
      <LoginForm
        nextPath={params.next}
        callbackError={
          params.error === 'auth_callback_failed' ||
          params.error === 'auth_confirm_failed'
        }
      />
    </AuthLayoutFrame>
  );
}
