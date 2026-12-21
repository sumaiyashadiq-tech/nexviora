# NEXVIORA — ANTIGRAVITY MASTER IMPLEMENTATION BRIEF
## START HERE — implement safely in the existing project

You are working on an EXISTING project. This is an enhancement and repair task, NOT a rebuild.
The existing codebase, current course catalogue, domains, quizzes, aptitude questions, front-end
skills, back-end skills, routes, database records, APIs, and all previously supplied project
requirements are the source of truth.

## 0. Non-negotiable preservation rules

1. First inspect the complete repository, package scripts, architecture, routes, database schema,
   environment-variable names, auth implementation, course/domain data, quiz/aptitude data,
   existing UI components, and all prior project prompts/specifications available in the repo.
2. Before editing, create a git branch or a complete backup/restore point. Record the current
   working state and run the existing build/tests. Do not overwrite the only copy.
3. Do NOT delete, rename, replace, simplify, regenerate, or silently alter existing courses,
   domains, course modules, front-end skills, back-end skills, quizzes, aptitude questions,
   question explanations, progress records, user records, or existing working features.
4. Do not invent a replacement course catalogue. Preserve every existing item and its current
   order, metadata, relationships, IDs, and content unless a specific migration is essential.
5. Make additive, minimal, backwards-compatible changes. Keep existing APIs and data contracts
   working. If a change could affect existing behaviour or data, stop and explain the risk before
   applying it.
6. Do not claim a feature works until it has been implemented and tested end-to-end. No fake
   success messages, dead buttons, placeholder login, hard-coded OTP, simulated email delivery,
   or decorative controls that do nothing.
7. If required credentials, OAuth client IDs, SMS provider credentials, email provider credentials,
   or AI/TTS credentials are missing, implement the integration safely, document exactly which
   environment variables must be configured, and mark the feature as awaiting credentials. Never
   fabricate credentials or expose secrets in client-side code.
8. Keep secrets server-side. Add/update `.env.example` with variable names and safe placeholders
   only. Never put real secrets in the repository or ZIP.

## 1. Brand identity: NEXVIORA

Use the exact brand spelling everywhere: **Nexviora**.
The uploaded penguin logo is a visual reference for the brand mascot. The reference image currently
contains a different/misspelled wordmark. Do not copy that misspelling into the product. Recreate
or adapt the penguin mascot and place the exact text “Nexviora” beside it. Preserve the friendly,
curious, intelligent learning-companion feel.

Header / brand lockup:
- Penguin mascot first.
- “Nexviora” wordmark immediately to its right.
- Use a clean, rounded, professional typeface consistent with the supplied logo reference.
- The logo and name must remain legible in desktop, tablet, and mobile layouts.
- Use the supplied logo image as a reference asset; do not use it as a replacement for the exact
  brand text if the text in the reference is misspelled.
- Provide meaningful alt text for the logo.

## 2. Supplied visual references and theme system

Use the attached images in `assets/` as design references.

### Dark theme — primary blue-grey palette
- Deep navy: `#1C2839`
- Dark slate: `#2D3D52`
- Slate blue: `#415169`
- Muted blue-grey: `#5E6D88`

Suggested semantic mapping:
- app background: `#1C2839`
- primary surfaces/cards: `#2D3D52`
- secondary surfaces: `#415169`
- muted accents, borders, selected states: `#5E6D88`
- text: accessible near-white
- ensure adequate contrast for text, controls, focus rings, and disabled states.

### Light theme — classic neutral reference
Use the second reference image as visual direction: clean whites, warm off-whites, soft greys,
subtle shadows, and dark readable text. The reference labels include Super White, Chantilly Lace,
White Dove, Swiss Coffee, Dove Wing, Drift of Mist, Alabaster, and On the Rocks.
Do not claim exact paint-brand HEX values from the image; derive a restrained neutral UI palette
and centralize the chosen tokens.

### Theme implementation
- Add a persistent Light / Dark / System theme selector.
- Dark mode uses the blue-grey palette above.
- Light mode uses a white/off-white neutral palette.
- Theme changes must apply consistently to all pages, forms, dialogs, navigation, cards, course
  pages, quiz screens, chatbot, onboarding, and authentication screens.
- Persist the user's selection using the project's existing preferences mechanism or a safe
  local preference fallback.
