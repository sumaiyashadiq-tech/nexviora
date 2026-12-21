import Link from 'next/link';
import { AuthLayoutFrame } from '@/components/auth/auth-layout-frame';
import { ResetPasswordForm } from '@/components/auth/auth-forms';

export default function ResetPasswordPage() {
  return (
    <AuthLayoutFrame
      title="Choose a new password"
      subtitle="Set a strong password for your SkillSphere Academy account."
      footer={
        <Link
          href="/login"
          className="font-semibold text-[var(--accent-career)] hover:underline"
        >
          Return to sign in
        </Link>
      }
    >
      <ResetPasswordForm />
    </AuthLayoutFrame>
  );
}
