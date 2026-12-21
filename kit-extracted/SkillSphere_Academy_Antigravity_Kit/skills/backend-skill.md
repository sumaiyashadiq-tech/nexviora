# Backend Skill — SkillSphere Academy

## Mission
Build secure, validated and maintainable APIs and persistence for course content, career evidence, assessments, battle rooms, feedback and admin analytics. Preserve the current backend stack and data model where possible.

## Required workflow
- Audit current server, database, auth and API conventions before changing anything.
- Define contracts in `specs/api-contracts.md` before implementing endpoints.
- Prefer additive migrations; document rollback.
- Validate all input server-side and enforce authorization at the service/API layer.
- Use transactions for quiz submissions, room state transitions and rating writes.
- Add audit events for privileged actions; avoid sensitive payload logging.

## Core entities (adapt to existing schema)
User, Role, ConsentRecord, Domain, Course, CourseSkill, RoadmapStep, LearningResource, CareerEvidence, Employer, JobRole, ResumeTemplate, PortfolioTemplate, AptitudeQuestion, QuestionOption, QuizAttempt, QuizAnswer, BattleRoom, BattleParticipant, BattleRound, CourseRating, Feedback, AdminAuditEvent.

## Security requirements
- Role-based access control: learner, content editor (if needed), admin.
- Never trust client-provided user ID, score, role, correct answer, timer or room outcome.
- Keep OpenAI API key and other secrets server-side.
- Rate-limit auth-sensitive, assistant, quiz-start, answer-submit, invite-code and feedback endpoints.
- Store password hashes through the existing auth provider; do not implement custom crypto.
- Validate upload types/size and scan files if uploads are enabled.
- Use CSRF protection where relevant, secure cookies, output encoding and parameterized queries.
- Minimize personal data and define retention/deletion behavior.

## Career data
Use `data/career_data_schema.json`. Store provenance, location, experience band, pay basis, observed date and verification status. Distinguish verified vacancies from employer targets and historical hiring. Expire or flag stale records. Never generate salary numbers without evidence.

## Assessment engine
- Question selection, ordering, option shuffling and answer keys stay server-side.
- Persist immutable question snapshots/version IDs for attempts.
- Score on server; enforce attempt status and timing with server timestamps.
- Prevent duplicate submissions with idempotency keys or equivalent.
- Do not return answer key/explanation until the attempt is submitted, unless the mode explicitly permits practice feedback.
- Randomize per attempt and avoid immediate repeats using exposure history.

## Battle engine
- Room codes must be random, short-lived, rate-limited and non-sequential.
- Enforce one active participant identity per user per room.
- Server controls ready/start/end transitions and authoritative timer.
- Score independently for each player; resolve ties consistently.
- Handle reconnects and abandoned rooms; never trust browser clock.

## Admin analytics
- Aggregate data in authorized server queries.
- Define active user and completion metrics explicitly.
- Apply date filters and pagination.
- Protect exports; log admin access.
- Return empty datasets honestly; do not seed fake production analytics.

## Acceptance checklist
- [ ] Authorization enforced on every protected route.
- [ ] Input validation and rate limits implemented.
- [ ] Migrations reversible and tested.
- [ ] Scores/timers/roles server authoritative.
- [ ] Career claims traceable to source and date.
- [ ] No secrets or answer keys leaked to client.
- [ ] Tests cover permissions, edge cases and concurrency.
