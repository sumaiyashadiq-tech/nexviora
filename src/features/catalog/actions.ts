'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireAuthenticatedActor } from '@/server/services/auth';

const enrollSchema = z.object({
  courseId: z.string().uuid('Invalid course identifier.'),
  slug: z.string().min(1),
});

export type EnrollActionState = {
  error?: string;
  success?: string;
  status?: 'active' | 'pending';
};

export async function enrollInCourseAction(
  _prevState: EnrollActionState,
  formData: FormData,
): Promise<EnrollActionState> {
  const parsed = enrollSchema.safeParse({
    courseId: formData.get('courseId'),
    slug: formData.get('slug'),
  });

  if (!parsed.success) {
    return { error: 'Invalid enrollment request.' };
  }

  const actor = await requireAuthenticatedActor(`/courses/${parsed.data.slug}`);
  if (actor.role !== 'student') {
    return { error: 'Only student accounts can self-enroll in courses.' };
  }

  const supabase = await createClient();

  const { data: course, error: courseError } = await supabase
    .from('courses')
    .select('id, published, approval_status, approval_required')
    .eq('id', parsed.data.courseId)
    .maybeSingle();

  if (
    courseError ||
    !course ||
    !course.published ||
    course.approval_status !== 'published'
  ) {
    return { error: 'This course is not currently open for enrollment.' };
  }

  const { data: existing } = await supabase
    .from('enrollments')
    .select('id, status')
    .eq('course_id', course.id)
    .eq('user_id', actor.userId)
    .maybeSingle();

  if (existing) {
    return {
      success:
        existing.status === 'pending'
          ? 'Your enrollment request is awaiting approval.'
          : 'You are already enrolled in this course.',
      status: existing.status === 'pending' ? 'pending' : 'active',
    };
  }

  const targetStatus = course.approval_required ? 'pending' : 'active';

  const { error: insertError } = await supabase.from('enrollments').insert({
    course_id: course.id,
    user_id: actor.userId,
    status: targetStatus,
    progress_percent: 0,
  });

  if (insertError) {
    return { error: 'Could not process enrollment. Please try again.' };
  }

  revalidatePath(`/courses/${parsed.data.slug}`);
  revalidatePath('/dashboard');
  revalidatePath('/my-learning');

  return {
    success:
      targetStatus === 'pending'
        ? 'Enrollment request submitted for instructor/admin approval.'
        : 'Enrolled successfully! You can now start your sessions.',
    status: targetStatus,
  };
}
