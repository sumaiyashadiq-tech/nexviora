# Product Requirements — SkillSphere Academy

## Product purpose
A non-coding career and AI learning academy that helps learners discover practical courses, understand required skills, follow structured roadmaps, practice aptitude and connect learning to realistic career paths.

## Primary user types
- Visitor: explore overview and course catalogue.
- Learner: consent, sign in, learn, practice, build resume/portfolio, rate courses and join battles.
- Admin: view protected aggregate usage/engagement/feedback metrics and manage content.
- Optional content editor: maintain course/resources/career evidence, if existing auth architecture supports it.

## Required screens
1. Public overview/home page.
2. First-run Terms, Rules & Continue.
3. Domain catalogue.
4. Course detail for every course.
5. Career opportunities and evidence details.
6. Resume template and portfolio guide.
7. English/Tamil video resources.
8. Roadmap and Tanglish guide.
9. Aptitude quiz setup, play and results.
10. Battle lobby, room, live session and result.
11. Robot assistant/chat/voice.
12. Learner profile/progress/streak.
13. Admin-only analytics and feedback.

## Per-course content
- course title, domain, description, audience, level, prerequisites, estimated duration;
- learning outcomes and required skills;
- module/lesson outline and roadmap;
- verified resources with English/Tamil availability state;
- relevant roles, employers, location and salary evidence;
- resume format/sample bullet guidance;
- portfolio project ideas and evidence checklist;
- domain-specific aptitude blueprint and practice quiz;
- Tanglish course guide and completion next steps.

## Consent and rules
Present a plain-language overview, acceptable-use rules, privacy summary, content ownership/copyright reminder, community conduct, assessment integrity and support/contact. “Agree & Continue” records consent version and timestamp. Do not use an overbroad gag clause or imply users may not discuss the app at all. Provide policy links and decline option.

## Course grouping
Use the exact 21-course catalogue in `data/course_catalog.json`. The domain label is a broad area of study, not necessarily a separate college department. Courses must be individually discoverable and not collapsed into one generic page.

## Career experience
Show Tamil Nadu and India location filters. Where evidence exists, show employer, role, location, pay range, pay basis, experience, source and last verified date. Separate verified vacancies from general employer targets. Clearly state when no verified listing or public salary is available.

## Learning resources
At least one verified resource link per course where available. For English and Tamil, show one of:
- Available — verified link;
- Not currently verified;
- Not available in this language.
Do not display fake video thumbnails, fake durations or broken URLs.

## Resume and portfolio
Each course needs a role-aligned resume structure, skills/keywords, project evidence and measurable achievement examples. Portfolio guide must give project brief, deliverables, tools, case-study structure and quality checklist. Do not fabricate learner experience or credentials.

## Assessment
Each domain has a tailored question pool. Support easy/medium/hard with configurable duration, randomized question and option order, one-question-at-a-time mode, server scoring, results and explanations. PDF-sourced Data Analytics items retain original wording/answer explanations.

## Feedback and admin
Ratings are optional. Admin dashboard shows actual counts and defined time windows. Ordinary users cannot access admin-only metrics.
