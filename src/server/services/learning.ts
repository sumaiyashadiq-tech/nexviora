import { createClient } from '@/lib/supabase/server';
import type { AuthenticatedActor } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';
import { extractSafeYoutubeId } from '@/lib/validation/cms';

export type LearningSessionItem = {
  id: string;
  title: string;
  description: string | null;
  objectives: string[];
  youtubeId: string | null;
  sortOrder: number;
  completed: boolean;
  audioLectures: {
    id: string;
    title: string;
    description: string | null;
    durationSeconds: number | null;
    mimeType: string | null;
    positionSeconds: number;
    completedAt: string | null;
  }[];
  studyMaterials: {
    id: string;
    title: string;
    description: string | null;
    languageStyle: string;
    version: number;
    fileSize: number | null;
  }[];
};

export type LearningCourseWorkspace = {
  course: {
    id: string;
    title: string;
    slug: string;
    track: string;
    passScore: number;
  };
  enrollmentProgress: number;
  isStaffPreview: boolean;
  sessions: LearningSessionItem[];
  courseLevelMaterials: LearningSessionItem['studyMaterials'];
};

export async function getLearningWorkspace(
  actor: AuthenticatedActor,
  slug: string,
): Promise<{ status: 'not_found' } | { status: 'locked'; courseId: string; courseTitle: string; slug: string } | { status: 'ready'; data: LearningCourseWorkspace }> {
  const supabase = await createClient();

  const { data: course } = await supabase
    .from('courses')
    .select('id, title, slug, track, pass_score, published, approval_status')
    .eq('slug', slug)
    .maybeSingle();

  if (!course) {
    return { status: 'not_found' };
  }

  const isStaff = await verifyCourseInstructorAccess(actor, course.id);
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id, status, progress_percent')
    .eq('course_id', course.id)
    .eq('user_id', actor.userId)
    .in('status', ['active', 'completed'])
    .maybeSingle();

  if (!isStaff && !enrollment) {
    return {
      status: 'locked',
      courseId: course.id,
      courseTitle: course.title,
      slug: course.slug,
    };
  }

  const [
    { data: sessions },
    { data: audioLectures },
    { data: studyMaterials },
    { data: sessionProgress },
    { data: audioProgress },
  ] = await Promise.all([
    supabase
      .from('sessions')
      .select('id, title, description, objectives, youtube_url, sort_order')
      .eq('course_id', course.id)
      .eq('status', 'active')
      .order('sort_order', { ascending: true }),
    supabase
      .from('audio_lectures')
      .select('id, session_id, title, description, duration_seconds, mime_type')
      .eq('course_id', course.id)
      .eq('status', 'active')
      .order('created_at', { ascending: true }),
    supabase
      .from('study_materials')
      .select('id, session_id, title, description, language_style, version, file_size')
      .eq('course_id', course.id)
      .eq('status', 'active')
      .order('created_at', { ascending: true }),
    supabase
      .from('session_progress')
      .select('session_id, completed')
      .eq('user_id', actor.userId),
    supabase
      .from('audio_progress')
      .select('audio_lecture_id, position_seconds, completed_at')
      .eq('user_id', actor.userId),
  ]);

  const completedSessionSet = new Set(
    (sessionProgress ?? []).filter((sp) => sp.completed).map((sp) => sp.session_id),
  );
  const audioProgMap = new Map(
    (audioProgress ?? []).map((ap) => [ap.audio_lecture_id, ap]),
  );

  const mappedSessions: LearningSessionItem[] = (sessions ?? []).map((s) => {
    const sAudio = (audioLectures ?? [])
      .filter((a) => a.session_id === s.id)
      .map((a) => {
        const prog = audioProgMap.get(a.id);
        return {
          id: a.id,
          title: a.title,
          description: a.description,
          durationSeconds: a.duration_seconds,
          mimeType: a.mime_type,
          positionSeconds: prog?.position_seconds ?? 0,
          completedAt: prog?.completed_at ?? null,
        };
      });

    const sPdfs = (studyMaterials ?? [])
      .filter((m) => m.session_id === s.id)
      .map((m) => ({
        id: m.id,
        title: m.title,
        description: m.description,
        languageStyle: m.language_style,
        version: m.version,
        fileSize: m.file_size,
      }));

    return {
      id: s.id,
      title: s.title,
      description: s.description,
      objectives: Array.isArray(s.objectives)
        ? s.objectives.filter((o): o is string => typeof o === 'string')
        : [],
      youtubeId: extractSafeYoutubeId(s.youtube_url),
      sortOrder: s.sort_order,
      completed: completedSessionSet.has(s.id),
      audioLectures: sAudio,
      studyMaterials: sPdfs,
    };
  });

  const courseLevelMaterials = (studyMaterials ?? [])
    .filter((m) => m.session_id === null)
    .map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description,
      languageStyle: m.language_style,
      version: m.version,
      fileSize: m.file_size,
    }));

  return {
    status: 'ready',
    data: {
      course: {
        id: course.id,
        title: course.title,
        slug: course.slug,
        track: course.track,
        passScore: course.pass_score,
      },
      enrollmentProgress: enrollment?.progress_percent ?? 0,
      isStaffPreview: isStaff && !enrollment,
      sessions: mappedSessions,
      courseLevelMaterials,
    },
  };
}
