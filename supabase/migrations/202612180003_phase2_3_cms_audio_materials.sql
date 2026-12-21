-- Phase 2 & 3: CMS soft-archive, audio_lectures/study_materials metadata, audio_progress, and storage/RLS hardening

-- 1. Helper for safe UUID folder parsing in storage policies
CREATE OR REPLACE FUNCTION private.try_parse_uuid(val text)
RETURNS uuid
LANGUAGE plpgsql
IMMUTABLE
SET search_path = pg_catalog
AS $$
BEGIN
  RETURN val::uuid;
EXCEPTION WHEN OTHERS THEN
  RETURN NULL;
END;
$$;

GRANT EXECUTE ON FUNCTION private.try_parse_uuid(text) TO authenticated, anon;

-- 2. Add archive/status support on sessions and metadata/versioning on audio_lectures & study_materials
ALTER TABLE public.sessions
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
  CHECK (status IN ('active', 'archived'));

ALTER TABLE public.audio_lectures
  ADD COLUMN IF NOT EXISTS mime_type text,
  ADD COLUMN IF NOT EXISTS file_size bigint,
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'archived'));

ALTER TABLE public.study_materials
  ADD COLUMN IF NOT EXISTS mime_type text,
  ADD COLUMN IF NOT EXISTS file_size bigint,
  ADD COLUMN IF NOT EXISTS language_style text NOT NULL DEFAULT 'tanglish'
    CHECK (language_style IN ('tanglish', 'english', 'bilingual')),
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'archived'));

-- 3. Create audio_progress table for learner resume position and completion
CREATE TABLE IF NOT EXISTS public.audio_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  audio_lecture_id uuid NOT NULL REFERENCES public.audio_lectures(id) ON DELETE CASCADE,
  position_seconds integer NOT NULL DEFAULT 0 CHECK (position_seconds >= 0),
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, audio_lecture_id)
);

ALTER TABLE public.audio_progress ENABLE ROW LEVEL SECURITY;

-- 4. Update sessions RLS so archived sessions are hidden from public/students but visible to assigned instructors & super_admin
DROP POLICY IF EXISTS "sessions_read_published_or_assigned" ON public.sessions;
CREATE POLICY "sessions_read_published_or_assigned"
  ON public.sessions FOR SELECT TO anon, authenticated
  USING (
    private.is_super_admin()
    OR private.is_course_instructor(course_id)
    OR (
      status = 'active'
      AND EXISTS (
        SELECT 1 FROM public.courses c
        WHERE c.id = sessions.course_id
          AND c.published = true
          AND c.approval_status = 'published'
      )
    )
  );

-- 5. Harden audio_lectures and study_materials RLS (active enrollment OR assigned instructor OR super_admin)
DROP POLICY IF EXISTS "audio readable for enrolled users" ON public.audio_lectures;
DROP POLICY IF EXISTS "staff manage audio" ON public.audio_lectures;
DROP POLICY IF EXISTS "audio_select_enrolled_or_assigned" ON public.audio_lectures;
CREATE POLICY "audio_select_enrolled_or_assigned"
  ON public.audio_lectures FOR SELECT TO authenticated
  USING (
    private.is_super_admin()
    OR private.is_course_instructor(course_id)
    OR (status = 'active' AND private.is_enrolled_in_course(course_id))
  );

DROP POLICY IF EXISTS "audio_manage_assigned_or_admin" ON public.audio_lectures;
CREATE POLICY "audio_manage_assigned_or_admin"
  ON public.audio_lectures FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

DROP POLICY IF EXISTS "materials readable for enrolled users" ON public.study_materials;
DROP POLICY IF EXISTS "staff manage materials" ON public.study_materials;
DROP POLICY IF EXISTS "materials_select_enrolled_or_assigned" ON public.study_materials;
CREATE POLICY "materials_select_enrolled_or_assigned"
  ON public.study_materials FOR SELECT TO authenticated
  USING (
    private.is_super_admin()
    OR private.is_course_instructor(course_id)
    OR (status = 'active' AND private.is_enrolled_in_course(course_id))
  );

