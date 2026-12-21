---
name: skillsphere-backend
description: Designs and implements SkillSphere Academy's Supabase/PostgreSQL backend, secure APIs, authorization, data model and business rules.
---

# Backend Skill

## Read first
Read `PROJECT_CONTEXT.md`, `project/DATABASE_BLUEPRINT.md`, `project/SECURITY_MATRIX.md` and the feature brief.

## Core principles
- PostgreSQL is the source of truth for roles, enrollment, progress, quiz attempts, assignment outcomes and certificate eligibility.
- Use migrations for every schema/policy change. Never rely on manual dashboard-only schema edits.
- Enable RLS on every table exposed through Supabase client APIs.
- Use least privilege. Service-role key is server-only and only used where justified.
- Use server-side checks even when RLS exists; RLS is defense in depth, not a substitute for business validation.
- Validate all inputs with Zod or equivalent; normalize and constrain user input.
- Use transactions/RPC for multi-row state transitions that must be atomic.
- Add indexes for foreign keys, common filters and message timelines.
- Soft-delete/archive referenced learning content rather than breaking historical progress.

## Authentication and roles
- Public signup creates student profiles only.
- Role elevation is admin-only and audited.
- Derive actor identity from verified session, never request body.
- Protect server actions/API routes and verify course assignment, group membership and conversation participants.
- Reject unauthorized access with consistent 401/403 behavior without leaking whether private resources exist.

## Required domain logic
- Enrollment policy including approval-required courses.
- Session completion rules based on actual required activity.
- Quiz attempt lifecycle and objective scoring on server.
- Practice submission and instructor feedback lifecycle.
- Certificate eligibility recomputed server-side from authoritative records.
- Audio/PDF access through private storage and short-lived signed URLs or authenticated proxy.
- Live attendance is explicitly recorded, not inferred from join clicks.
- Chat access checks participant or current group membership for every read/write/attachment.

## Data integrity
- Use UUID primary keys, timestamptz, created_at/updated_at, explicit status enums/check constraints where appropriate.
- Add unique constraints for enrollment pairs, certificate IDs, group membership pairs and quiz attempt numbering.
- Store storage object paths, not public URLs, for private files.
- Keep audit events for role changes, certificate issue/revoke and sensitive admin actions.
- Avoid storing AI prompts/responses longer than product policy requires; document retention and consent.

## API design
- Define request/response schemas and error codes before frontend implementation.
- Use pagination for messages, submissions and analytics.
- Rate-limit login-adjacent, AI, uploads and messaging endpoints as appropriate.
- Avoid N+1 queries; select only required columns.
- Do not expose answer keys or private metadata before allowed workflow stage.

## Database changes
For every migration: include forward SQL, indexes, RLS policies, grants, seed changes if required, and a rollback note. Test policies with student A, student B, instructor and super admin fixtures.

## Handoff
Report migration names, schema changes, RLS test matrix, API routes/contracts, data assumptions, test commands/results and any required Supabase configuration.
