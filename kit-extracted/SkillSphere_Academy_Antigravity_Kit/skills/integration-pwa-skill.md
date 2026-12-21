# Integration & PWA Skill — SkillSphere Academy

## Mission
Connect frontend and backend through stable contracts; integrate OpenAI assistant/voice capabilities, media resources and PWA install/offline behavior without disrupting the current deployment.

## Integration sequence
1. Inspect current API client, auth token/session handling and environment configuration.
2. Agree API schemas with backend skill; generate types if the project already uses schema generation.
3. Integrate feature-by-feature with explicit loading/error/retry states.
4. Verify CORS, cookies, CSRF, timeouts, retries and rate limits.
5. Test production build and deployment compatibility.

## OpenAI assistant
- Use official supported OpenAI APIs/SDK from server-side code only.
- API key must be environment secret; never embed it in Vite/Next public variables or source control.
- Ground answers in approved SkillSphere course catalogue and platform help content. Do not invent career openings or guarantee outcomes.
- Provide navigation actions only through explicit, allow-listed app actions. Confirm before destructive or account-changing actions.
- Use streaming responses only if supported by the current stack; support cancellation and timeouts.
- Voice: request microphone permission on explicit user action; show listening/speaking states; provide transcript/captions and stop controls. Never record in background.
- Text assistant must remain available if audio is unsupported or permission denied.
- Add rate limits, safety handling, error fallback and privacy-conscious logs.

## PWA
- Inspect current service worker and manifest before adding another.
- Configure name, short name, icons, theme/background colours using palette, start URL and display mode.
- Cache app shell and explicitly approved static course content; do not cache private API responses, quiz answer keys, admin data or authenticated user data by default.
- Provide offline status and explain which content is available offline.
- Queue only safe, idempotent actions for later sync; do not silently queue quiz submissions or battle actions where timing matters.
- Handle service-worker updates with a user-visible refresh prompt.
- Test installability, offline launch, cache invalidation and update lifecycle on supported browsers.

## Media/resource integration
- Store language, provider, title, URL, duration, level, course mapping and last checked date.
- Verify YouTube URLs and language. Never invent links or claim Tamil availability without checking.
- Embed only with privacy-conscious, responsive player behavior and fallback external link.
- Respect provider terms, copyright and user privacy.

## Acceptance checklist
- [ ] API contracts match server implementation.
- [ ] OpenAI secrets remain server-side.
- [ ] Robot text fallback always works.
- [ ] Voice permission is explicit and revocable.
- [ ] PWA works online/offline with safe cache boundaries.
- [ ] Resource links are verified and language-labelled.
