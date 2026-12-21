'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireRoleArea } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';
import {
  brandSettingsSchema,
  categorySchema,
  courseCreateSchema,
  courseUpdateMetaSchema,
  sessionInputSchema,
} from '@/lib/validation/cms';

export type CmsActionState = {
  error?: string;
  success?: string;
};

function parseObjectivesLines(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, 12);
}

export async function updateBrandSettingsAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('admin', '/admin');
  const parsed = brandSettingsSchema.safeParse({
    appName: formData.get('appName'),
    tagline: formData.get('tagline'),
    logoUrl: formData.get('logoUrl') ?? '',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid brand settings.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.from('platform_settings').upsert({
    key: 'brand',
    is_public: true,
    updated_by: actor.userId,
    updated_at: new Date().toISOString(),
    value: {
      app_name: parsed.data.appName,
      tagline: parsed.data.tagline,
      logo_url: parsed.data.logoUrl || null,
    },
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/', 'layout');
  revalidatePath('/admin');
  return { success: 'Brand settings saved.' };
}

export async function createCategoryAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  await requireRoleArea('admin', '/admin');
  const parsed = categorySchema.safeParse({
    name: formData.get('name'),
    slug: formData.get('slug'),
    description: formData.get('description') ?? '',
    track: formData.get('track'),
    sortOrder: formData.get('sortOrder') ?? 0,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid category fields.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.from('categories').insert({
    name: parsed.data.name,
    slug: parsed.data.slug,
    description: parsed.data.description || null,
    track: parsed.data.track,
    sort_order: parsed.data.sortOrder,
    is_published: true,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/courses');
  return { success: `Category "${parsed.data.name}" created.` };
}

export async function toggleCategoryPublishedAction(
  formData: FormData,
): Promise<CmsActionState> {
  await requireRoleArea('admin', '/admin');
  const parsed = z
    .object({
      categoryId: z.string().uuid(),
      nextPublished: z.boolean(),
    })
    .safeParse({
      categoryId: formData.get('categoryId'),
      nextPublished: formData.get('nextPublished') === 'true',
    });

  if (!parsed.success) {
    return { error: 'Invalid category identifier.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('categories')
    .update({ is_published: parsed.data.nextPublished })
    .eq('id', parsed.data.categoryId);

  if (error) {
    return { error: `Failed to update category: ${error.message}` };
  }

  revalidatePath('/admin');
  revalidatePath('/courses');
  return {
    success: parsed.data.nextPublished ? 'Category published.' : 'Category archived.',
  };
}

export async function createCourseAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  await requireRoleArea('admin', '/admin');
  const parsed = courseCreateSchema.safeParse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    categoryId: formData.get('categoryId'),
    track: formData.get('track'),
    description: formData.get('description'),
    difficulty: formData.get('difficulty'),
    duration: formData.get('duration') ?? '',
    passScore: formData.get('passScore') ?? 70,
    approvalRequired: formData.get('approvalRequired') === 'on',
    published: formData.get('published') === 'on',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid course fields.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.from('courses').insert({
    title: parsed.data.title,
    slug: parsed.data.slug,
    category_id: parsed.data.categoryId,
    track: parsed.data.track,
    description: parsed.data.description,
    difficulty: parsed.data.difficulty,
    duration: parsed.data.duration || null,
    pass_score: parsed.data.passScore,
    approval_required: parsed.data.approvalRequired,
    published: parsed.data.published,
    approval_status: parsed.data.published ? 'published' : 'draft',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/courses');
  revalidatePath('/');
  return { success: `Course "${parsed.data.title}" created.` };
}

export async function toggleCoursePublishAction(
  formData: FormData,
): Promise<CmsActionState> {
  await requireRoleArea('admin', '/admin');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      nextPublished: z.boolean(),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      nextPublished: formData.get('nextPublished') === 'true',
    });

  if (!parsed.success) {
    return { error: 'Invalid course identifier.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('courses')
    .update({
      published: parsed.data.nextPublished,
      approval_status: parsed.data.nextPublished ? 'published' : 'draft',
    })
    .eq('id', parsed.data.courseId);

  if (error) {
    return { error: `Failed to update course status: ${error.message}` };
  }

  revalidatePath('/admin');
  revalidatePath('/courses');
  revalidatePath('/');
  return {
    success: parsed.data.nextPublished ? 'Course published.' : 'Course moved to draft.',
  };
}

export async function assignInstructorAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('admin', '/admin');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      instructorId: z.string().uuid(),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      instructorId: formData.get('instructorId'),
    });

  if (!parsed.success) {
    return { error: 'Select both a valid course and an active instructor.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.from('course_instructors').upsert(
    {
      course_id: parsed.data.courseId,
      instructor_id: parsed.data.instructorId,
      assigned_by: actor.userId,
    },
    { onConflict: 'course_id,instructor_id' },
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin');
  revalidatePath('/instructor');
  return { success: 'Instructor assigned to course.' };
}

export async function updateCourseMetaAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = courseUpdateMetaSchema.safeParse({
    courseId: formData.get('courseId'),
    title: formData.get('title'),
    description: formData.get('description'),
    difficulty: formData.get('difficulty'),
    duration: formData.get('duration') ?? '',
    approvalRequired: formData.get('approvalRequired') === 'on',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid course update.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('courses')
    .update({
      title: parsed.data.title,
      description: parsed.data.description,
      difficulty: parsed.data.difficulty,
      duration: parsed.data.duration || null,
      approval_required: parsed.data.approvalRequired,
    })
    .eq('id', parsed.data.courseId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  revalidatePath('/courses');
  return { success: 'Course overview updated.' };
}

export async function createSessionAction(
  _prev: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = sessionInputSchema.safeParse({
    courseId: formData.get('courseId'),
    title: formData.get('title'),
    description: formData.get('description') ?? '',
    objectivesText: formData.get('objectivesText') ?? '',
    youtubeUrl: formData.get('youtubeUrl') ?? '',
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid session fields.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const { data: lastSession } = await supabase
    .from('sessions')
    .select('sort_order')
    .eq('course_id', parsed.data.courseId)
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextOrder = (lastSession?.sort_order ?? 0) + 1;

  const { error } = await supabase.from('sessions').insert({
    course_id: parsed.data.courseId,
    title: parsed.data.title,
    description: parsed.data.description || null,
    objectives: parseObjectivesLines(parsed.data.objectivesText),
    youtube_url: parsed.data.youtubeUrl || null,
    sort_order: nextOrder,
    status: 'active',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  revalidatePath('/courses');
  return { success: `Session "${parsed.data.title}" added.` };
}

export async function archiveSessionAction(
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      sessionId: z.string().uuid(),
      nextStatus: z.enum(['active', 'archived']),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      sessionId: formData.get('sessionId'),
      nextStatus: formData.get('nextStatus'),
    });

  if (!parsed.success) {
    return { error: 'Invalid session action request.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('sessions')
    .update({ status: parsed.data.nextStatus })
    .eq('id', parsed.data.sessionId)
    .eq('course_id', parsed.data.courseId);

  if (error) {
    return { error: `Failed to update session: ${error.message}` };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  revalidatePath('/courses');
  return {
    success:
      parsed.data.nextStatus === 'archived'
        ? 'Session archived.'
        : 'Session restored.',
  };
}

export async function reorderSessionAction(
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      sessionId: z.string().uuid(),
      direction: z.enum(['up', 'down']),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      sessionId: formData.get('sessionId'),
      direction: formData.get('direction'),
    });

  if (!parsed.success) {
    return { error: 'Invalid reorder request.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const { data: sessions, error: readError } = await supabase
    .from('sessions')
    .select('id, sort_order')
    .eq('course_id', parsed.data.courseId)
    .order('sort_order', { ascending: true });

  if (readError) {
    return { error: `Could not load sessions: ${readError.message}` };
  }
  if (!sessions || sessions.length < 2) {
    return { error: 'At least two sessions are required to reorder.' };
  }
  const idx = sessions.findIndex((s) => s.id === parsed.data.sessionId);
  if (idx === -1) {
    return { error: 'Session not found.' };
  }

  const swapIdx = parsed.data.direction === 'up' ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= sessions.length) {
    return {};
  }

  const current = sessions[idx]!;
  const target = sessions[swapIdx]!;

  const [res1, res2] = await Promise.all([
    supabase
      .from('sessions')
      .update({ sort_order: target.sort_order })
      .eq('id', current.id),
    supabase
      .from('sessions')
      .update({ sort_order: current.sort_order })
      .eq('id', target.id),
  ]);

  if (res1.error || res2.error) {
    return {
      error: `Failed to reorder sessions: ${res1.error?.message ?? res2.error?.message}`,
    };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  return { success: 'Session order updated.' };
}

export async function decideEnrollmentAction(
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      enrollmentId: z.string().uuid(),
      decision: z.enum(['active', 'rejected']),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      enrollmentId: formData.get('enrollmentId'),
      decision: formData.get('decision'),
    });

  if (!parsed.success) {
    return { error: 'Invalid enrollment decision.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('enrollments')
    .update({ status: parsed.data.decision })
    .eq('id', parsed.data.enrollmentId)
    .eq('course_id', parsed.data.courseId);

  if (error) {
    return { error: `Failed to update enrollment: ${error.message}` };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  return {
    success:
      parsed.data.decision === 'active'
        ? 'Enrollment approved.'
        : 'Enrollment rejected.',
  };
}

export async function archiveMaterialAction(
  formData: FormData,
): Promise<CmsActionState> {
  const actor = await requireRoleArea('instructor', '/instructor');
  const parsed = z
    .object({
      courseId: z.string().uuid(),
      kind: z.enum(['audio', 'pdf']),
      itemId: z.string().uuid(),
      nextStatus: z.enum(['active', 'archived']),
    })
    .safeParse({
      courseId: formData.get('courseId'),
      kind: formData.get('kind'),
      itemId: formData.get('itemId'),
      nextStatus: formData.get('nextStatus'),
    });

  if (!parsed.success) {
    return { error: 'Invalid material action request.' };
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return { error: 'Forbidden: you are not assigned to this course.' };
  }

  const supabase = await createClient();
  const table = parsed.data.kind === 'audio' ? 'audio_lectures' : 'study_materials';
  const { error } = await supabase
    .from(table)
    .update({ status: parsed.data.nextStatus })
    .eq('id', parsed.data.itemId)
    .eq('course_id', parsed.data.courseId);

  if (error) {
    return { error: `Failed to update material: ${error.message}` };
  }

  revalidatePath(`/instructor/courses/${parsed.data.courseId}`);
  return {
    success:
      parsed.data.nextStatus === 'archived'
        ? 'Material archived.'
        : 'Material restored.',
  };
}