DROP POLICY IF EXISTS "materials_manage_assigned_or_admin" ON public.study_materials;
CREATE POLICY "materials_manage_assigned_or_admin"
  ON public.study_materials FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

-- 6. Harden session_progress RLS (must be enrolled in the session's course)
DROP POLICY IF EXISTS "users manage own session progress" ON public.session_progress;
DROP POLICY IF EXISTS "session_progress_select_own_or_staff" ON public.session_progress;
CREATE POLICY "session_progress_select_own_or_staff"
  ON public.session_progress FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.sessions s
      WHERE s.id = session_progress.session_id
        AND private.is_course_instructor(s.course_id)
    )
  );

DROP POLICY IF EXISTS "session_progress_insert_enrolled" ON public.session_progress;
CREATE POLICY "session_progress_insert_enrolled"
  ON public.session_progress FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.sessions s
      WHERE s.id = session_progress.session_id
        AND s.status = 'active'
        AND private.is_enrolled_in_course(s.course_id)
    )
  );

DROP POLICY IF EXISTS "session_progress_update_enrolled" ON public.session_progress;
CREATE POLICY "session_progress_update_enrolled"
  ON public.session_progress FOR UPDATE TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.sessions s
      WHERE s.id = session_progress.session_id
        AND private.is_enrolled_in_course(s.course_id)
    )
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.sessions s
      WHERE s.id = session_progress.session_id
        AND private.is_enrolled_in_course(s.course_id)
    )
  );

-- 7. audio_progress RLS
DROP POLICY IF EXISTS "audio_progress_select" ON public.audio_progress;
CREATE POLICY "audio_progress_select"
  ON public.audio_progress FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.audio_lectures a
      WHERE a.id = audio_progress.audio_lecture_id
        AND private.is_course_instructor(a.course_id)
    )
  );

DROP POLICY IF EXISTS "audio_progress_insert" ON public.audio_progress;
CREATE POLICY "audio_progress_insert"
  ON public.audio_progress FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.audio_lectures a
      WHERE a.id = audio_progress.audio_lecture_id
        AND a.status = 'active'
        AND private.is_enrolled_in_course(a.course_id)
    )
  );

DROP POLICY IF EXISTS "audio_progress_update" ON public.audio_progress;
CREATE POLICY "audio_progress_update"
  ON public.audio_progress FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- 8. Trigger to recalculate enrollment.progress_percent when session_progress changes
CREATE OR REPLACE FUNCTION private.sync_enrollment_progress()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_course_id uuid;
  v_user_id uuid;
  v_total integer;
  v_done integer;
  v_pct integer;
BEGIN
  v_user_id := COALESCE(NEW.user_id, OLD.user_id);
  SELECT s.course_id INTO v_course_id
  FROM public.sessions s
  WHERE s.id = COALESCE(NEW.session_id, OLD.session_id);

  IF v_course_id IS NULL THEN
    RETURN COALESCE(NEW, OLD);
  END IF;

  SELECT count(*)::integer INTO v_total
  FROM public.sessions s
  WHERE s.course_id = v_course_id AND s.status = 'active';

  SELECT count(*)::integer INTO v_done
  FROM public.session_progress sp
  JOIN public.sessions s ON s.id = sp.session_id
  WHERE sp.user_id = v_user_id
    AND s.course_id = v_course_id
    AND s.status = 'active'
    AND sp.completed = true;

  IF v_total > 0 THEN
    v_pct := LEAST(100, ROUND((v_done::numeric / v_total::numeric) * 100)::integer);
  ELSE
    v_pct := 0;
  END IF;

  UPDATE public.enrollments
  SET progress_percent = v_pct
  WHERE user_id = v_user_id
    AND course_id = v_course_id
    AND status IN ('active'::public.enrollment_status, 'completed'::public.enrollment_status);

  RETURN COALESCE(NEW, OLD);
