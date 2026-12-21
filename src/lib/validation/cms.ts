import { z } from 'zod';

export const LEARNING_TRACKS = [
  'career',
  'ai_fundamentals',
  'ai_tools',
  'ai_career_workflows',
] as const;

export const LANGUAGE_STYLES = ['tanglish', 'english', 'bilingual'] as const;

export const ALLOWED_AUDIO_MIME_TYPES = [
  'audio/mpeg',
  'audio/mp4',
  'audio/wav',
  'audio/webm',
  'audio/ogg',
  'audio/x-m4a',
] as const;

export const ALLOWED_AUDIO_EXTENSIONS = [
  '.mp3',
  '.m4a',
  '.wav',
  '.webm',
  '.ogg',
] as const;

export const MAX_AUDIO_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_PDF_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export function extractSafeYoutubeId(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || rawUrl.trim() === '') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let candidate: string | null = null;
    if (host === 'youtu.be') {
      candidate = parsed.pathname.slice(1).split('/')[0] ?? null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/embed/')) {
        candidate = parsed.pathname.split('/')[2] ?? null;
      } else if (parsed.pathname.startsWith('/shorts/')) {
        candidate = parsed.pathname.split('/')[2] ?? null;
      }
    }
    if (candidate && /^[a-zA-Z0-9_-]{11}$/.test(candidate)) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeStorageFileName(fileName: string): string {
  const base = fileName
    .split(/[/\\]/)
    .pop()
    ?.toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base && base.length > 0 ? base.slice(0, 100) : 'resource';
}

export function validateAudioFileMeta(
  fileName: string,
  mimeType: string,
  size: number,
): { ok: true } | { ok: false; error: string } {
  if (size <= 0 || size > MAX_AUDIO_SIZE_BYTES) {
    return {
      ok: false,
      error: 'Audio file must be greater than 0 bytes and under 50 MB.',
    };
  }
  const lower = fileName.toLowerCase();
  const hasExt = ALLOWED_AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext));
  const normalizedMime = mimeType.split(';')[0]?.trim().toLowerCase() ?? '';
  const hasMime = (ALLOWED_AUDIO_MIME_TYPES as readonly string[]).includes(
    normalizedMime,
  );
  if (!hasExt || !hasMime) {
    return {
      ok: false,
      error:
        'Unsupported audio format. Allowed formats: MP3, M4A, WAV, WebM, OGG.',
    };
  }
  return { ok: true };
}

export function validatePdfFileMetaAndHeader(
  fileName: string,
  mimeType: string,
  size: number,
  headerBytes?: Uint8Array,
): { ok: true } | { ok: false; error: string } {
  if (size <= 0 || size > MAX_PDF_SIZE_BYTES) {
    return {
      ok: false,
      error: 'PDF file must be greater than 0 bytes and under 25 MB.',
    };
  }
  if (!fileName.toLowerCase().endsWith('.pdf')) {
    return { ok: false, error: 'Study material must have a .pdf extension.' };
  }
  const normalizedMime = mimeType.split(';')[0]?.trim().toLowerCase() ?? '';
  if (normalizedMime !== 'application/pdf') {
    return { ok: false, error: 'Study material MIME type must be application/pdf.' };
  }
  if (headerBytes) {
    const signature = String.fromCharCode(...headerBytes.slice(0, 5));
    if (signature !== '%PDF-') {
      return {
        ok: false,
        error: 'Uploaded file does not match a valid PDF signature.',
      };
    }
  }
  return { ok: true };
}

export const brandSettingsSchema = z.object({
  appName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(160),
  logoUrl: z
    .string()
    .trim()
    .url('Logo URL must be a valid URL.')
    .refine((v) => v.startsWith('https://'), 'Logo URL must use HTTPS.')
    .optional()
    .or(z.literal('')),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only.'),
  description: z.string().trim().max(300).optional().or(z.literal('')),
  track: z.enum(LEARNING_TRACKS),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const courseCreateSchema = z.object({
  title: z.string().trim().min(3).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only.'),
  categoryId: z.string().uuid('Please choose a valid category.'),
  track: z.enum(LEARNING_TRACKS),
  description: z.string().trim().min(10).max(1200),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  duration: z.string().trim().max(40).optional().or(z.literal('')),
  passScore: z.coerce.number().int().min(40).max(100).default(70),
  approvalRequired: z.boolean().default(false),
  published: z.boolean().default(false),
});

export const courseUpdateMetaSchema = z.object({
  courseId: z.string().uuid(),
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(1200),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  duration: z.string().trim().max(40).optional().or(z.literal('')),
  approvalRequired: z.boolean().default(false),
});

export const sessionInputSchema = z.object({
  courseId: z.string().uuid(),
  title: z.string().trim().min(3).max(140),
  description: z.string().trim().max(1500).optional().or(z.literal('')),
  objectivesText: z.string().trim().max(1500).optional().or(z.literal('')),
  youtubeUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => !val || extractSafeYoutubeId(val) !== null,
      'Optional video URL must be a valid https://youtube.com or https://youtu.be link.',
    ),
});
