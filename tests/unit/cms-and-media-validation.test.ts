import { describe, expect, it } from 'vitest';
import {
  brandSettingsSchema,
  categorySchema,
  courseCreateSchema,
  extractSafeYoutubeId,
  sanitizeStorageFileName,
  sessionInputSchema,
  validateAudioFileMeta,
  validatePdfFileMetaAndHeader,
} from '@/lib/validation/cms';
import { isProtectedRoute } from '@/lib/supabase/proxy';
import { changeUserRoleSchema } from '@/lib/validation/admin';

describe('Phase 2 & 3 CMS and Media Validation', () => {
  it('extracts valid 11-char YouTube IDs only from https URLs', () => {
    expect(
      extractSafeYoutubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    ).toBe('dQw4w9WgXcQ');
    expect(extractSafeYoutubeId('https://youtu.be/dQw4w9WgXcQ')).toBe(
      'dQw4w9WgXcQ',
    );
    expect(
      extractSafeYoutubeId('http://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    ).toBeNull();
    expect(
      extractSafeYoutubeId('https://evil.example.com/watch?v=dQw4w9WgXcQ'),
    ).toBeNull();
    expect(extractSafeYoutubeId('javascript:alert(1)')).toBeNull();
  });

  it('sanitizes uploaded filenames to prevent path traversal', () => {
    expect(sanitizeStorageFileName('../../secret/Lesson 1 (Tanglish).pdf')).toBe(
      'lesson-1-tanglish-.pdf',
    );
  });

  it('validates audio MIME types, extensions, and 50 MB size limit', () => {
    expect(validateAudioFileMeta('lesson.mp3', 'audio/mpeg', 1024 * 1024)).toEqual({
      ok: true,
    });
    expect(
      validateAudioFileMeta('lesson.webm', 'audio/webm;codecs=opus', 500_000),
    ).toEqual({ ok: true });

    const badExt = validateAudioFileMeta('lesson.exe', 'audio/mpeg', 1024);
    expect(badExt.ok).toBe(false);

    const tooBig = validateAudioFileMeta(
      'huge.mp3',
      'audio/mpeg',
      60 * 1024 * 1024,
    );
    expect(tooBig.ok).toBe(false);
  });

  it('validates PDF MIME type, extension, size, and %PDF- signature', () => {
    const validHeader = new TextEncoder().encode('%PDF-1.7\n');
    expect(
      validatePdfFileMetaAndHeader(
        'guide.pdf',
        'application/pdf',
        1024,
        validHeader,
      ),
    ).toEqual({ ok: true });

    const spoofedHeader = new TextEncoder().encode('MZ\x90\x00');
    const spoofed = validatePdfFileMetaAndHeader(
      'fake.pdf',
      'application/pdf',
      1024,
      spoofedHeader,
    );
    expect(spoofed.ok).toBe(false);
  });

  it('validates CMS schemas cleanly', () => {
    expect(
      brandSettingsSchema.safeParse({
        appName: 'SkillSphere Academy',
        tagline: 'Voice-first career education',
        logoUrl: '',
      }).success,
    ).toBe(true);

    expect(
      brandSettingsSchema.safeParse({
        appName: 'SkillSphere Academy',
        tagline: 'Voice-first career education',
        logoUrl: 'http://insecure.example.com/logo.png',
      }).success,
    ).toBe(false);

    expect(
      categorySchema.safeParse({
        name: 'UX Research',
        slug: 'ux-research',
        track: 'career',
        sortOrder: 4,
      }).success,
    ).toBe(true);

    expect(
      courseCreateSchema.safeParse({
        title: 'AI Tools for HR',
        slug: 'ai-tools-for-hr',
        categoryId: '182f2695-52ce-4383-8c8e-77a0b6239bde',
        track: 'ai_career_workflows',
        description: 'Practical AI workflows for HR and recruitment teams.',
        difficulty: 'Beginner',
        passScore: 70,
      }).success,
    ).toBe(true);

    expect(
      sessionInputSchema.safeParse({
        courseId: '182f2695-52ce-4383-8c8e-77a0b6239bde',
        title: 'Session 1: Screening Workflows',
        youtubeUrl: 'https://youtu.be/dQw4w9WgXcQ',
      }).success,
    ).toBe(true);
  });

  it('protects /courses/[slug]/learn routes in proxy', () => {
    expect(isProtectedRoute('/courses/product-management/learn')).toBe(true);
    expect(isProtectedRoute('/courses/product-management')).toBe(false);
  });

  it('validates admin role change schema with mandatory audit reason', () => {
    expect(
      changeUserRoleSchema.safeParse({
        targetUserId: '182f2695-52ce-4383-8c8e-77a0b6239bde',
        newRole: 'instructor',
        reason: 'Approved PM cohort instructor',
      }).success,
    ).toBe(true);

    expect(
      changeUserRoleSchema.safeParse({
        targetUserId: '182f2695-52ce-4383-8c8e-77a0b6239bde',
        newRole: 'instructor',
        reason: 'hi',
      }).success,
    ).toBe(false);

    expect(
      changeUserRoleSchema.safeParse({
        targetUserId: '182f2695-52ce-4383-8c8e-77a0b6239bde',
        newRole: 'owner',
        reason: 'Invalid role value',
      }).success,
    ).toBe(false);
  });
});
