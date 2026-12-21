-- Phase 1: Foundation schema, taxonomies, role audit, platform settings, and RLS hardening

-- 1. Non-exposed schema for security helper functions (avoids PostgREST RPC exposure)
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated, anon;

-- 2. Harden profiles table
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
  CHECK (status IN ('active', 'suspended', 'archived'));

-- Ensure public signup ALWAYS creates student role regardless of metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, role, status)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', ''),
    COALESCE(new.raw_user_meta_data->>'avatar_url', NULL),
    'student'::public.app_role,
    'active'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

-- 3. Private security helper functions
CREATE OR REPLACE FUNCTION private.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role = 'super_admin'::public.app_role
      AND status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role IN ('instructor'::public.app_role, 'super_admin'::public.app_role)
      AND status = 'active'
  );
$$;

-- 4. Course instructors assignment table
CREATE TABLE IF NOT EXISTS public.course_instructors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  instructor_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assigned_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (course_id, instructor_id)
);

ALTER TABLE public.course_instructors ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION private.is_course_instructor(p_course_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = (SELECT auth.uid())
      AND p.status = 'active'
      AND (
        p.role = 'super_admin'::public.app_role
        OR (
          p.role = 'instructor'::public.app_role
          AND (
            EXISTS (
              SELECT 1 FROM public.courses c
              WHERE c.id = p_course_id AND c.instructor_id = p.id
            )
            OR EXISTS (
              SELECT 1 FROM public.course_instructors ci
              WHERE ci.course_id = p_course_id AND ci.instructor_id = p.id
            )
          )
        )
      )
  );
$$;

CREATE OR REPLACE FUNCTION private.is_enrolled_in_course(p_course_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.enrollments e
    WHERE e.course_id = p_course_id
      AND e.user_id = (SELECT auth.uid())
      AND e.status IN ('active'::public.enrollment_status, 'completed'::public.enrollment_status)
  );
$$;

GRANT EXECUTE ON FUNCTION private.is_super_admin() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION private.is_staff() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION private.is_course_instructor(uuid) TO authenticated, anon;
GRANT EXECUTE ON FUNCTION private.is_enrolled_in_course(uuid) TO authenticated, anon;

-- 5. Role audit, platform settings, and audit events tables
CREATE TABLE IF NOT EXISTS public.role_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  target_user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  old_role public.app_role NOT NULL,
  new_role public.app_role NOT NULL,
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.role_audit ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.platform_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean NOT NULL DEFAULT false,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

INSERT INTO public.platform_settings (key, value, is_public)
VALUES (
  'brand',
  '{"app_name": "SkillSphere Academy", "tagline": "Voice-first career skills and practical AI education", "logo_url": null}'::jsonb,
  true
)
ON CONFLICT (key) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  resource_type text NOT NULL,
  resource_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;

-- 6. Prevent self role/privilege escalation on profiles
CREATE OR REPLACE FUNCTION private.guard_profile_privileged_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  -- Only service_role or postgres/supabase_admin may mutate role, status, points, or streak
  IF current_user NOT IN ('service_role', 'postgres', 'supabase_admin') THEN
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Insufficient privileges to change profile role';
    END IF;
    IF NEW.status IS DISTINCT FROM OLD.status THEN
      RAISE EXCEPTION 'Insufficient privileges to change profile status';
    END IF;
    IF NEW.points IS DISTINCT FROM OLD.points THEN
      RAISE EXCEPTION 'Insufficient privileges to modify points';
    END IF;
    IF NEW.streak IS DISTINCT FROM OLD.streak THEN
      RAISE EXCEPTION 'Insufficient privileges to modify streak';
    END IF;
  END IF;
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

GRANT EXECUTE ON FUNCTION private.guard_profile_privileged_columns() TO authenticated, anon;

DROP TRIGGER IF EXISTS trg_guard_profile_privileged_columns ON public.profiles;
CREATE TRIGGER trg_guard_profile_privileged_columns
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION private.guard_profile_privileged_columns();

