# Database Blueprint (initial proposal)

Use UUID primary keys, `timestamptz`, foreign keys, check constraints and migrations. Exact SQL should be authored and reviewed by Backend Skill before implementation. Add `created_at`, `updated_at` to mutable entities.

## Identity and authorization
- `profiles`: id = auth.users.id, display_name, avatar_path, role (`student|instructor|super_admin`), status.
- `role_audit`: actor_id, target_user_id, old_role, new_role, reason, created_at.
- `platform_settings`: key, JSONB value, updated_by. Restrict brand settings to super_admin.

## Learning catalog
- `categories`: id, slug, name, track (`career|ai_fundamentals|ai_tools|ai_career_workflows`), description, sort_order, is_published.
- `courses`: id, category_id, slug, title, summary, description, level, approval_required, status, created_by, certificate_rules JSONB.
- `course_instructors`: course_id, instructor_id, assigned_by.
- `sessions`: id, course_id, title, description, objectives JSONB, sort_order, status, optional_video_url.
- `enrollments`: id, student_id, course_id, status (`pending|active|rejected|completed|cancelled`), enrolled_at; unique student/course.
- `session_progress`: id, enrollment_id, session_id, status, completed_at; unique enrollment/session.

## Learning resources
- `audio_lectures`: id, session_id, title, description, storage_path, mime_type, file_size, duration_seconds, version, status, uploaded_by.
- `study_materials`: id, course_id, session_id nullable, title, storage_path, mime_type, file_size, language_style, version, status, uploaded_by.
- `video_resources`: id, session_id, title, provider, external_url, sort_order, created_by.
- `audio_progress`: id, student_id, audio_lecture_id, position_seconds, completed_at, updated_at; unique student/audio.

## Assessment and practice
- `quizzes`: id, session_id nullable, course_id, title, pass_percent, attempts_allowed, status.
- `questions`: id, quiz_id, type, prompt, options JSONB, answer_key JSONB, explanation, points, sort_order.
- `quiz_attempts`: id, quiz_id, student_id, attempt_number, answers JSONB, score, max_score, passed, submitted_at.
- `practice_assignments`: id, course_id, session_id nullable, title, instructions, rubric JSONB, allowed_file_types, max_file_size, status.
- `submissions`: id, assignment_id, student_id, text_content, status, submitted_at, resubmission_of nullable.
- `submission_files`: id, submission_id, storage_path, mime_type, file_size.
- `feedback`: id, submission_id, instructor_id, comments, rubric_result JSONB, passed, created_at.

## Live and communications
- `live_sessions`: id, course_id, session_id nullable, instructor_id, title, starts_at, ends_at, meet_url, status.
- `attendance`: id, live_session_id, student_id, status, marked_by, marked_at; unique session/student.
- `announcements`: id, audience_type, course_id nullable, group_id nullable, title, body, published_at, created_by.
- `conversations`: id, kind (`direct|group`), title, created_by.
- `conversation_participants`: conversation_id, user_id, joined_at, left_at.
- `messages`: id, conversation_id, sender_id, body, created_at, edited_at, deleted_at.
- `message_attachments`: id, message_id, storage_path, mime_type, file_size.
- `team_groups`: id, course_id nullable, name, description, created_by.
- `team_members`: group_id, user_id, role, joined_at, left_at.

## Certificates, notifications and audit
- `certificates`: id, certificate_id unique, student_id, course_id, issued_at, revoked_at, issuer_id, pdf_storage_path, eligibility_snapshot JSONB.
- `notifications`: id, user_id, kind, payload JSONB, read_at, created_at.
- `audit_events`: id, actor_id, action, resource_type, resource_id, metadata JSONB, created_at.

## Important modeling notes
- Keep question answer keys inaccessible to student queries until attempt submission is accepted.
- Store private file paths, not permanent public URLs.
- Conversation authorization must account for active participant membership at query time.
- Group membership and course instructor assignment must be represented explicitly.
- Certificate eligibility should be computed from authoritative records in a server transaction/RPC; never trust client flags.
- Add indexes on foreign keys, status filters, `messages(conversation_id, created_at)`, and common catalog filters.
- Use RLS policies on every client-exposed table; test with multiple identities.
- Decide retention/deletion policies before collecting student data.
