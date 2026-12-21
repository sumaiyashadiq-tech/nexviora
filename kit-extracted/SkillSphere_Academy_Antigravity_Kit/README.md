# SkillSphere Academy — Antigravity Agentic Development Kit

This package is an additive implementation brief for an existing, partially completed SkillSphere Academy application. It is designed to be opened/imported into the existing Antigravity workspace and used with `INITIALIZER.md`.

## Start here
1. Open the existing SkillSphere Academy project in Antigravity.
2. Extract this ZIP outside the existing source tree (or into a clearly named `project-docs/skillsphere-kit` folder).
3. Open `INITIALIZER.md` and paste its full contents as the next implementation prompt.
4. Let the agent inspect the repository and produce a plan before it edits anything.
5. Approve implementation in small, testable phases. Keep the existing app runnable after every phase.

## Package map
- `INITIALIZER.md` — master prompt and execution protocol.
- `skills/` — five focused agent skills with responsibilities, workflows and acceptance criteria.
- `specs/` — product requirements, UI system, security, data and feature specifications.
- `data/course_catalog.json` — the 21 requested courses, grouped by domain.
- `data/career_data_schema.json` — normalized schema for sourced job/company/salary data.
- `data/aptitude_blueprint.json` — domain-specific assessment blueprint and difficulty/time settings.
- `references/` — the supplied aptitude PDF and visual reference images.

## Important implementation guardrails
- This is a feature-addition kit, not permission to replace the existing app.
- Never assume the existing stack, routes, database or authentication provider. Discover them first.
- Never fabricate company hiring claims, job openings, salaries, placement rates, ratings, video availability or user metrics.
- Use source URLs, dates, location, currency, experience level and confidence for career data.
- Do not expose admin analytics or private user information to ordinary users.
- Do not claim that browser-side anti-cheat can make copying or external assistance impossible. Implement layered deterrence and honest limitations.
- The supplied PDF is the source of truth for the existing Data Analytics 100-question set. Preserve its question wording and answer explanations when importing it.
