# Tester Skill — SkillSphere Academy

## Mission
Protect the existing application while verifying every new feature, security boundary and user journey. Test behavior, not just whether pages render.

## Baseline and regression
- Capture baseline build/lint/typecheck/test results before edits.
- Maintain a regression list of existing routes and critical flows.
- Run targeted tests after each phase and full regression before delivery.
- Report pre-existing failures separately from introduced failures.

## Test layers
1. Unit: domain logic, validation, scoring, question selection, streak calculation, salary formatting.
2. Integration: API/database/auth/role enforcement, quiz lifecycle, battle lifecycle, rating aggregation.
3. E2E: consent, browse domains, course details, resource navigation, resume/portfolio, quiz, battle, rating, admin.
4. Accessibility: keyboard, focus, labels, screen-reader semantics, contrast, reduced motion.
5. Responsive: small mobile, large mobile, tablet, desktop.
6. PWA: install, offline shell, safe cache, update lifecycle.
7. Security: authorization bypass, IDOR, answer-key leakage, client score tampering, rate limits, XSS, CSRF where relevant.
8. Reliability: network interruption, API timeout, duplicate submit, refresh mid-quiz, reconnect battle.

## Critical scenarios
- Existing users and existing routes remain functional after upgrade.
- Consent is recorded with policy version and timestamp; decline does not grant consent.
- Learner cannot call admin APIs or view other users' private data.
- User A and User B receive independently shuffled quiz attempts.
- Question answer key is absent from pre-submit API responses.
- Server rejects expired attempts and duplicate submissions.
- Quiz timer is based on server timestamps.
- Two battle participants see same course/session but cannot trivially share identical ordered answers.
- Battle reconnect does not duplicate points.
- Course rating cannot be submitted repeatedly beyond policy.
- Dashboard counts match database fixtures and show honest zero states.
- OpenAI key is never present in client assets or logs.
- Robot text help works when voice permission is denied.
- Offline cache contains no private quiz/admin payloads.

## Anti-cheat test philosophy
Treat browser signals as indicators, not proof. Test that the system discourages casual copying and validates attempts server-side. Do not claim prevention of external cameras, another device, screenshots or Google Lens. Never penalize screen readers or approved assistive technology.

## Release gate
No release if there are critical/high security defects, data loss, broken existing core flows, leaked secrets, incorrect scoring, exposed admin data or unreviewed destructive migrations. Provide reproducible steps, expected/actual result, severity and evidence for each bug.
