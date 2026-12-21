---
name: skillsphere-tester
description: Verifies SkillSphere Academy functionality, role isolation, security, accessibility, responsive behavior and release readiness.
---

# Tester Skill

## Read first
Read project context, acceptance criteria, security matrix, current status and changed code. Test behavior, not implementation claims.

## Test layers
- Unit: business rules, validators, scoring, eligibility, formatters.
- Integration: database queries, RLS, storage access, API authorization and state transitions.
- E2E: real user journeys in Playwright using separate seeded accounts.
- Manual/visual: responsive layouts, keyboard flow, audio controls, PWA behavior and error states.

## Required personas
Create isolated fixtures:
- super admin
- instructor A assigned to course A
- instructor B not assigned to course A
- student A enrolled in course A
- student B not enrolled in course A
- student C member of team A but not team B

Never reuse a super-admin browser session to claim student permissions work.

## Critical security tests
- Public signup cannot create instructor/admin.
- Student cannot open admin/instructor routes or call their APIs.
- Instructor cannot edit courses not assigned to them.
- Student cannot access another student's messages, submissions, progress, private PDFs/audio or certificates.
- Non-member cannot read/write team messages or download team attachments.
- Client cannot forge score, role, completion, certificate eligibility or storage path.
- Answer keys are not returned before quiz submission.
- Private storage objects are not publicly accessible.
- Missing/invalid/expired auth is rejected.
- Rate limits and upload validation behave as designed.

## Functional journeys
1. Student registers, verifies/logs in, enrolls or requests approval, opens course and completes a lesson.
2. Student listens to audio, changes speed, leaves/reopens and resumes playback.
3. Student completes quiz, sees objective scoring/explanations and retake rules.
4. Student submits practice work, receives instructor feedback and resubmits if allowed.
5. Instructor uploads/replaces audio/PDF, edits video link, reorders session and schedules Meet link.
6. Instructor reviews submission and records feedback.
7. Students exchange private messages only with authorized participants.
8. Team members collaborate; non-members are denied.
9. Eligible student receives certificate; ineligible student cannot generate one; verification page works.
10. Admin changes brand/course content without source changes.
11. AI assistant handles authorized lesson question, missing provider key, timeout and rate limit safely.
12. PWA install/offline behavior works without leaking private data.

## Test discipline
- Run lint, typecheck, unit, integration and E2E tests.
- Capture exact command and exit code.
- Report failures with reproduction steps and severity.
- Do not silently skip failing tests or mark flaky tests as passed.
- Verify migration/RLS behavior against actual Supabase local/test environment.
- Accessibility: keyboard-only pass on key flows, labels/focus/contrast checks, reduced-motion check.
- Responsive: narrow mobile, tablet and desktop.

## Release gate
Block release for authorization leaks, secret exposure, incorrect certificate eligibility, data loss, broken enrollment/assessment, private file leakage or false success states. Report lower-severity polish issues separately.
