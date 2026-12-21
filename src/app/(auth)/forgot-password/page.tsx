import Link from 'next/link';
import { AuthLayoutFrame } from '@/components/auth/auth-layout-frame';
import { ForgotPasswordForm } from '@/components/auth/auth-forms';

export default function ForgotPasswordPage() {
  return (
    <AuthLayoutFrame
      title="Reset your password"
      subtitle="Enter your account email and we will send you a password reset link."
      footer={
        <Link
          href="/login"
          className="font-semibold text-[var(--accent-career)] hover:underline"
        >
          Back to sign in
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthLayoutFrame>
  );
}