- Avoid hard-coded colours in components; use centralized design tokens/CSS variables.
- Respect system preference on first visit if System is selected.
- Check contrast and visible focus states in both themes.

## 3. Authentication: repair and complete the existing flows

Audit the current login, sign-up, session, password reset, and provider integrations before changing
anything. Preserve the existing user database and password hashing approach. Do not reset user data.

Required user-facing options:
1. Email + password sign-in.
2. Email + password sign-up.
3. Continue with Google.
4. Continue with Microsoft.
5. Continue with phone number / SMS OTP.
6. Forgot password / reset password.

Requirements:
- All controls must be functional and connected to real backend endpoints/providers.
- Validate email format, password requirements, phone number format, OTP expiry, and rate limits.
- Show clear loading, success, validation, and error states.
- Prevent duplicate submissions and protect against brute force / OTP abuse.
- Use secure, short-lived, single-use OTPs. Never hard-code OTPs or log OTPs/passwords.
- Password reset must send a real reset link/token to the account email using a configured email
  provider. Tokens must be random, expiring, single-use, and stored securely (hashed where suitable).
- Google OAuth: use the official OAuth/OIDC flow, validate state/nonce and ID tokens on the server,
  and handle callback/error/cancel cases.
- Microsoft OAuth: use the official Microsoft identity platform / OIDC flow, validate tokens on
  the server, and handle callback/error/cancel cases.
- Phone login: integrate a real SMS OTP provider supported by the project's stack and region.
  Do not show “OTP sent” unless the provider confirms delivery/acceptance.
- Email delivery: integrate with the existing provider if present. Otherwise choose a suitable
  provider only after inspecting the project stack and document setup. Do not silently change
  providers if one is already configured.
- Link identities safely. Do not automatically merge accounts solely because an unverified email
  string matches.
- Preserve existing sessions where possible and avoid breaking current users.
- Configure allowed callback URLs, redirect URLs, authorized origins, and production HTTPS
  requirements in a setup guide.
- If credentials are absent, provide a truthful “configuration required” state and setup steps.
- Never collect or request secrets in chat or commit them to source control.

Acceptance tests:
- Existing registered user can sign in with valid credentials.
- Invalid credentials show a useful error without exposing whether an account exists unnecessarily.
- Sign-up creates a user safely and prevents duplicate accounts.
- Forgot-password sends a real email in a configured environment; reset link works once and expires.
- Google and Microsoft sign-in complete their real callback flows when credentials are configured.
- Phone OTP is delivered and verified when SMS credentials are configured.
- Refreshing a signed-in page preserves a valid session; sign-out invalidates it.
- All flows work on mobile and desktop.

## 4. First-login onboarding and AI guide

After a user's first successful sign-in, show a short language choice:
- Tamil
- Tanglish (Tamil written using English letters)
- English

Save the choice in the user's profile/preferences and allow changing it later in Settings.

Then launch a friendly AI learning guide with a female-voiced assistant. The assistant should:
- Explain what Nexviora is and what the learner can do in it.
- Give first-time guidance only; do not repeatedly interrupt returning users.
- Guide users step by step to the dashboard, domains, courses, lessons, videos, quizzes,
  aptitude practice, progress, and help/chat areas.
- Give contextual instructions such as “Tap Courses to explore a learning path”.
- Visually highlight the relevant UI element with a tasteful animated spotlight/pulse and tooltip.
- Provide Next, Back, Skip, Replay, and Finish controls.
- Never trap keyboard/screen-reader users in the tour.
- Work on mobile layouts and adapt the highlighted target to responsive navigation.
- Include captions / text transcript for all spoken guidance.
- Provide a mute / replay control and respect reduced-motion settings.
- Ask permission before playing audio. Do not autoplay loud speech unexpectedly.
- If the user skips the tour, make it available from Help / Settings.

The guide's language must follow the saved choice:
- Tamil: natural, clear Tamil.
- Tanglish: conversational Tamil in Latin script.
- English: clear, simple English.

Use a female-sounding TTS voice where the selected TTS provider supports voice selection. Do not claim
a specific gender if the provider does not guarantee it. Keep all TTS credentials on the server.
If no TTS provider is configured, keep text guidance functional and show a clear setup requirement.

## 5. AI robot-girl learning companion

