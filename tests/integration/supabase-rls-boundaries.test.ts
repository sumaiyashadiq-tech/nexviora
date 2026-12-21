import { describe, expect, it } from 'vitest';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const hasSupabaseEnv = Boolean(supabaseUrl && supabaseKey);

describe.skipIf(!hasSupabaseEnv)('Supabase RLS boundaries (anonymous client)', () => {
  const client = hasSupabaseEnv
    ? createClient<Database>(supabaseUrl!, supabaseKey!, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

  it('allows reading published courses and distinct track categories', async () => {
    const { data: courses, error: coursesError } = await client!
      .from('courses')
      .select('id, slug, track, published')
      .eq('published', true);

    expect(coursesError).toBeNull();
    expect(courses && courses.length).toBeGreaterThan(0);

    const tracks = new Set(courses?.map((c) => c.track));
    expect(tracks.has('career')).toBe(true);
    expect(tracks.has('ai_fundamentals')).toBe(true);
  });

  it('allows reading public brand platform_settings', async () => {
    const { data, error } = await client!
      .from('platform_settings')
      .select('key, is_public, value')
      .eq('key', 'brand')
      .maybeSingle();

    expect(error).toBeNull();
    expect(data?.is_public).toBe(true);
  });

  it('denies anonymous reads of profiles, enrollments, quiz answer keys, role_audit, audio_lectures, study_materials, and audio_progress', async () => {
    const [
      profilesRes,
      enrollmentsRes,
      questionsRes,
      auditRes,
      audioRes,
      materialsRes,
      audioProgressRes,
    ] = await Promise.all([
      client!.from('profiles').select('id, role'),
      client!.from('enrollments').select('id, user_id'),
      client!.from('quiz_questions').select('id, correct_answer'),
      client!.from('role_audit').select('id'),
      client!.from('audio_lectures').select('id, storage_path'),
      client!.from('study_materials').select('id, storage_path'),
      client!.from('audio_progress').select('id, position_seconds'),
    ]);

    expect(profilesRes.data ?? []).toHaveLength(0);
    expect(enrollmentsRes.data ?? []).toHaveLength(0);
    expect(questionsRes.data ?? []).toHaveLength(0);
    expect(auditRes.data ?? []).toHaveLength(0);
    expect(audioRes.data ?? []).toHaveLength(0);
    expect(materialsRes.data ?? []).toHaveLength(0);
    expect(audioProgressRes.data ?? []).toHaveLength(0);
  });

  it('rejects anonymous inserts into enrollments', async () => {
    const { error } = await client!.from('enrollments').insert({
      course_id: '5b76335c-e91e-47d1-b0f3-250d4c012952',
      user_id: '00000000-0000-0000-0000-000000000000',
      status: 'active',
    });

    expect(error).not.toBeNull();
  });
});
