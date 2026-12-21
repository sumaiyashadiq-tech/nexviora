# Implementation Roadmap

Build incrementally as vertical slices. Do not attempt all modules in one generation.

## Phase 0 — Repository and architecture
- Inspect existing code and dependencies.
- Confirm stack/version compatibility and deployment target.
- Create status/decision log, env example, architecture notes and CI baseline.
- Define lint/typecheck/test scripts.
**Exit:** reproducible local setup and approved architecture.

## Phase 1 — Foundation and identity
- Next.js app shell, tokens, responsive sidebar/header, theme.
- Supabase SSR clients and environment validation.
- Auth flows: signup, login, logout, password reset.
- Profiles; student default role; protected role-aware layouts.
- RLS and tests for profile/role boundaries.
**Exit:** separate student/instructor/admin fixtures; unauthorized access denied.

## Phase 2 — Course catalog and CMS
- Categories, courses, course instructors, sessions, ordering.
- Admin/instructor CRUD and publish/archive.
- Seed 16 career courses and AI academy levels/categories with concise sample content.
- Enrollment and approval-required courses.
**Exit:** content can be managed without source edits; enrollment policy tested.

## Phase 3 — Learning experience and voice
- Course detail and session player.
- Audio upload/recording/player/resume/progress.
- PDF materials and optional YouTube resource.
- Lesson completion rules.
**Exit:** end-to-end voice lesson journey works with private file access.

## Phase 4 — Quiz and Practice Lab
- Question bank, quiz attempts, server scoring.
- Practice task, text/file submission, rubric, feedback and resubmission.
- Progress dashboard.
**Exit:** no client-forgeable scores or completion.

## Phase 5 — Live class and announcements
- Live session scheduling, Meet URL, reminders/announcements.
- Explicit attendance recording.
**Exit:** instructor schedule and student join experience verified.

## Phase 6 — Chat and team workspace
- Personal conversations, group creation/membership, realtime messages.
- Private attachments and membership revocation.
**Exit:** RLS isolation tests pass for non-members and unrelated students.

## Phase 7 — AI assistant
- Server-side provider adapter, lesson grounding, Tanglish response mode.
- Rate limits, consent/privacy copy, error states and usage controls.
**Exit:** secrets remain server-side; missing-key and abuse cases tested.

## Phase 8 — Certificates and analytics
- Eligibility service, certificate PDF, unique ID, verification route/QR.
- Admin/student analytics.
**Exit:** eligible/ineligible scenarios verified; private-platform status explicit.

## Phase 9 — PWA, hardening and launch
- Manifest, install icons, safe cache strategy, offline shell.
- Accessibility, performance, security, backups and monitoring.
- Full regression using separate personas.
**Exit:** release gate in Tester Skill passes.

## Suggested first sprint
Do Phase 0, then one complete thin slice: student auth → catalog → enroll → view one seeded course. Avoid building disconnected pages.