Create a consistent, friendly robot-girl learning companion based on the project's existing visual
style. It should feel professional, welcoming, and suitable for an education platform, not childish
or distracting.

The companion should be available as:
- A compact floating assistant launcher on relevant pages.
- An expandable chat panel.
- A course-specific “Explain this course” action.
- A voice playback control for course explanations.
- A contextual help action.

Chat requirements:
- Use the existing AI/backend architecture if one exists.
- Ground answers in the actual course/domain/lesson/quiz content stored in this project.
- If the answer is not in the available course content, say so and distinguish general AI guidance
  from official course material.
- Never invent course availability, video links, certificates, internships, placements, or outcomes.
- Keep conversation context scoped appropriately and protect user data.
- Provide loading, error, retry, and stop-generation states.
- Support Tamil, Tanglish, and English based on user preference, with an easy per-chat language switch.
- Include keyboard accessibility and mobile-friendly layout.

Voice and course explanations:
- Add a play button to course cards/details or the relevant course page.
- On click, the assistant explains the complete available course outline: what it is, prerequisites,
  skills covered, modules, practical work, quizzes, aptitude links, and next steps — but only where
  those details exist in the actual project data.
- Use a female-sounding TTS voice if supported by the configured provider.
- Explain in the selected language. Tanglish should sound conversational, not like formal written
  Tamil transliterated mechanically.
- Include pause/resume, replay, stop, playback progress, and captions/transcript.
- Do not play audio until the user presses Play, except for the explicitly consented onboarding
  guide.
- If a course has no Tamil YouTube video, the AI may explain the course in Tamil/Tanglish through
  TTS; do not fabricate a YouTube video.

## 6. Courses, domains, skills, quizzes, aptitude and internships

This section is a preservation requirement, not permission to replace content.

- Keep every existing course and domain exactly as currently stored.
- Keep all previously supplied front-end and back-end skills and their descriptions.
- Keep all quizzes, aptitude question sets, answers, explanations, difficulty levels, scoring rules,
  and result details.
- Keep existing internship content and workflows.
- Make all existing content discoverable with reliable search/filter/navigation.
- Verify that each course opens and its modules/lessons load correctly.
- Verify that quiz and aptitude controls are clickable, answer selection works, submission works,
  scoring works, and results render correctly.
- Do not randomize the actual course or domain catalogue. If random question practice is already
  intended, randomize questions only according to the existing rules and preserve reproducible
  scoring/answer validation.
- If the existing project includes course progress, continue tracking it without resetting records.
- Make empty states, loading states, and errors clear and actionable.

## 7. YouTube and learning video integration

Audit why the current YouTube videos are not appearing/embedding.

- Preserve existing video URLs and course-to-video relationships.
- Support standard YouTube watch URLs, youtu.be links, and existing embed URLs.
- Parse and validate video IDs safely; reject unrelated or malformed URLs.
- Use the official YouTube embed format and an accessible responsive 16:9 player.
- Handle private, deleted, region-restricted, age-restricted, and embedding-disabled videos with a
  useful fallback message and an “Open on YouTube” link where appropriate.
- Do not bypass YouTube restrictions or scrape videos.
- Check Content Security Policy, iframe permissions, referrer policy, mixed-content restrictions,
  and any framework-specific embed configuration.
- Do not replace a missing video with an unrelated video.
- Add tests for URL parsing and embed rendering.

## 8. UI/UX quality

- Create a polished, consistent, responsive education-platform interface.
- Use the supplied penguin mascot and Nexviora wordmark in the header/login/onboarding where suitable.
- Keep spacing, typography, buttons, cards, navigation, icons, forms, and motion consistent.
- Make every visible button, tab, card action, dropdown, and navigation item work.
- Add skeleton/loading, empty, success, and error states.
- Ensure keyboard navigation, semantic labels, focus visibility, screen-reader names, and contrast.
- Avoid excessive animation; respect reduced-motion settings.
- Test small mobile screens, tablet, laptop, and wide desktop.
- The design must look correct in both supplied themes.

## 9. Security, privacy and reliability

- Validate all untrusted input on the server.
- Apply authorization checks to protected APIs and user-specific records.
- Protect auth routes against CSRF, XSS, injection, replay, brute-force and rate-limit abuse as
  appropriate to the stack.
