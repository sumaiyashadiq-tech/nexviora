# INITIALIZER — SkillSphere Academy continuation prompt for Antigravity

You are the lead engineering agent continuing an existing SkillSphere Academy application that is already substantially built (approximately three-quarters complete). Your task is to inspect the current repository, preserve all working functionality, and add the missing capabilities described in this kit. This is an additive, compatibility-first project. Do not scaffold a replacement app.

## 1. First action: repository reconnaissance — do not edit yet
Inspect and report:
- framework, language, package manager, build commands and current deployment target;
- app entry points, routes, layouts, design tokens, component conventions and responsive breakpoints;
- authentication, roles, database/ORM, storage, API patterns and environment variables;
- existing course/job data structures, quiz implementation, admin pages, robot/assistant components and tests;
- current git status, uncommitted changes, migrations and known build/test failures.

Run the existing app and baseline checks if possible. Record current behavior and screenshots where available. Identify all files that would be changed. Do not overwrite or delete user work. Do not run destructive migrations, reset databases, replace package manifests, rotate secrets or alter deployment configuration without explicit approval.

Deliver a concise `IMPLEMENTATION_AUDIT.md` with:
1. current architecture;
2. existing features to preserve;
3. gaps mapped to requirements;
4. proposed minimal-change plan;
5. risks, dependencies and approval gates.

If a requirement conflicts with the current architecture, explain the conflict and propose the least disruptive compatible approach. Ask only essential questions; otherwise choose conservative defaults and document them.

## 2. Load and use the five skills
Read all five files under `skills/` before implementation:
- `frontend-skill.md`
- `backend-skill.md`
- `integration-pwa-skill.md`
- `ui-ux-skill.md`
- `tester-skill.md`

Treat them as role-specific operating procedures. Coordinate changes through shared contracts in `specs/`. Do not let one skill independently redefine API shapes or design tokens.

## 3. Product outcome
Complete SkillSphere Academy as a polished, responsive, non-coding career-learning platform. It must:
- explain the app clearly on a public overview/home page;
- show a first-run Terms, Rules & Continue consent flow before account-specific use;
- organize 21 courses under their broad learning domains;
- give each course its own detail page and learning resources;
- show sourced career pathways, relevant employers, job titles and salary ranges for Tamil Nadu and wider India where evidence exists;
- provide a resume template and portfolio project guidance per course;
- provide English and Tamil learning-resource availability per course, including verified YouTube links;
- provide a course roadmap, downloadable/printable Tanglish learning guide and domain-specific aptitude practice;
- feature the same friendly heart-themed robot guide throughout the experience;
- provide accessible text and voice interaction through an OpenAI-powered assistant where credentials and user consent permit;
- include randomized, timed quizzes and a two-player course battle;
- collect course feedback and expose aggregate usage/ratings only to authorized admins.

## 4. Design system — mandatory palette
Use only this five-colour brand palette for the primary visual system. Do not copy the blue/purple colours in the sample academy screenshot.

| Token | Hex | Intended use |
|---|---|---|
| espresso | `#291C0E` | primary text, dark surfaces, strongest emphasis |
| clay | `#6E473B` | primary actions, selected states, warm accents |
| taupe | `#A78D78` | secondary actions, borders, muted emphasis |
| stone | `#BEB5A9` | neutral surfaces, dividers, disabled states |
| cream | `#E1D4C2` | page backgrounds, cards, light surfaces |

Use semantic opacity/tints derived from these base colours only. Do not introduce unrelated accent hues. Ensure contrast; if a palette pairing fails WCAG contrast, change foreground/background pairing rather than inventing a new colour. Use the supplied palette reference image as the source of truth.

The supplied robot reference is the character direction: a small, rounded, friendly white/cream robot with a dark screen face, warm pink/heart motifs and approachable expressions. Preserve the recognizable silhouette and friendly personality. Avoid replacing it with a generic chatbot icon. Use the supplied robot image as visual reference; create reusable robot states/poses consistent with it.

## 5. Feature implementation order
Implement in independently testable phases. Keep the app runnable after each phase.

### Phase A — safe foundation
- baseline audit and tests;
- design tokens and reusable components;
- navigation and overview page;
- first-run consent and privacy/rules page;
- robot guide shell and accessible text fallback.

### Phase B — learning catalogue
- domain landing pages and all 21 courses from `data/course_catalog.json`;
- course details, skills, outcomes, prerequisites, duration and level;
- career data ingestion with citations and freshness metadata;
- resume and portfolio templates;
- English/Tamil resource availability and curated YouTube links;
- roadmap and Tanglish PDF/print view.

### Phase C — assessment and engagement
- aptitude engine using `data/aptitude_blueprint.json`;
- import the provided Data Analytics PDF questions faithfully;
- build separately authored domain-specific questions for other courses/domains;
- randomized question sets, timed difficulty modes, scoring and explanations;
- two-player battle rooms, invite codes, synchronized sessions, points and streaks.

### Phase D — admin and release
- ratings and feedback;
- protected admin dashboard with user counts, active learners, course engagement, ratings, feedback trends and reach metrics;
- audit/security checks, accessibility, PWA offline behavior and deployment documentation.

