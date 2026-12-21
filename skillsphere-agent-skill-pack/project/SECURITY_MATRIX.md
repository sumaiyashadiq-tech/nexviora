# Security and Access Matrix

RLS must enforce these rules even if UI routes are hidden. Server handlers must independently verify actor and resource relationship.

| Resource/action | Student | Instructor | Super admin |
|---|---|---|---|
| Read published catalog | Yes | Yes | Yes |
| Manage courses | No | Assigned courses only | Yes |
| Enroll self | Yes, policy-bound | No | Administrative |
| Read course lesson | Active enrollment | Assigned course | Yes |
| Upload course audio/PDF | No | Assigned course | Yes |
| Read private learning files | Enrolled course | Assigned course | Yes |
| Grade submissions | No | Assigned course | Yes |
| Read own progress | Own only | Assigned-course learner view as needed | Yes |
| Read private direct chat | Participant only | Participant only | Only with explicit audited moderation policy |
| Read team chat/files | Active member | Active member/authorized instructor | Explicit audited admin policy |
| Issue/revoke certificate | No | Only if delegated policy | Yes |
| Change user role | No | No | Yes |
| Change brand settings | No | No | Yes |

## Required protections
- Default deny; RLS enabled for every exposed table.
- Use `auth.uid()` as actor identity.
- Prevent users from updating their own role/status.
- Do not use client-controlled user IDs for ownership checks.
- Storage policies must mirror database authorization.
- Validate MIME, extension, file size and object ownership.
- Use signed URLs with short expiry for private files.
- Rate-limit AI, upload, auth-sensitive and messaging routes.
- Keep secrets in server-only environment variables.
- Audit privileged role/certificate/config changes.
- Minimize personal data; document retention and deletion.
- Avoid logging message bodies, prompts, signed URLs, tokens or private file contents.
