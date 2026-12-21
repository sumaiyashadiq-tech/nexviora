import type { Database } from '@/types/database';

export type AppRole = Database['public']['Enums']['app_role'];

export const ROLE_LABELS: Record<AppRole, string> = {
  student: 'Student',
  instructor: 'Instructor',
  super_admin: 'Super Admin',
};

export function hasRequiredRole(
  userRole: AppRole | null | undefined,
  allowedRoles: readonly AppRole[],
): boolean {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
}

export function canAccessRouteArea(
  userRole: AppRole | null | undefined,
  area: 'student' | 'instructor' | 'admin',
): boolean {
  if (!userRole) return false;
  switch (area) {
    case 'student':
      return userRole === 'student' || userRole === 'instructor' || userRole === 'super_admin';
    case 'instructor':
      return userRole === 'instructor' || userRole === 'super_admin';
    case 'admin':
      return userRole === 'super_admin';
  }
}

export function getDefaultHomeForRole(role: AppRole): string {
  switch (role) {
    case 'super_admin':
      return '/admin';
    case 'instructor':
      return '/instructor';
    case 'student':
    default:
      return '/dashboard';
  }
}