- Do not expose API keys, OAuth secrets, SMS credentials, email credentials, or AI provider keys.
- Do not log passwords, OTPs, reset tokens, access tokens, or sensitive personal data.
- Use secure cookies/session settings appropriate to production.
- Add safe error handling; never display raw stack traces to users.
- Do not send messages or emails to real recipients in development/test environments. Use a
  sandbox/test provider until explicitly configured for production.
- Follow applicable privacy and consent requirements for voice, analytics, and communications.

## 10. Implementation workflow — START

Perform work in this order:

PHASE A — DISCOVERY (no destructive edits)
1. Inspect repository structure and project instructions.
2. Identify framework, runtime, package manager, database, auth provider, deployment target.
3. Inventory all current routes, pages, components, API endpoints, data models, course/domain
   records, skills, quizzes, aptitude questions, videos, internships and existing prompts.
4. Identify broken controls and reproduce each issue.
5. Run existing lint, type-check, tests and build. Record baseline results.
6. Create `IMPLEMENTATION_PLAN.md` with findings, risks, and minimal change plan.
7. If previous project prompts or source data are missing, do not guess. Ask for the missing source.

PHASE B — SAFE FOUNDATION
1. Create a backup/branch.
2. Define theme tokens and brand lockup.
3. Add responsive theme switching without changing business logic.
4. Add or repair tests around existing behaviour before modifying core flows.

PHASE C — FUNCTIONAL REPAIRS
1. Repair current email/password auth.
2. Implement password reset and real email delivery.
3. Implement/configure Google OAuth.
4. Implement/configure Microsoft OAuth.
5. Implement/configure phone OTP via a real SMS provider.
6. Repair YouTube URL parsing and responsive embeds.
7. Verify all existing course, domain, skill, quiz and aptitude flows.

PHASE D — AI EXPERIENCE
1. Add first-login language selection.
2. Add accessible, skippable guided onboarding with contextual UI highlights.
3. Add AI chat grounded in existing course data.
4. Add course explanation and opt-in female-sounding TTS where provider supports it.
5. Add captions, replay, pause, stop and language controls.

PHASE E — REGRESSION AND DELIVERY
1. Run formatter, lint, type-check, unit/integration tests and production build.
2. Test all authentication flows with provider sandbox/test credentials.
3. Test all existing routes and data; verify no catalogue or user data was lost.
4. Test light/dark theme on all key pages.
5. Test YouTube embeds and unavailable-video fallbacks.
6. Test onboarding and AI assistant in Tamil, Tanglish and English.
7. Test keyboard navigation, mobile responsiveness, contrast and reduced motion.
8. Review security, secrets, logs, rate limits and authorization.
9. Provide a change summary, files changed, setup steps, environment variables required, tests run,
   test results, known limitations and rollback instructions.
10. Do not mark unfinished provider setup as complete.

## 11. Required final deliverables from Antigravity

- Working changes in the existing project, not a new disconnected demo.
- `IMPLEMENTATION_PLAN.md`
- `IMPLEMENTATION_REPORT.md`
- Updated `.env.example` with placeholders only.
- Database migrations, if genuinely required, with rollback instructions.
- Tests for auth, password reset, OAuth callbacks, OTP verification, YouTube embeds, theme switching,
  onboarding, and preserved course/quiz functionality.
- Setup documentation for Google, Microsoft, email, SMS, AI and TTS providers.
- A list of any credentials/configuration the project owner must add privately.
- A clear list of features that are implemented, tested, awaiting credentials, or blocked.

## 12. Definition of done

The task is done only when:
- Existing project functionality and all existing learning content are preserved.
- No existing course/domain/skill/quiz/aptitude data has been silently removed or replaced.
- Nexviora branding and the supplied theme direction are applied consistently.
- Email/password, forgot-password, Google, Microsoft and phone OTP flows work end-to-end when
  their real provider credentials are configured.
- YouTube videos render when embedding is allowed and fail gracefully otherwise.
- Onboarding language selection and guided UI tour work.
- AI chat and course voice explanations work with configured services and remain honest when
  content/configuration is unavailable.
- All key controls work; no dead buttons.
- Build/tests pass, or every failure is explicitly documented with evidence.
- Rollback is possible.

IMPORTANT: Do not start by redesigning or replacing the project. Start with repository discovery,
baseline tests, a preservation inventory, and a safe implementation plan. Then make additive changes.
