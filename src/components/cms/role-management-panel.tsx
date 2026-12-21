'use client';

import { useActionState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  changeUserRoleAction,
  type RoleActionState,
} from '@/features/admin/actions';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ROLE_LABELS, type AppRole } from '@/lib/permissions/roles';

const initialState: RoleActionState = {};
const inputClass =
  'mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none';

export function RoleManagementPanel({
  currentUserId,
  serviceKeyConfigured,
  profiles,
  roleAudit,
}: {
  currentUserId: string;
  serviceKeyConfigured: boolean;
  profiles: {
    id: string;
    full_name: string;
    role: AppRole;
    status: string;
  }[];
  roleAudit: {
    id: string;
    actor_id: string;
    target_user_id: string;
    old_role: AppRole;
    new_role: AppRole;
    reason: string;
    created_at: string;
  }[];
}) {
  const [state, formAction, pending] = useActionState(
    changeUserRoleAction,
    initialState,
  );

  const profileNameMap = new Map(
    profiles.map((p) => [p.id, p.full_name || p.id.slice(0, 8)]),
  );

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="h-5 w-5 text-[var(--accent-ai)]"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold">User Role Governance</h2>
        </div>
        <p className="mt-1 text-xs text-[var(--fg-muted)]">
          Promote or reassign roles with a mandatory audit reason. Every change is recorded in <code className="font-mono">role_audit</code>.
        </p>

        {!serviceKeyConfigured && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
          >
            Setup required: <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> is not set in server environment variables. Add it to <code className="font-mono">.env.local</code> (server-only, never <code className="font-mono">NEXT_PUBLIC_</code>) to enable role changes from this panel.
          </div>
        )}

        <form action={formAction} className="mt-4 space-y-3">
          {state.error && (
            <p
              role="alert"
              className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-[var(--danger)]"
            >
              {state.error}
            </p>
          )}
          {state.success && (
            <p
              role="status"
              className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-medium text-[var(--success)]"
            >
              {state.success}
            </p>
          )}

          <div>
            <label htmlFor="role-target" className="block text-xs font-medium">
              User profile
            </label>
            <select
              id="role-target"
              name="targetUserId"
              required
              className={inputClass}
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name || p.id} — {ROLE_LABELS[p.role]}
                  {p.id === currentUserId ? ' (You)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="role-new" className="block text-xs font-medium">
              New role
            </label>
            <select
              id="role-new"
              name="newRole"
              defaultValue="instructor"
              className={inputClass}
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>

          <div>
            <label htmlFor="role-reason" className="block text-xs font-medium">
              Audit reason
            </label>
            <input
              id="role-reason"
              name="reason"
              required
              minLength={5}
              placeholder="e.g., Assigned as Product Management cohort instructor"
              className={inputClass}
            />
          </div>

          <Button type="submit" disabled={pending || !serviceKeyConfigured}>
            {pending ? 'Updating role...' : 'Update user role'}
          </Button>
        </form>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-lg font-semibold">
          Recent Role Audit Log ({roleAudit.length})
        </h2>
        {roleAudit.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-[var(--border)] p-4 text-xs text-[var(--fg-muted)]">
            No role changes recorded yet.
          </p>
        ) : (
          <ul className="mt-4 max-h-80 space-y-2.5 overflow-y-auto pr-1">
            {roleAudit.map((entry) => (
              <li
                key={entry.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">
                    {profileNameMap.get(entry.target_user_id) ??
                      entry.target_user_id.slice(0, 8)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Badge tone="neutral">{entry.old_role}</Badge>
                    <span aria-hidden="true">→</span>
                    <Badge tone={entry.new_role === 'super_admin' ? 'ai' : 'career'}>
                      {entry.new_role}
                    </Badge>
                  </div>
                </div>
                <p className="text-[var(--fg-muted)]">{entry.reason}</p>
                <p className="text-[11px] text-[var(--fg-muted)]">
                  By {profileNameMap.get(entry.actor_id) ?? entry.actor_id.slice(0, 8)} ·{' '}
                  {new Date(entry.created_at).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
