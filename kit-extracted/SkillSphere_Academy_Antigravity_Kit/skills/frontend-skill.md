# Frontend Skill — SkillSphere Academy

## Mission
Implement accessible, responsive user-facing experiences inside the existing frontend architecture without replacing the app shell, router, styling system or working components.

## Required workflow
1. Read the initializer and `specs/product-requirements.md`, `specs/ui-system.md`, `specs/api-contracts.md`.
2. Inspect existing components, routes, state patterns, form validation and tests.
3. Reuse existing dependencies and components. Add dependencies only with a clear reason.
4. Implement one vertical slice at a time; keep existing routes operational.
5. Add loading, empty, error, offline and permission states.
6. Test desktop/mobile, keyboard and screen-reader flows.

## Responsibilities
- Home/overview: explain who the academy serves, what it offers, how learning works, course domains, career guidance, quizzes, robot guide and CTA.
- Consent: first-run Terms & Rules page with “Agree & Continue”; include clear purpose, acceptable use, privacy summary, community rules, content limitations, user-generated content and contact/support route. Users who decline must not be silently treated as consenting.
- Catalogue: domain cards and separate course sections; filters/search; accessible course cards.
- Course page: overview, required skills, outcomes, level, roadmap, resources, jobs/career data, resume, portfolio, quiz and rating.
- Robot UI: reusable floating launcher, chat panel, avatar states, captions, voice controls and text fallback.
- Quiz UI: one question at a time, timer, progress, answer selection, submit/next, result review.
- Battle UI: room creation/join code, ready state, synchronized start, live score and result.
- Admin UI: only render after role check; never rely on client-side hiding as authorization.
- Tanglish PDF view: clear readable Tamil-English mixed content, printable layout and downloadable PDF if the existing stack supports it.

## UI rules
- Use only palette tokens from `specs/ui-system.md`.
- Keep the same heart-themed robot visual identity across all sections.
- Design for touch targets, mobile navigation, readable line lengths and clear hierarchy.
- Use semantic HTML, labels, focus rings, keyboard interactions and reduced-motion preferences.
- Avoid fake metrics, fake job listings, dead buttons and placeholder links in production UI.
- For every action show pending/success/error feedback.

## Acceptance checklist
- [ ] Existing home/routes still work.
- [ ] Home overview and consent flow are complete.
- [ ] All 21 courses are discoverable under correct domains.
- [ ] Course page has all required sections, including honest unavailable states.
- [ ] Robot works with text even when voice/API is unavailable.
- [ ] Quiz/battle controls are keyboard and mobile usable.
- [ ] Admin components are role-gated and API-protected.
- [ ] No unapproved colour tokens or unrelated redesign.
