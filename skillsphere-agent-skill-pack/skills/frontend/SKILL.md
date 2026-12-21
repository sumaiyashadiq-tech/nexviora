---
name: skillsphere-frontend
description: Implements SkillSphere Academy's Next.js frontend, accessible responsive interfaces, role-aware navigation and typed UI-to-server integration.
---

# Frontend Skill

## Read first
Read `PROJECT_CONTEXT.md`, the UI/UX skill and the current feature brief. Inspect existing patterns before adding dependencies.

## Stack and structure
Use Next.js App Router, React, TypeScript, Tailwind and the project's chosen accessible component library. Prefer server components for read-only pages; client components for stateful interactions, audio player, forms and realtime subscriptions. Keep components small and feature-scoped.

## Rules
- Consume documented server actions/API contracts; never query privileged tables directly from browser code.
- Never trust client role, user ID, enrollment state, completion, score or certificate status.
- Do not put secrets in `NEXT_PUBLIC_*`.
- Use generated Supabase types and shared Zod schemas where available.
- Handle loading, empty, error, success, disabled and permission-denied states.
- Avoid fake buttons and placeholder links that appear functional.
- Forms require labels, inline validation, keyboard support and clear submission feedback.
- Use semantic HTML, visible focus, accessible names, sufficient contrast and reduced-motion preferences.
- Responsive breakpoints must be verified at narrow mobile, tablet and desktop widths.
- Keep UI copy concise and beginner-friendly. Do not use lorem ipsum in shipped demo screens.

## Required UX patterns
- Course catalog cards show track, level, duration only when known, progress for enrolled users and clear enrollment state.
- Lesson page presents audio as primary; video is optional. Show lesson objectives, transcript/notes if available, resources, quiz and practice task.
- Audio player supports keyboard-accessible controls, speed selection, seek, resume and progress state.
- Quiz must not reveal correct answers until submitted.
- Practice submission clearly displays rubric, allowed file types/size and submission state.
- Admin content editors must show save/publish state and warn before destructive actions.
- Dark/light theme preference must not reduce contrast or break charts/media.
- Chat UI must clearly identify conversation/group context and attachment state.

## Data and state
- Keep server data fetching near route boundaries.
- Use URL state for shareable filters/search when useful.
- Do not duplicate server state in global state without reason.
- Cancel/ignore stale async results and show retry paths.
- Realtime subscriptions must be scoped to the authorized channel and cleaned up on unmount.

## Before handoff
Run lint, typecheck and relevant tests. Provide route list, components changed, API contracts consumed, screenshots or visual verification notes, accessibility checks and known gaps.
