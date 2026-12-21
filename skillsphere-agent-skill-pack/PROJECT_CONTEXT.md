# SkillSphere Academy — Canonical Project Context

## 1. Product definition
SkillSphere Academy is a responsive, voice-first LMS for students learning non-coding professional career skills and AI literacy/tools. It includes practical assignments, trainer feedback, quizzes, live-class links, messaging and private-platform certificates.

Temporary brand: `SkillSphere Academy`. The display name and logo must be configurable by authorized super admins without code changes.

## 2. Roles
- `super_admin`: platform-wide administration, role assignment, configuration, moderation and analytics.
- `instructor`: manage assigned courses/sessions, audio/PDF/video resources, live sessions, quizzes, assignments and feedback.
- `student`: enroll, learn, submit work, chat within authorized scopes, track progress and access earned certificates.

Never accept a role from a public signup form. Public signup creates `student`. Elevated roles are assigned through a protected server-side admin workflow.

## 3. Learning tracks
Keep these separate in navigation, catalog, database category taxonomy and analytics.

### A. Non-Coding Career Paths
1 Product Management
2 Business Analysis
3 Project Coordination
4 Human Resource Management
5 Talent Acquisition / Recruitment
6 UX Research
7 Technical Writing
8 Business Development
9 Customer Success Management
10 Operations Management
11 Quality Assurance — Manual Testing
12 Market Research
13 Product Operations
14 Digital Content Strategy
15 Client Relationship Management
16 Administrative Operations

For every career course cover role introduction, actual work, daily responsibilities, skills, tools, workplace examples, career opportunities, beginner sessions, practical exercises, knowledge assessment and final practice activity. State that coding expectations vary by employer/team; do not promise every role is coding-free.

### B. AI Learning Academy
- Level 1: AI Fundamentals — AI definition/history/how it works/types, ML, DL, GenAI, AI vs ML vs Data Science, applications.
- Level 2: AI Behind the Scenes — data/training, language models, response generation, tokens/context, limitations/hallucinations, responsible AI, privacy/ethics.
- Level 3: AI Tools — writing, research, presentations, design, productivity, voice, video, documents and automation. Examples include ChatGPT, Gemini, Canva and NotebookLM. Tool content must be reviewed for current capabilities, pricing and limitations.
- Level 4: AI-Assisted Non-Coding Careers — PM, business analysis, recruitment, project coordination, content operations, research, documentation and customer support.

AI fundamentals, AI tool training, career instruction and AI-assisted workflows remain separate course tracks.

## 4. Standard course structure
Each course has:
1. Introduction
2. Learning objectives
3. Ordered sessions
4. Optional video resources (editable URLs; never fabricate)
5. Voice lectures
6. Tanglish PDF study materials
7. Quiz
8. Q&A/discussion
9. Practice lab
10. Final assessment

Each session supports title, description, objectives, order, optional YouTube URL, audio asset, PDF asset, quiz and practice task. Instructor content management must support create/edit/archive/reorder. Prefer archive/soft-delete for content already referenced by student activity.

## 5. Audio-first learning
Instructor can upload supported audio and record in-browser where supported. Store audio in private Supabase Storage buckets; persist metadata and storage object path in DB. Student player supports play/pause, seek, playback speed, resume position and completion tracking. Validate MIME type, extension, size and ownership. Browser recording must gracefully handle unsupported permissions/devices.

## 6. Live classroom
Use externally hosted Google Meet links. Store title, start/end time, instructor, course/session, meeting URL and announcement. Do not claim to host video calls. Attendance records should be explicit (instructor-marked or supported integration); do not infer attendance from clicking Join.

## 7. Chat and collaboration
Personal conversations: student-instructor/admin one-to-one. Team workspaces: groups with members, announcements, messages and attachments. Enforce membership and conversation participant authorization in RLS and server endpoints. A student must never access another student's private messages or a group they do not belong to.

## 8. AI assistant
Use a server-side provider adapter. Browser calls an authenticated app endpoint; provider secret stays server-side. Include rate limits, input size limits, abuse controls, privacy disclosure and safe error states. Ground lesson Q&A in authorized course content when possible; identify uncertainty and avoid pretending to have read unavailable files. Never expose private course files to users without access.

## 9. Assessments and practice
Quiz question types: MCQ, true/false, short answer and scenario. Auto-score objective questions; rubric/manual review for subjective answers. Track attempts, score, explanations and retakes. Do not expose answer keys before submission.
Practice tasks support text and private file submissions, rubric, trainer feedback, pass/fail and resubmission. Completion requires evidence, not a client-side click.

## 10. Tanglish materials
Course/session PDFs should use conversational Tamil-English transliteration, beginner explanations, examples, glossary, summary and practice questions. Instructor can upload/replace files. Generated or uploaded PDFs must be readable, downloadable only by authorized users and versioned where practical.

## 11. Certificates
Eligibility is computed server-side from published course rules: mandatory sessions complete, required quizzes passed, final practice assessment passed, and any configured minimum score. Generate unique certificate ID, student/course/date, academy identity and authorized issuer. Provide verification route/QR. Clearly label as issued by this private platform; no unearned accreditation claims. Revoke/replace through auditable admin action.

## 12. Dashboards/navigation
Student: Home, My Learning, Career Academy, AI Academy, Practice Lab, Voice Lectures, Live Classroom, AI Assistant, Team Workspace, Study Materials, Certificates, Profile, Help.
Instructor/admin navigation appears only after server-verified role checks.
Admin CMS controls all content and brand settings without source edits.

## 13. Recommended technical architecture
- Next.js App Router, React, TypeScript
- Tailwind CSS + shadcn/ui (or a consistent accessible component system)
- Supabase PostgreSQL, Auth, Storage, Realtime
- `@supabase/ssr` for server/browser client separation
- Zod for input validation
- React Hook Form where forms are complex
- Vitest for unit/integration tests
- Playwright for browser E2E
- Vercel or equivalent deployment

Prefer server components for data display; client components only for interactivity. Keep business logic in server-side services/use-cases, not in UI components. Use typed database-generated types.

## 14. Architectural boundaries
Suggested modules:
- `src/app` routes/layouts
- `src/components` shared UI
- `src/features/auth`
- `src/features/catalog`
- `src/features/courses`
- `src/features/learning`
- `src/features/audio`
- `src/features/assessments`
- `src/features/practice`
- `src/features/chat`
- `src/features/live`
- `src/features/certificates`
- `src/features/admin`
- `src/lib/supabase`
- `src/lib/validation`
- `src/lib/permissions`
- `src/server/services`
- `supabase/migrations`
- `supabase/seed.sql`
- `tests/unit`, `tests/integration`, `tests/e2e`

Do not force this exact tree if an existing repository has a sound structure; document deviations.

## 15. PWA
Provide manifest, icons, installability, responsive offline shell and graceful offline states. Do not cache private pages, private PDFs/audio, chat, tokens or user-specific API responses in a shared/service-worker cache. Offline support may cache only explicitly public static assets and explicitly approved public learning resources. Sync queued user submissions only with clear user consent and conflict handling.

## 16. Definition of done
A feature is done only when:
- real data flow exists (or an explicitly labeled configuration placeholder exists)
- server authorization and RLS are tested
- loading/empty/error/success states exist
- keyboard/mobile accessibility is checked
- automated tests pass
- no secret is exposed
- docs/status are updated