END;
$$;

REVOKE ALL ON FUNCTION private.sync_enrollment_progress() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_sync_enrollment_progress ON public.session_progress;
CREATE TRIGGER trg_sync_enrollment_progress
  AFTER INSERT OR UPDATE OR DELETE ON public.session_progress
  FOR EACH ROW
  EXECUTE FUNCTION private.sync_enrollment_progress();

-- 9. Harden Storage buckets and course-scoped storage policies
UPDATE storage.buckets
SET file_size_limit = 52428800,
    allowed_mime_types = ARRAY['audio/mpeg','audio/mp4','audio/wav','audio/webm','audio/ogg','audio/x-m4a']
WHERE id = 'voice-lectures';

UPDATE storage.buckets
SET file_size_limit = 26214400,
    allowed_mime_types = ARRAY['application/pdf']
WHERE id = 'study-materials';

DROP POLICY IF EXISTS "authorized voice storage access" ON storage.objects;
DROP POLICY IF EXISTS "staff upload voice files" ON storage.objects;
DROP POLICY IF EXISTS "staff update voice files" ON storage.objects;
DROP POLICY IF EXISTS "staff delete voice files" ON storage.objects;
DROP POLICY IF EXISTS "voice_lectures_enrolled_or_staff_select" ON storage.objects;
DROP POLICY IF EXISTS "voice_lectures_staff_insert" ON storage.objects;
DROP POLICY IF EXISTS "voice_lectures_staff_update" ON storage.objects;
DROP POLICY IF EXISTS "voice_lectures_staff_delete" ON storage.objects;

CREATE POLICY "voice_lectures_enrolled_or_staff_select"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'voice-lectures'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
      OR private.is_enrolled_in_course(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "voice_lectures_staff_insert"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'voice-lectures'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "voice_lectures_staff_update"
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'voice-lectures'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "voice_lectures_staff_delete"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'voice-lectures'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

DROP POLICY IF EXISTS "authorized material storage access" ON storage.objects;
DROP POLICY IF EXISTS "staff upload material files" ON storage.objects;
DROP POLICY IF EXISTS "staff update material files" ON storage.objects;
DROP POLICY IF EXISTS "staff delete material files" ON storage.objects;
DROP POLICY IF EXISTS "study_materials_enrolled_or_staff_select" ON storage.objects;
DROP POLICY IF EXISTS "study_materials_staff_insert" ON storage.objects;
DROP POLICY IF EXISTS "study_materials_staff_update" ON storage.objects;
DROP POLICY IF EXISTS "study_materials_staff_delete" ON storage.objects;

CREATE POLICY "study_materials_enrolled_or_staff_select"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'study-materials'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
      OR private.is_enrolled_in_course(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "study_materials_staff_insert"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'study-materials'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "study_materials_staff_update"
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'study-materials'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

CREATE POLICY "study_materials_staff_delete"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'study-materials'
    AND (
      private.is_super_admin()
      OR private.is_course_instructor(private.try_parse_uuid((storage.foldername(name))[1]))
    )
  );

-- 10. Indexes for Phase 2 & 3
CREATE INDEX IF NOT EXISTS idx_audio_lectures_course_session ON public.audio_lectures (course_id, session_id, status);
CREATE INDEX IF NOT EXISTS idx_study_materials_course_session ON public.study_materials (course_id, session_id, status);
CREATE INDEX IF NOT EXISTS idx_session_progress_user ON public.session_progress (user_id, session_id);
CREATE INDEX IF NOT EXISTS idx_audio_progress_user ON public.audio_progress (user_id, audio_lecture_id);
CREATE INDEX IF NOT EXISTS idx_sessions_course_status_order ON public.sessions (course_id, status, sort_order);
