'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireRoleArea } from '@/server/services/auth';
import { changeUserRoleSchema } from '@/lib/validation/admin';

export type RoleActionState = {
  error?: string;
  success?: string;
};

export async function changeUserRoleAction(
  _prevState: RoleActionState,
  formData: FormData,
): Promise<RoleActionState> {
  const actor = await requireRoleArea('admin', '/admin');

  const parsed = changeUserRoleSchema.safeParse({
    targetUserId: formData.get('targetUserId'),
    newRole: formData.get('newRole'),
    reason: formData.get('reason'),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? 'Invalid role change request.',
    };
  }

  if (
    parsed.data.targetUserId === actor.userId &&
    parsed.data.newRole !== 'super_admin'
  ) {
    return {
      error: 'You cannot demote your own active super_admin account.',
    };
  }

  const adminClient = createAdminClient();
  if (!adminClient) {
    return {
      error:
        'SUPABASE_SERVICE_ROLE_KEY is not configured in the server environment. Role changes require the server-only service role key.',
    };
  }

  const supabase = await createClient();
  const { data: targetProfile, error: readError } = await supabase
    .from('profiles')
    .select('id, full_name, role, status')
    .eq('id', parsed.data.targetUserId)
    .maybeSingle();

  if (readError || !targetProfile) {
    return { error: 'Target user profile could not be found.' };
  }

  if (targetProfile.role === parsed.data.newRole) {
    return {
      error: `User already has the ${parsed.data.newRole} role.`,
    };
  }

  const oldRole = targetProfile.role;

  // Use server-only admin client so private.guard_profile_privileged_columns() allows the update.
  const { error: updateError } = await adminClient
    .from('profiles')
    .update({ role: parsed.data.newRole })
    .eq('id', parsed.data.targetUserId);

  if (updateError) {
    return { error: `Failed to update role: ${updateError.message}` };
  }

  const { error: auditError } = await adminClient.from('role_audit').insert({
    actor_id: actor.userId,
    target_user_id: parsed.data.targetUserId,
    old_role: oldRole,
    new_role: parsed.data.newRole,
    reason: parsed.data.reason,
  });

  await adminClient.from('audit_events').insert({
    actor_id: actor.userId,
    action: 'role_changed',
    resource_type: 'profile',
    resource_id: parsed.data.targetUserId,
    metadata: {
      old_role: oldRole,
      new_role: parsed.data.newRole,
      reason: parsed.data.reason,
    },
  });

  revalidatePath('/admin');
  revalidatePath('/instructor');

  if (auditError) {
    return {
      error: `Role updated to ${parsed.data.newRole}, but writing role_audit failed: ${auditError.message}`,
    };
  }

  return {
    success: `Updated ${targetProfile.full_name || targetProfile.id} from ${oldRole} to ${parsed.data.newRole}.`,
  };
}
