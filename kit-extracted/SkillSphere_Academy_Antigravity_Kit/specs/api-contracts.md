# API Contracts — Logical contract proposal

Adapt names and transport to the existing backend; do not introduce a second API style without reason.

## Course catalogue
- `GET /api/domains`
- `GET /api/courses?domain=&search=`
- `GET /api/courses/:slug`
- `GET /api/courses/:slug/resources`
- `GET /api/courses/:slug/career-paths`
- `GET /api/courses/:slug/resume-template`
- `GET /api/courses/:slug/portfolio-guide`
- `GET /api/courses/:slug/roadmap`

## Consent and feedback
- `GET /api/policies/current`
- `POST /api/consent` — policy version and decision; authenticated where required.
- `POST /api/courses/:courseId/ratings`
- `POST /api/feedback`

## Quiz
- `POST /api/quiz/attempts` — domain/course, difficulty, mode; server returns attempt ID, timer and safe question payload.
- `GET /api/quiz/attempts/:id` — current safe state.
- `POST /api/quiz/attempts/:id/answers` — question ID and selected option; idempotent.
- `POST /api/quiz/attempts/:id/submit`
- `GET /api/quiz/attempts/:id/result` — answer explanations after completion.

## Battle
- `POST /api/battles/rooms`
- `POST /api/battles/rooms/join`
- `POST /api/battles/rooms/:id/ready`
- `POST /api/battles/rooms/:id/answer`
- `POST /api/battles/rooms/:id/reconnect`
- `GET /api/battles/rooms/:id/state`

## Assistant
- `POST /api/assistant/chat` — server-side OpenAI call with approved context.
- Optional streaming endpoint only if existing stack supports it.
- Voice transcription/speech endpoints only when product design, provider policy and consent support them.

## Admin
- `GET /api/admin/overview`
- `GET /api/admin/engagement`
- `GET /api/admin/courses/:courseId/analytics`
- `GET /api/admin/feedback`
- `GET /api/admin/audit`

Every admin endpoint requires server-side admin authorization. Every endpoint must validate input, scope data to the authenticated user and return consistent errors.
