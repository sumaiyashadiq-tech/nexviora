import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { canAccessRouteArea, type AppRole } from '@/lib/permissions/roles';
import type { Database } from '@/types/database';

export type AuthenticatedActor = {
  userId: string;
  email: string | null;
  role: AppRole;
  status: string;
  fullName: string;
  avatarUrl: string | null;
  bio: string | null;
};

export async function getCurrentActor(): Promise<AuthenticatedActor | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, role, status, full_name, avatar_url, bio')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email ?? null,
    role: profile.role,
    status: profile.status,
    fullName: profile.full_name || user.email || 'Learner',
    avatarUrl: profile.avatar_url,
    bio: profile.bio,
  };
}

export async function requireAuthenticatedActor(
  nextPath = '/dashboard',
): Promise<AuthenticatedActor> {
  const actor = await getCurrentActor();
  if (!actor) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (actor.status !== 'active') {
    redirect('/unauthorized?reason=account_inactive');
  }
  return actor;
}

export async function requireRoleArea(
  area: 'student' | 'instructor' | 'admin',
  nextPath: string,
): Promise<AuthenticatedActor> {
  const actor = await requireAuthenticatedActor(nextPath);
  if (!canAccessRouteArea(actor.role, area)) {
    redirect('/unauthorized');
  }
  return actor;
}

export type ProfileRow = Database['public']['Tables']['profiles']['Row'];
