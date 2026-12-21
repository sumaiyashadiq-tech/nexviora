import { describe, expect, it } from 'vitest';
import { extractSafeYoutubeId } from '@/lib/validation/cms';
import { AG_CATALOG_COURSES, AG_CATALOG_DOMAINS } from '@/data/ag-course-catalog';

describe('Nexviora YouTube embed validation & preservation', () => {
  it('supports watch, youtu.be, embed, and shorts HTTPS URLs and rejects unsafe URLs', () => {
    expect(extractSafeYoutubeId('https://www.youtube.com/watch?v=abcDEF12345')).toBe(
      'abcDEF12345',
    );
    expect(extractSafeYoutubeId('https://youtu.be/abcDEF12345')).toBe('abcDEF12345');
    expect(extractSafeYoutubeId('https://www.youtube.com/embed/abcDEF12345')).toBe(
      'abcDEF12345',
    );
    expect(extractSafeYoutubeId('https://www.youtube.com/shorts/abcDEF12345')).toBe(
      'abcDEF12345',
    );
    expect(extractSafeYoutubeId('http://youtu.be/abcDEF12345')).toBeNull();
    expect(extractSafeYoutubeId('https://notyoutube.example/watch?v=abcDEF12345')).toBeNull();
  });

  it('preserves all 12 domains and 115 catalogue courses intact', () => {
    expect(AG_CATALOG_DOMAINS).toHaveLength(12);
    expect(AG_CATALOG_COURSES).toHaveLength(115);
  });
});