-- 7. Separate learning track taxonomies on categories and courses
ALTER TABLE public.categories
  ADD COLUMN IF NOT EXISTS track text NOT NULL DEFAULT 'career'
    CHECK (track IN ('career', 'ai_fundamentals', 'ai_tools', 'ai_career_workflows')),
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS track text NOT NULL DEFAULT 'career'
    CHECK (track IN ('career', 'ai_fundamentals', 'ai_tools', 'ai_career_workflows')),
  ADD COLUMN IF NOT EXISTS approval_required boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS certificate_rules jsonb NOT NULL DEFAULT '{"min_quiz_score":70,"require_all_sessions":true,"require_practice_pass":true}'::jsonb;

-- Map existing categories & courses to the 4 distinct taxonomies
UPDATE public.categories
SET track = 'ai_fundamentals'
WHERE slug IN ('ai-academy', 'artificial-intelligence');

UPDATE public.categories
SET track = 'ai_tools'
WHERE slug IN ('automation');

UPDATE public.courses
SET track = 'ai_fundamentals'
WHERE slug IN ('generative-ai', 'ai-ethics-governance');

UPDATE public.courses
SET track = 'ai_tools'
WHERE slug IN ('prompt-engineering', 'no-code-automation');

UPDATE public.courses
SET track = 'ai_career_workflows'
WHERE slug IN ('ai-product-management');

-- Ensure distinct published AI categories exist
INSERT INTO public.categories (name, slug, description, sort_order, track, is_published)
VALUES
  ('AI Tools', 'ai-tools', 'Practical hands-on training with modern AI tools and workflows.', 2, 'ai_tools', true),
  ('AI-Assisted Non-Coding Careers', 'ai-career-workflows', 'Applying AI responsibly in PM, BA, HR, research, and operations.', 3, 'ai_career_workflows', true)
ON CONFLICT (slug) DO UPDATE
SET track = EXCLUDED.track,
    is_published = EXCLUDED.is_published;

-- 8. Harden RLS policies across Phase 1 tables and migrate policies off public.is_staff()
-- Profiles
DROP POLICY IF EXISTS "profiles readable" ON public.profiles;
DROP POLICY IF EXISTS "users update own profile" ON public.profiles;
CREATE POLICY "profiles_select_authenticated"
  ON public.profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id OR private.is_super_admin());

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "profiles_admin_update"
  ON public.profiles FOR UPDATE TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

-- Role audit, platform settings, audit events, course instructors
DROP POLICY IF EXISTS "role_audit_admin_select" ON public.role_audit;
CREATE POLICY "role_audit_admin_select"
  ON public.role_audit FOR SELECT TO authenticated
  USING (private.is_super_admin());

DROP POLICY IF EXISTS "platform_settings_public_read" ON public.platform_settings;
CREATE POLICY "platform_settings_public_read"
  ON public.platform_settings FOR SELECT TO anon, authenticated
  USING (is_public = true OR private.is_super_admin());

DROP POLICY IF EXISTS "platform_settings_admin_manage" ON public.platform_settings;
CREATE POLICY "platform_settings_admin_manage"
  ON public.platform_settings FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

DROP POLICY IF EXISTS "audit_events_admin_select" ON public.audit_events;
CREATE POLICY "audit_events_admin_select"
  ON public.audit_events FOR SELECT TO authenticated
  USING (private.is_super_admin());

DROP POLICY IF EXISTS "course_instructors_select" ON public.course_instructors;
CREATE POLICY "course_instructors_select"
  ON public.course_instructors FOR SELECT TO authenticated
  USING (
    instructor_id = (SELECT auth.uid())
    OR private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = course_instructors.course_id
        AND c.published = true
        AND c.approval_status = 'published'
    )
  );

DROP POLICY IF EXISTS "course_instructors_admin_manage" ON public.course_instructors;
CREATE POLICY "course_instructors_admin_manage"
  ON public.course_instructors FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

-- Categories
DROP POLICY IF EXISTS "catalog readable" ON public.categories;
DROP POLICY IF EXISTS "staff manage categories" ON public.categories;
CREATE POLICY "categories_public_read"
  ON public.categories FOR SELECT TO anon, authenticated
  USING (is_published = true OR private.is_super_admin());

CREATE POLICY "categories_admin_manage"
  ON public.categories FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

