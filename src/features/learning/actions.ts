'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireAuthenticatedActor } from '@/server/services/auth';

const toggleSchema = z.object({
  sessionId: z.string().uuid(),
  courseId: z.string().uuid(),
  slug: z.string().min(1),
  completed: z.boolean(),
});

export async function toggleSessionCompleteAction(formData: FormData): Promise<void> {
  const parsed = toggleSchema.safeParse({
    sessionId: formData.get('sessionId'),
    courseId: formData.get('courseId'),
    slug: formData.get('slug'),
    completed: formData.get('completed') === 'true',
  });

  if (!parsed.success) return;

  const actor = await requireAuthenticatedActor(`/courses/${parsed.data.slug}/learn`);
  const supabase = await createClient();

  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id')
    .eq('course_id', parsed.data.courseId)
    .eq('user_id', actor.userId)
    .in('status', ['active', 'completed'])
    .maybeSingle();

  if (!enrollment) return;

  const now = new Date().toISOString();
  const { data: existing } = await supabase
    .from('session_progress')
    .select('id')
    .eq('session_id', parsed.data.sessionId)
    .eq('user_id', actor.userId)
    .maybeSingle();

  if (existing) {
    await supabase
      .from('session_progress')
      .update({
        completed: parsed.data.completed,
        completed_at: parsed.data.completed ? now : null,
      })
      .eq('id', existing.id);
  } else {
    await supabase.from('session_progress').insert({
      session_id: parsed.data.sessionId,
      user_id: actor.userId,
      completed: parsed.data.completed,
      completed_at: parsed.data.completed ? now : null,
    });
  }

  revalidatePath(`/courses/${parsed.data.slug}/learn`);
  revalidatePath('/dashboard');
  revalidatePath('/my-learning');
}
