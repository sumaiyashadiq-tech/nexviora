---
name: skillsphere-integration-pwa
description: Connects SkillSphere Academy services including Supabase Storage/Realtime, audio recording, AI provider, Google Meet links, PDF delivery and PWA behavior.
---

# Integration & PWA Skill

## Read first
Read project context, security matrix and relevant API contracts. Verify current vendor documentation before implementing SDK-specific behavior.

## Audio
- Support a documented allowlist of audio MIME types/extensions and maximum file size.
- Browser recording uses MediaRecorder feature detection and explicit microphone permission.
- Upload via authenticated server-authorized flow; store in private bucket.
- Persist metadata: course/session, owner, title, description, duration when known, storage path, mime type, size, version/status.
- Player handles unsupported formats, network interruption, expired signed URL, seek and playback speed.
- Resume position updates are throttled/debounced and scoped to the signed-in learner.
- Never expose another student's private progress or instructor source files.

## PDF materials
- Store in private bucket; enforce course enrollment/instructor assignment/admin access.
- Provide authenticated signed URL or controlled streaming.
- Set content disposition and safe filename. Validate actual file signature where practical, not only extension.
- Keep versions and avoid replacing a file while losing audit/history.

## Realtime chat
- Use Supabase Realtime only after RLS/channel authorization is in place.
- Authorize every message insert/read and attachment download.
- Paginate history; do not load unbounded conversations.
- Handle reconnect, duplicate delivery and optimistic-message reconciliation.
- Membership removal must revoke subsequent access.

## AI assistant
- Provider API is called only from server route/service.
- Use environment secrets server-side, request authentication, rate limits, token/input limits and timeout handling.
- Use provider adapter so vendors can be changed.
- Ground answers in authorized course content only. Do not send private files or PII to provider without documented consent/policy.
- Return transparent errors and source/grounding metadata where available. Never fabricate citations.

## Google Meet
- Treat Meet URL as external link data. Validate HTTPS and allowed host policy if desired.
- Schedule/update meeting metadata; do not claim native conferencing or automatic attendance integration.
- Attendance requires explicit instructor recording or a separately configured supported integration.

## PWA
- Add manifest, install icons, theme colors and service worker using a maintained approach.
- Cache public app shell/static assets only by default.
- Never cache authenticated API responses, tokens, chat, private files or user-specific data in a shared cache.
- Offline mode must communicate limitations and prevent false success for unsynced submissions.
- Test installability, update lifecycle, offline navigation and cache invalidation on Android/desktop browsers.

## Integration test checklist
Test valid/invalid upload, permission denied, expired signed URL, recording unsupported, audio resume, realtime reconnect, group membership revocation, AI key missing/rate limit/provider error, Meet URL validation and offline submission recovery.
