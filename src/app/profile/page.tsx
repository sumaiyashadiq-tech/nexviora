import { ShellWrapper } from '@/components/shell-wrapper';
import { ProfileForm } from '@/components/auth/profile-form';
import { Badge } from '@/components/ui/badge';
import { requireAuthenticatedActor } from '@/server/services/auth';
import { ROLE_LABELS } from '@/lib/permissions/roles';

export default async function ProfilePage() {
  const actor = await requireAuthenticatedActor('/profile');

  return (
    <ShellWrapper>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-sm text-[var(--fg-muted)]">
            Manage your display name and learner bio. Role assignments are managed by administrators.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                Account email
              </p>
              <p className="mt-0.5 text-sm font-medium">{actor.email ?? 'Signed in'}</p>
            </div>
            <Badge tone="career">{ROLE_LABELS[actor.role]}</Badge>
          </div>

          <ProfileForm
            defaultFullName={actor.fullName}
            defaultBio={actor.bio}
          />
        </div>
      </div>
    </ShellWrapper>
  );
}
