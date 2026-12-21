import { describe, expect, it } from 'vitest';
import {
  canAccessRouteArea,
  getDefaultHomeForRole,
  hasRequiredRole,
} from '@/lib/permissions/roles';
import {
  parseEmailOtpType,
  sanitizeRedirectPath,
  signupSchema,
  updateProfileSchema,
} from '@/lib/validation/auth';
import { isProtectedRoute } from '@/lib/supabase/proxy';
import { isAiTrack, TRACK_METADATA } from '@/lib/utils';

describe('Role and route boundary permissions', () => {
  it('enforces strict role boundaries across student, instructor, and admin areas', () => {
    expect(canAccessRouteArea('student', 'student')).toBe(true);
    expect(canAccessRouteArea('student', 'instructor')).toBe(false);
    expect(canAccessRouteArea('student', 'admin')).toBe(false);

    expect(canAccessRouteArea('instructor', 'student')).toBe(true);
    expect(canAccessRouteArea('instructor', 'instructor')).toBe(true);
    expect(canAccessRouteArea('instructor', 'admin')).toBe(false);

    expect(canAccessRouteArea('super_admin', 'admin')).toBe(true);
    expect(canAccessRouteArea(null, 'student')).toBe(false);
  });

  it('rejects missing or disallowed roles via hasRequiredRole', () => {
    expect(hasRequiredRole(undefined, ['super_admin'])).toBe(false);
    expect(hasRequiredRole('student', ['instructor', 'super_admin'])).toBe(false);
    expect(hasRequiredRole('instructor', ['instructor', 'super_admin'])).toBe(true);
  });

  it('routes roles to their expected default home', () => {
    expect(getDefaultHomeForRole('student')).toBe('/dashboard');
    expect(getDefaultHomeForRole('instructor')).toBe('/instructor');
    expect(getDefaultHomeForRole('super_admin')).toBe('/admin');
  });

  it('identifies protected route prefixes accurately', () => {
    expect(isProtectedRoute('/dashboard')).toBe(true);
    expect(isProtectedRoute('/instructor/courses')).toBe(true);
    expect(isProtectedRoute('/admin')).toBe(true);
    expect(isProtectedRoute('/my-learning')).toBe(true);
    expect(isProtectedRoute('/profile')).toBe(true);
    expect(isProtectedRoute('/courses')).toBe(false);
    expect(isProtectedRoute('/login')).toBe(false);
  });
});

describe('Auth validation & open redirect safety', () => {
  it('does not include or trust a role field in public signup schema', () => {
    const parsed = signupSchema.safeParse({
      fullName: 'Asha Devi',
      email: 'asha@example.com',
      password: 'Password123!',
      confirmPassword: 'Password123!',
      role: 'super_admin',
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect('role' in parsed.data).toBe(false);
    }
  });

  it('rejects mismatched passwords in signup', () => {
    const parsed = signupSchema.safeParse({
      fullName: 'Asha Devi',
      email: 'asha@example.com',
      password: 'Password123!',
      confirmPassword: 'DifferentPassword123!',
    });
    expect(parsed.success).toBe(false);
  });

  it('prevents open redirects in next query param', () => {
    expect(sanitizeRedirectPath('https://evil.example')).toBe('/dashboard');
    expect(sanitizeRedirectPath('//evil.example')).toBe('/dashboard');
    expect(sanitizeRedirectPath('/courses/product-management')).toBe(
      '/courses/product-management',
    );
  });

  it('validates allowed Supabase EmailOtpType values for /auth/confirm', () => {
    expect(parseEmailOtpType('recovery')).toBe('recovery');
    expect(parseEmailOtpType('email')).toBe('email');
    expect(parseEmailOtpType('signup')).toBe('signup');
    expect(parseEmailOtpType('invalid_type')).toBeNull();
    expect(parseEmailOtpType(null)).toBeNull();
  });

  it('strips unexpected fields from profile update payload', () => {
    const parsed = updateProfileSchema.safeParse({
      fullName: 'Karthik Raj',
      bio: 'Transitioning into Business Analysis',
      role: 'super_admin',
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect('role' in parsed.data).toBe(false);
    }
  });
});

describe('Track taxonomy separation', () => {
  it('keeps Career Academy separate from AI Learning Academy sub-tracks', () => {
    expect(isAiTrack('career')).toBe(false);
    expect(isAiTrack('ai_fundamentals')).toBe(true);
    expect(isAiTrack('ai_tools')).toBe(true);
    expect(isAiTrack('ai_career_workflows')).toBe(true);
    expect(TRACK_METADATA.career.academy).toBe('Career Academy');
    expect(TRACK_METADATA.ai_fundamentals.academy).toBe('AI Learning Academy');
    expect(TRACK_METADATA.ai_tools.academy).toBe('AI Learning Academy');
    expect(TRACK_METADATA.ai_career_workflows.academy).toBe('AI Learning Academy');
  });
});
