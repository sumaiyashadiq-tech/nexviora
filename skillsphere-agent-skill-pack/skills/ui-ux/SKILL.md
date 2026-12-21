---
name: skillsphere-ui-ux
description: Creates and audits SkillSphere Academy's product-specific visual system, interaction design, accessibility and responsive UX.
---

# UI/UX Skill

## External design intelligence
Use one upstream design skill as a research assistant:
- Preferred: `nextlevelbuilder/ui-ux-pro-max-skill` (`ui-ux-pro-max`)
- Alternative: `sickn33/agentic-awesome-skills` (`ui-ux-pro-max`)

Install instructions are in the pack README. Read the upstream license and current instructions before use. Do not copy its full datasets into this project. Its recommendations must be filtered through this product context.

## Product design direction
Premium, calm, modern EdTech. The experience should feel focused and trustworthy, not like a generic admin template or neon AI landing page.

Suggested initial visual direction (confirm through design-system output):
- Neutral warm/cool surface foundation with one confident primary accent and one secondary accent.
- Distinct visual treatment for Career Academy and AI Academy without making the product feel fragmented.
- Clear typography hierarchy, generous but disciplined spacing, restrained shadows and consistent radii.
- Sidebar navigation on desktop; compact drawer/bottom navigation strategy on mobile.
- Cards communicate course purpose, progress and next action.
- Light and dark themes with tested contrast.

## Required workflow
1. Identify user, task, context and primary action for each screen.
2. Query UI/UX Pro Max for dashboard/LMS/education product patterns, palette, typography and Next.js guidance.
3. Commit to a coherent design system; do not mix multiple unrelated styles.
4. Define tokens for color, type, spacing, radius, elevation, motion and focus.
5. Design loading, empty, error, success, disabled and permission states.
6. Implement responsive behavior and accessibility.
7. Inspect actual rendered screenshots at mobile/tablet/desktop; revise obvious spacing, hierarchy and contrast issues.
8. Run a final UX consistency audit.

## Accessibility requirements
- WCAG 2.2 AA target where practical.
- Keyboard access and visible focus for all controls.
- Proper labels, landmarks, heading order and dialog focus management.
- Do not rely on color alone.
- Respect reduced motion and text zoom.
- Touch targets appropriate for mobile.
- Audio controls must be understandable without visual-only cues.

## Avoid
- Decorative gradients everywhere, excessive glassmorphism, tiny low-contrast text, arbitrary icon styles, hover-only controls, fake charts, excessive dashboard widgets and dense tables on mobile.
- Do not add animation that delays learning tasks or blocks interaction.
- Never invent metrics, ratings, completion data or testimonials.
