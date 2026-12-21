# SkillSphere Academy — Multi-Agent Skill Pack

A context-preserving agent instruction pack for building the SkillSphere Academy LMS.

## What is included
- `INITIALIZER.md` — start here; gives an IDE agent the project mission and first task.
- `PROJECT_CONTEXT.md` — canonical product scope, stack, architecture, rules and decisions.
- `skills/` — orchestrator, frontend, backend, integration/PWA, UI/UX and tester skills.
- `project/` — implementation roadmap, database blueprint, security matrix and acceptance criteria.
- `templates/` — feature brief and agent handoff templates.

## Recommended stack
Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Supabase (PostgreSQL, Auth, Storage, Realtime) + Vitest + Playwright + Vercel.

Use current stable versions compatible with one another. Verify framework/API changes against official docs during implementation rather than assuming this pack freezes versions.

## Install external design intelligence
This pack contains project-specific UI/UX rules. For deeper design research, install the upstream skill rather than copying its large dataset into this pack:

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
```

Alternative collection:
```bash
npx skills add sickn33/agentic-awesome-skills --skill ui-ux-pro-max
```

Pick one source initially; avoid installing duplicate design skills that give conflicting directions.

## How to use
1. Open the project root in your IDE.
2. Give your coding agent `INITIALIZER.md` as the first instruction (or paste its contents).
3. Ensure the agent reads `PROJECT_CONTEXT.md` and all relevant skill files before editing.
4. Start with Phase 0 and Phase 1 in `project/ROADMAP.md`; do not attempt the entire LMS in one generation.
5. Keep `PROJECT_CONTEXT.md`, `project/DECISIONS.md` (create it), and `project/STATUS.md` updated after every completed milestone.
6. Assign one owner per feature. Other agents review via handoff, not simultaneous edits to the same files.

## Important
This is an agent instruction pack, not a prebuilt application. It does not claim that a backend, database, AI provider, Meet account, email service or deployment has already been configured. Agents must implement and verify each integration in the actual repository.
