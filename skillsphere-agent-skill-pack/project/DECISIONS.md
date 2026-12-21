# Architecture Decision Log

Record approved decisions here. Do not silently overwrite prior decisions.

## ADR-001 — Initial stack
- Status: accepted
- Decision: Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 + Supabase (`@supabase/ssr`, PostgreSQL, Auth, Storage, Realtime) + Zod + Vitest + Playwright, using `npm` (`npm.cmd` on Windows PowerShell).
- Rationale: Integrated auth/database/storage/realtime with PostgreSQL RLS matches `PROJECT_CONTEXT.md`, and the project's live Supabase instance (`xnnmkccojslqdjsspbdw`) was already provisioned.

## ADR-005 — Workspace location & Git initialization
- Status: accepted
- Decision: Initialized Git at the workspace root and scaffolded the Next.js application alongside `skillsphere-agent-skill-pack/`.
- Rationale: Clean separation of application code (`src/`, `supabase/`, `tests/`) while preserving canonical project docs.

## ADR-006 — Security helper schema & pre-existing Supabase hardening
- Status: accepted
- Decision: Placed `SECURITY DEFINER` RLS helper functions (`is_super_admin`, `is_staff`, `is_course_instructor`, `is_enrolled_in_course`) inside a non-exposed `private` schema, revoked `EXECUTE` from `anon`/`authenticated` on `public` trigger functions, added a `BEFORE UPDATE` trigger guarding `profiles.role`/`status`/`points`/`streak`, and blocked direct student `SELECT` on `quiz_questions` answer keys.
- Rationale: Eliminates PostgREST RPC exposure warnings in Supabase Security Advisor (`0028`/`0029`) and closes self-privilege-escalation and answer-key leakage gaps found during repository/database audit.

## ADR-002 — Audio-first teaching
- Status: accepted
- Decision: audio is the primary lesson medium; video is optional.
- Rationale: explicit product requirement.

## ADR-003 — Private storage by default
- Status: accepted
- Decision: learner files and course materials use private storage buckets and authorization-checked signed access.
- Rationale: course enrollment and group membership define access.

## ADR-004 — Certificate scope
- Status: accepted
- Decision: certificates are issued by SkillSphere Academy as a private platform and make no external accreditation claim.
