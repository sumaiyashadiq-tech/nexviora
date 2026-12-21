import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import type { LearningTrack } from '@/lib/utils';

export type CatalogCourse = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  difficulty: string | null;
  duration: string | null;
  skills: string[];
  track: LearningTrack;
  approvalRequired: boolean;
  sortOrder: number;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
};

export type CourseDetailView = CatalogCourse & {
  passScore: number;
  details: {
    objectives: string[];
    outcomes: string[];
    benefits: string[];
    applications: string[];
    careers: string[];
  } | null;
  sessions: {
    id: string;
    title: string;
    description: string | null;
    objectives: string[];
    sortOrder: number;
  }[];
};

export type EnrollmentSummary = {
  id: string;
  courseId: string;
  status: Database['public']['Enums']['enrollment_status'];
  progressPercent: number;
  createdAt: string;
  course: {
    id: string;
    title: string;
    slug: string;
    track: LearningTrack;
    difficulty: string | null;
    duration: string | null;
  } | null;
};

function normalizeTrack(value: string): LearningTrack {
  if (
    value === 'ai_fundamentals' ||
    value === 'ai_tools' ||
    value === 'ai_career_workflows'
  ) {
    return value;
  }
  return 'career';
}

function toStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.filter((item): item is string => typeof item === 'string');
}

export async function listPublishedCourses(options?: {
  track?: LearningTrack | 'all' | 'ai_all';
  query?: string;
}): Promise<CatalogCourse[]> {
  const supabase = await createClient();
  let req = supabase
    .from('courses')
    .select(
      'id, title, slug, description, difficulty, duration, skills, track, approval_required, sort_order, categories(id, name, slug)',
    )
    .eq('published', true)
    .eq('approval_status', 'published')
    .order('sort_order', { ascending: true })
    .order('title', { ascending: true });

  if (options?.track && options.track !== 'all') {
    if (options.track === 'ai_all') {
      req = req.in('track', [
        'ai_fundamentals',
        'ai_tools',
        'ai_career_workflows',
      ]);
    } else {
      req = req.eq('track', options.track);
    }
  }

  const { data, error } = await req;
  if (error || !data) {
    return [];
  }

  const search = options?.query?.trim().toLowerCase() ?? '';

  return data
    .map((row) => {
      const cat = Array.isArray(row.categories)
        ? row.categories[0] ?? null
        : row.categories ?? null;
      return {
        id: row.id,
        title: row.title,
        slug: row.slug,
        description: row.description,
        difficulty: row.difficulty,
        duration: row.duration,
        skills: row.skills ?? [],
        track: normalizeTrack(row.track),
        approvalRequired: row.approval_required,
        sortOrder: row.sort_order,
        category: cat
          ? { id: cat.id, name: cat.name, slug: cat.slug }
          : null,
      };
    })
    .filter((course) => {
      if (!search) return true;
      return (
        course.title.toLowerCase().includes(search) ||
        (course.description?.toLowerCase().includes(search) ?? false) ||
        (course.category?.name.toLowerCase().includes(search) ?? false) ||
        course.skills.some((s) => s.toLowerCase().includes(search))
      );
    });
}

export async function getPublishedCourseBySlug(
  slug: string,
): Promise<CourseDetailView | null> {
  const supabase = await createClient();
  const { data: course, error } = await supabase
    .from('courses')
    .select(
      'id, title, slug, description, difficulty, duration, skills, track, approval_required, sort_order, pass_score, categories(id, name, slug), course_details(objectives, outcomes, benefits, applications, careers)',
    )
    .eq('slug', slug)
    .eq('published', true)
    .eq('approval_status', 'published')
    .maybeSingle();

  if (error || !course) {
    return null;
  }

  const { data: sessions } = await supabase
    .from('sessions')
    .select('id, title, description, objectives, sort_order')
    .eq('course_id', course.id)
    .eq('status', 'active')
    .order('sort_order', { ascending: true });

  const cat = Array.isArray(course.categories)
    ? course.categories[0] ?? null
    : course.categories ?? null;
  const detail = Array.isArray(course.course_details)
    ? course.course_details[0] ?? null
    : course.course_details ?? null;

  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    description: course.description,
    difficulty: course.difficulty,
    duration: course.duration,
    skills: course.skills ?? [],
    track: normalizeTrack(course.track),
    approvalRequired: course.approval_required,
    sortOrder: course.sort_order,
    passScore: course.pass_score,
    category: cat ? { id: cat.id, name: cat.name, slug: cat.slug } : null,
    details: detail
      ? {
          objectives: toStringArray(detail.objectives),
          outcomes: toStringArray(detail.outcomes),
          benefits: toStringArray(detail.benefits),
          applications: toStringArray(detail.applications),
          careers: toStringArray(detail.careers),
        }
      : null,
    sessions: (sessions ?? []).map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      objectives: toStringArray(s.objectives),
      sortOrder: s.sort_order,
    })),
  };
}

export async function getUserEnrollments(
  userId: string,
): Promise<EnrollmentSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('enrollments')
    .select(
      'id, course_id, status, progress_percent, created_at, courses(id, title, slug, track, difficulty, duration)',
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error || !data) {
    return [];
  }

  return data.map((row) => {
    const c = Array.isArray(row.courses)
      ? row.courses[0] ?? null
      : row.courses ?? null;
    return {
      id: row.id,
      courseId: row.course_id,
      status: row.status,
      progressPercent: row.progress_percent,
      createdAt: row.created_at,
      course: c
        ? {
            id: c.id,
            title: c.title,
            slug: c.slug,
            track: normalizeTrack(c.track),
            difficulty: c.difficulty,
            duration: c.duration,
          }
        : null,
    };
  });
}

export async function getEnrollmentForCourse(
  userId: string,
  courseId: string,
): Promise<Pick<EnrollmentSummary, 'id' | 'status' | 'progressPercent'> | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('enrollments')
    .select('id, status, progress_percent')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();

  if (error || !data) return null;
  return {
    id: data.id,
    status: data.status,
    progressPercent: data.progress_percent,
  };
}