-- Courses (instructors can only manage their assigned courses; admins manage all)
DROP POLICY IF EXISTS "courses readable" ON public.courses;
DROP POLICY IF EXISTS "staff manage courses" ON public.courses;
CREATE POLICY "courses_read_published_or_assigned"
  ON public.courses FOR SELECT TO anon, authenticated
  USING (
    (published = true AND approval_status = 'published')
    OR private.is_course_instructor(id)
    OR private.is_super_admin()
  );

CREATE POLICY "courses_instructor_or_admin_update"
  ON public.courses FOR UPDATE TO authenticated
  USING (private.is_course_instructor(id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(id) OR private.is_super_admin());

DROP POLICY IF EXISTS "courses_admin_insert" ON public.courses;
CREATE POLICY "courses_admin_insert"
  ON public.courses FOR INSERT TO authenticated
  WITH CHECK (private.is_super_admin());

CREATE POLICY "courses_admin_delete"
  ON public.courses FOR DELETE TO authenticated
  USING (private.is_super_admin());

-- Sessions
DROP POLICY IF EXISTS "sessions readable" ON public.sessions;
DROP POLICY IF EXISTS "staff manage sessions" ON public.sessions;
CREATE POLICY "sessions_read_published_or_assigned"
  ON public.sessions FOR SELECT TO anon, authenticated
  USING (
    private.is_super_admin()
    OR private.is_course_instructor(course_id)
    OR EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.id = sessions.course_id
        AND c.published = true
        AND c.approval_status = 'published'
    )
  );

CREATE POLICY "sessions_assigned_instructor_manage"
  ON public.sessions FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

-- Enrollments (prevent client-forged progress_percent, completed_at, or bypassing approval_required)
DROP POLICY IF EXISTS "users manage own enrollments" ON public.enrollments;
CREATE POLICY "enrollments_select_own_or_assigned"
  ON public.enrollments FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR private.is_course_instructor(course_id)
    OR private.is_super_admin()
  );

CREATE POLICY "enrollments_student_insert"
  ON public.enrollments FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND progress_percent = 0
    AND completed_at IS NULL
    AND (
      (
        status = 'active'::public.enrollment_status
        AND EXISTS (
          SELECT 1 FROM public.courses c
          WHERE c.id = course_id
            AND c.published = true
            AND c.approval_status = 'published'
            AND c.approval_required = false
        )
      )
      OR (
        status = 'pending'::public.enrollment_status
        AND EXISTS (
          SELECT 1 FROM public.courses c
          WHERE c.id = course_id
            AND c.published = true
            AND c.approval_status = 'published'
            AND c.approval_required = true
        )
      )
    )
  );

CREATE POLICY "enrollments_staff_update"
  ON public.enrollments FOR UPDATE TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

-- Quizzes & Quiz Questions (do NOT expose correct_answer/explanation directly to students)
DROP POLICY IF EXISTS "quizzes readable for enrolled users" ON public.quizzes;
DROP POLICY IF EXISTS "staff manage quizzes" ON public.quizzes;
CREATE POLICY "quizzes_read_enrolled_or_assigned"
  ON public.quizzes FOR SELECT TO authenticated
  USING (
    private.is_enrolled_in_course(course_id)
    OR private.is_course_instructor(course_id)
    OR private.is_super_admin()
  );

CREATE POLICY "quizzes_assigned_instructor_manage"
  ON public.quizzes FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

DROP POLICY IF EXISTS "questions readable for enrolled users" ON public.quiz_questions;
DROP POLICY IF EXISTS "staff manage questions" ON public.quiz_questions;
CREATE POLICY "quiz_questions_staff_only_select"
  ON public.quiz_questions FOR SELECT TO authenticated
  USING (
    private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.quizzes q
      WHERE q.id = quiz_questions.quiz_id
        AND private.is_course_instructor(q.course_id)
    )
  );

CREATE POLICY "quiz_questions_assigned_instructor_manage"
  ON public.quiz_questions FOR ALL TO authenticated
  USING (
    private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.quizzes q
      WHERE q.id = quiz_questions.quiz_id
        AND private.is_course_instructor(q.course_id)
    )
  )
  WITH CHECK (
    private.is_super_admin()
    OR EXISTS (
      SELECT 1 FROM public.quizzes q
      WHERE q.id = quiz_questions.quiz_id
        AND private.is_course_instructor(q.course_id)
    )
  );

