# Platform Acceptance Criteria

A milestone is accepted only when the relevant checks are executed and recorded.

## Identity
- Signup creates student only.
- Login/logout/password reset work.
- Protected routes and server APIs reject unauthorized roles.
- Role changes are audited and cannot be self-assigned.

## Courses
- Admin creates/edits/publishes/archives category, course and ordered sessions.
- Instructor can manage only assigned courses.
- Student sees published courses and enrolls/requests approval according to policy.
- Course pages show introduction, objectives, sessions, optional video, audio, PDF, quiz and practice.

## Audio and materials
- Instructor uploads and previews supported audio.
- Student can play/pause/seek/change speed/resume.
- Unauthorized user cannot download private audio/PDF.
- Upload constraints and error cases are tested.

## Assessments and practice
- Objective quiz scoring occurs server-side.
- Answer keys are not exposed before submission.
- Attempt limits and retakes are enforced.
- Practice submission, trainer feedback and resubmission work.
- Client cannot forge pass/fail or completion.

## Communication and live
- Personal chat is participant-only.
- Team workspace is active-member-only.
- Attachment access follows conversation/group membership.
- Meet links and schedule are editable; attendance is explicitly recorded.

## AI
- Provider key is server-side only.
- Rate limit, missing key, timeout and provider error are handled.
- Lesson grounding uses only authorized content.
- Uncertainty is communicated.

## Certificates
- Server verifies all completion conditions.
- Ineligible student cannot issue/download certificate.
- Certificate ID and verification route work.
- Certificate explicitly states private-platform issuance.

## PWA and UX
- Responsive mobile/tablet/desktop.
- Keyboard and screen-reader labels for primary flows.
- Theme switching works.
- Offline shell does not expose private data.
- No fake buttons or invented demo metrics.