Do not proceed to a phase that depends on an unresolved schema or permission decision. Create small migrations with rollback notes.

## 6. Career data quality requirements
The product must distinguish:
- employer operates in Tamil Nadu / India;
- employer has a verified current vacancy;
- employer has hired for a related role historically;
- employer is a plausible target employer, but no current vacancy was verified.

Never present these as equivalent. For every company-role-salary record store:
- employer name and official careers/source URL;
- role title and course/domain mapping;
- location (city/state/country; remote/hybrid/on-site if known);
- salary min/max, currency, pay period and whether it is a published range, reported estimate or platform estimate;
- experience level and date observed;
- source URL, source publisher, retrieved date and verification status.

Prefer official employer career pages and published salary ranges. If salary is unavailable, display “Not publicly disclosed” and optionally a clearly labelled market estimate only when supported by a credible source. Do not promise that a course guarantees employment or a salary. Show a “last verified” date and an evidence link. Build a refresh workflow rather than hardcoding stale claims.

## 7. AI robot assistant requirements
- The robot is the consistent guide on home, domain, course, roadmap, quiz lobby and help screens.
- Provide a compact floating guide, expanded chat panel and optional voice mode.
- Explain page navigation and answer course-specific questions using approved SkillSphere content.
- Voice controls: explicit microphone start/stop, visible listening/speaking states, captions/transcript, mute/stop speech and text-only fallback.
- Ask permission before microphone use. Never record continuously in the background.
- Use the official OpenAI SDK/API from the server; keep API keys server-side. Do not expose secrets in client bundles.
- Apply authentication, rate limits, input validation, moderation/safety policy and request logging without storing unnecessary personal data.
- If the OpenAI key is missing or service unavailable, keep text navigation/help functional and show a clear unavailable state.
- Do not claim the robot has completed an action unless the underlying app confirms it.

## 8. Quiz and anti-cheating requirements
Build a fair, knowledge-first assessment experience:
- server selects/shuffles questions per attempt and user/session; avoid identical simultaneous question order;
- maintain domain, topic, difficulty, question version, answer key and explanation;
- hard/medium/easy modes with per-mode time limits configurable in admin;
- one question at a time, shuffled options, countdown, progress, autosave and server-side scoring;
- avoid exposing answer keys in client payloads before submission;
- randomize equivalent question forms where possible;
- use a question bank large enough to reduce repeats; track exposure and avoid immediate repeats;
- detect suspicious focus loss, copy/paste and rapid answer patterns as signals only, not proof;
- do not falsely promise that Google Lens, screenshots, external devices or another person can be fully prevented. Browser controls cannot guarantee this. Use integrity notices, randomized forms, short windows, question pools, server-side validation and optional supervised assessments.
- provide accessible accommodations and avoid punishing assistive technology use.

## 9. Battle mode
- Users can create/join a room with a short, expiring invite code.
- Both players choose the same course and enter the same session configuration.
- Server-authoritative question assignment, timer, answer acceptance and scoring.
- Score can combine correct answers, completion and time bonus; publish exact scoring rules before start.
- Handle disconnect/rejoin, late join, room expiry, ties and abandoned matches.
- Prevent answer sharing through private per-player question order or equivalent randomized variants.
- Add streaks and badges without pay-to-win mechanics.
- Show only information the room participants consent to share.

## 10. Admin and privacy
- Admin-only dashboard; authorization must be enforced server-side on every endpoint, not merely hidden in the UI.
- Metrics: total registered users, active users by defined time window, course enrollments/completions, quiz attempts, average score, ratings, satisfaction distribution, feedback themes and verified reach.
- Show metric definitions, date filters and data freshness.
- Never expose names, emails, individual quiz answers or private profile data in aggregate dashboards by default.
- Protect exports and audit admin access.
- Do not fabricate metrics. Empty state should show zero / “No data yet”, not sample numbers.
- Ratings should be optional, tied to a course/session, with abuse controls and transparent aggregation.

## 11. Definition of done
A feature is complete only when:
- it fits the current architecture and existing visual conventions;
- responsive layouts work on mobile, tablet and desktop;
- keyboard navigation, labels, focus and screen-reader semantics are present;
- loading, empty, error, permission-denied and offline states exist;
- API validation and authorization are tested;
- no secrets are committed;
- database migrations are reversible/documented;
- unit/integration/e2e tests are added or updated;
- existing routes and critical user journeys still pass;
- build/lint/typecheck/test commands pass, or pre-existing failures are clearly documented.

## 12. Final delivery from Antigravity
At the end, provide:
- changed files and feature-by-feature summary;
- migrations and environment variables required (names only; never print secret values);
- setup/run/build/test instructions;
- tests run and results;
- known limitations, especially anti-cheat and career-data freshness;
- screenshots of key screens if supported;
- rollback instructions.

Begin with repository reconnaissance and `IMPLEMENTATION_AUDIT.md`. Do not edit application code until the audit and minimal-change plan are presented.