-- Migrate remaining policies off public.is_staff() so public.is_staff() can be safely dropped
DROP POLICY IF EXISTS "staff manage announcements" ON public.announcements;
CREATE POLICY "staff manage announcements"
  ON public.announcements FOR ALL TO authenticated
  USING (private.is_staff())
  WITH CHECK (private.is_staff());

DROP POLICY IF EXISTS "staff manage audio" ON public.audio_lectures;
CREATE POLICY "staff manage audio"
  ON public.audio_lectures FOR ALL TO authenticated
  USING (private.is_staff())
  WITH CHECK (private.is_staff());

DROP POLICY IF EXISTS "staff manage certificates" ON public.certificates;
CREATE POLICY "staff manage certificates"
  ON public.certificates FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

DROP POLICY IF EXISTS "staff manage conversations" ON public.chat_conversations;
CREATE POLICY "staff manage conversations"
  ON public.chat_conversations FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

DROP POLICY IF EXISTS "staff manage conversation members" ON public.conversation_members;
CREATE POLICY "staff manage conversation members"
  ON public.conversation_members FOR ALL TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

DROP POLICY IF EXISTS "staff manage live sessions" ON public.live_sessions;
CREATE POLICY "staff manage live sessions"
  ON public.live_sessions FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

DROP POLICY IF EXISTS "staff manage practice" ON public.practice_assignments;
CREATE POLICY "staff manage practice"
  ON public.practice_assignments FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

DROP POLICY IF EXISTS "staff manage materials" ON public.study_materials;
CREATE POLICY "staff manage materials"
  ON public.study_materials FOR ALL TO authenticated
  USING (private.is_course_instructor(course_id) OR private.is_super_admin())
  WITH CHECK (private.is_course_instructor(course_id) OR private.is_super_admin());

DROP POLICY IF EXISTS "staff manage groups" ON public.team_groups;
CREATE POLICY "staff manage groups"
  ON public.team_groups FOR ALL TO authenticated
  USING (private.is_staff())
  WITH CHECK (private.is_staff());

DROP POLICY IF EXISTS "staff manage team members" ON public.team_members;
CREATE POLICY "staff manage team members"
  ON public.team_members FOR ALL TO authenticated
  USING (private.is_staff())
  WITH CHECK (private.is_staff());

-- Migrate storage.objects policies off public.is_staff()
DROP POLICY IF EXISTS "staff upload voice files" ON storage.objects;
CREATE POLICY "staff upload voice files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'voice-lectures' AND private.is_staff());

DROP POLICY IF EXISTS "staff update voice files" ON storage.objects;
CREATE POLICY "staff update voice files"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'voice-lectures' AND private.is_staff());

DROP POLICY IF EXISTS "staff delete voice files" ON storage.objects;
CREATE POLICY "staff delete voice files"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'voice-lectures' AND private.is_staff());

DROP POLICY IF EXISTS "staff upload material files" ON storage.objects;
CREATE POLICY "staff upload material files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'study-materials' AND private.is_staff());

DROP POLICY IF EXISTS "staff update material files" ON storage.objects;
CREATE POLICY "staff update material files"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'study-materials' AND private.is_staff());

DROP POLICY IF EXISTS "staff delete material files" ON storage.objects;
CREATE POLICY "staff delete material files"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'study-materials' AND private.is_staff());

DROP FUNCTION IF EXISTS public.is_staff();
DROP FUNCTION IF EXISTS public.profile_has_role(text);

-- 9. Performance indexes for Phase 1 queries
CREATE INDEX IF NOT EXISTS idx_courses_category_id ON public.courses (category_id);
CREATE INDEX IF NOT EXISTS idx_courses_track_published ON public.courses (track, published, approval_status);
CREATE INDEX IF NOT EXISTS idx_courses_instructor_id ON public.courses (instructor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_course_order ON public.sessions (course_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_enrollments_user_id ON public.enrollments (user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON public.enrollments (course_id);
CREATE INDEX IF NOT EXISTS idx_course_instructors_instructor ON public.course_instructors (instructor_id);
CREATE INDEX IF NOT EXISTS idx_role_audit_target ON public.role_audit (target_user_id, created_at DESC);
