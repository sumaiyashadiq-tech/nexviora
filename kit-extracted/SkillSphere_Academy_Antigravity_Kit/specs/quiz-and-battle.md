# Quiz, Aptitude and Battle Specification

## Aptitude format
Use the supplied Data Analytics PDF as the reference for structure: MCQs, sections, one best answer, practice guidance, scoring and explanations. It includes quantitative aptitude, logical reasoning, data interpretation, verbal ability, statistics, SQL, Excel, data cleaning, dashboards and basic ML. Preserve all 100 original questions and explanations when importing.

For all other domains, create original questions tailored to the course/domain. Do not copy the Data Analytics questions into every domain. See `data/aptitude_blueprint.json`.

## Difficulty and timer
Use configurable defaults in `data/aptitude_blueprint.json`. Admin can change time limits. Clearly show the selected difficulty and total duration before start. Timer uses server timestamps.

## Randomization
Randomize question selection, order and answer options per attempt. Store a snapshot for audit/review. Avoid immediate repeats for the same learner. Two users starting at the same time must not receive the same ordered set by default.

## Integrity
Do not expose answer keys before submission. Use server-side scoring and validation. Focus-loss/copy events are only signals. Browser cannot prevent external camera, second device, screenshots or Google Lens; do not promise otherwise. Keep assistive technology usable.

## Battle scoring
Suggested transparent scoring: correct answer points + modest time bonus + completion bonus. Publish exact rules before start. Ties resolved by correct answers, then total response time, then shared tie. No pay-to-win.

## Streaks
Daily practice streaks should use a clear timezone policy and grace rules. Do not reset streaks due to server outages or verified platform errors.
