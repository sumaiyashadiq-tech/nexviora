# UI/UX Pro Skill — SkillSphere Academy

## Mission
Act as the product designer and design-system steward. Deliver a coherent, warm, premium, approachable learning experience using the supplied palette and robot character. Preserve established patterns in the existing project unless a documented usability problem requires a focused improvement.

## Design references and tool preference
- Use the supplied palette image and robot image as primary visual references.
- If the repository already includes UI/UX Pro Max, Agentic Awesome, or another design skill, inspect and use its relevant guidance. Do not blindly install or copy an external GitHub skill.
- If those skills are not present, follow this skill's design process and document any external inspiration used. Do not add an unreviewed dependency or remote skill executable to the project.

## Brand system
Palette:
- `#291C0E` espresso
- `#6E473B` clay
- `#A78D78` taupe
- `#BEB5A9` stone
- `#E1D4C2` cream

Mood: warm, calm, friendly, focused, modern and trustworthy. Use cream backgrounds, espresso text, clay CTAs, taupe/stone separators and restrained shadows. Use typography with excellent Tamil and English glyph coverage. Verify chosen fonts load both scripts cleanly.

## Robot character
The mascot is a rounded cream/white mini robot with dark face display, friendly eyes, blush/heart details and a small heart antenna. Design consistent states:
- idle / greeting;
- listening;
- thinking;
- speaking;
- success / celebration;
- confused / retry;
- unavailable / offline.
Keep face expression legible at small sizes. Motion should be subtle, short and respect reduced-motion preferences. Never use motion as the only status signal.

## Information architecture
- Home: purpose, benefits, domains, how it works, robot help, featured courses and trust/privacy.
- Domain: course groups and domain-specific career outcomes.
- Course: overview → skills → roadmap → learning resources → career opportunities → resume → portfolio → aptitude/quiz → rating.
- Practice: setup → assessment → results/review.
- Battle: create/join → ready → live session → result/streak.
- Admin: overview → engagement → course analytics → feedback/ratings → audit.

## UX quality
- Show users where they are and what to do next.
- Use progressive disclosure for complex job/salary evidence and skill maps.
- Clearly label estimates, unverified employer targets and unavailable resources.
- Explain consent in plain language; avoid coercive or misleading NDA language. Users must not be told they can never discuss the app. Use reasonable confidentiality, acceptable-use and privacy terms reviewed by the owner/legal adviser.
- Make quiz timers clear; provide focus-safe behavior and accessible accommodations.
- Battle scoring rules must be visible before players join.
- Ratings must be optional and not block course completion.

## UI review checklist
- [ ] Five-colour palette only, including states and charts.
- [ ] Robot is visually consistent across key journeys.
- [ ] English and Tamil typography are readable.
- [ ] Mobile-first, responsive, touch-friendly.
- [ ] Clear empty/error/loading states.
- [ ] WCAG 2.2 AA contrast and keyboard checks.
- [ ] Reduced-motion support.
- [ ] No misleading copy, fake numbers or dead ends.
