# Project Status

Last updated: 2026-12-19

## Current phase
Phase 0, 1, 2, and 3 implemented & verified — Ready for Phase 4 (Quizzes & Practice Lab).

## Completed
- [x] Phase 0 & Phase 1: Next.js 16.5.3 + Supabase SSR + Auth (`/login`, `/signup`, `/forgot-password`, `/reset-password`, `/auth/callback`, `/auth/confirm`) + Proxy & Role Guards + Catalog + Seeded 63 sessions
- [x] Phase 2: Super Admin CMS (`/admin`) for brand settings, categories across 4 taxonomies, course creation/publish/draft, and course-instructor assignment
- [x] Phase 2: Instructor Studio (`/instructor/courses/[courseId]`) for course overview editing, session add/reorder/archive/restore, optional HTTPS YouTube URL validation, and pending enrollment approval/rejection
- [x] Phase 3: Private media upload API (`POST /api/cms/upload`) with MIME normalization, extension/size/PDF-signature validation, and browser `MediaRecorder` capture + fallback
- [x] Phase 3: Authenticated signed-URL delivery (`GET /api/materials/[kind]/[id]`), audio-first learner classroom (`/courses/[slug]/learn`), speed/seek/resume `AudioLecturePlayer`, `POST /api/learning/audio-progress`, Tanglish PDF viewer, and server-synced `session_progress`
- [x] Verified remote Supabase schema (`sessions.status`, `audio_progress`, `study_materials`, `audio_lectures`) is live
- [x] Verified `tsc --noEmit`, `eslint .`, `next build`, 16 unit tests, 4 Supabase RLS integration tests, and production SSR route protections

## In progress
- None (awaiting Phase 4 start)

## Remaining Gaps / Pending User Configuration
- **Authenticated multi-persona testing:** `SUPABASE_SERVICE_ROLE_KEY` is not yet set in `.env.local`, and Playwright Chromium is not installed, so authenticated student/instructor/super_admin end-to-end journeys (`tests/e2e/phase1-smoke.spec.ts` and multi-user RLS tests) have not yet been executed in a real browser.
- **Role elevation UI:** Super admins cannot yet promote a student to `instructor` or `super_admin` from the `/admin` UI (requires server-side admin role-management endpoint + `role_audit` insert).
- **Supabase Dashboard Auth:** Leaked Password Protection (`auth_leaked_password_protection`) and Redirect URLs (`/auth/callback`, `/auth/confirm`) should be confirmed in the Supabase Dashboard.
- **Not yet built (Phases 4–9):** Quizzes & question attempts, Practice Lab submissions/feedback, Live Classroom Meet & attendance, Realtime Chat & Team Workspaces, AI Assistant, Certificates & analytics, and PWA offline shell.

## Known risks
- `npm.ps1` is blocked by Windows PowerShell execution policy; use `npm.cmd` / `npx.cmd`.
- Workspace resides in OneDrive (`OneDrive\Documents\...`), which can occasionally lock `.next` or `node_modules` during background sync.

## Next action
Proceed to Phase 4 (Quizzes & Practice Lab) or configure `SUPABASE_SERVICE_ROLE_KEY` + Playwright Chromium for full multi-persona E2E verification.
