# UI System and Visual Direction

## Source references
- Palette reference image: `references/palette-reference.jpg`
- Robot reference image: `references/robot-reference.jpg`
- Existing academy screenshot: `references/academy-reference.jpg` (layout inspiration only; do not copy its blue/purple palette).

## Design tokens
```css
:root {
  --ss-espresso: #291C0E;
  --ss-clay: #6E473B;
  --ss-taupe: #A78D78;
  --ss-stone: #BEB5A9;
  --ss-cream: #E1D4C2;
}
```
Use semantic aliases derived from these five colours. Do not add unrelated brand colours. Status indicators must also be palette-derived and paired with text/icons, not colour alone.

## Direction
Warm minimalism; soft rounded cards; clear typography; subtle elevation; spacious layouts; restrained heart/robot motif; strong hierarchy; high trust. Use responsive grid and mobile-first navigation.

## Components
Buttons, inputs, cards, course cards, domain cards, tabs, badges, accordions, progress bars, charts, dialogs, toast notifications, robot assistant, quiz timer, question card, battle score panel, rating control, admin KPI cards.

## Accessibility
WCAG 2.2 AA target. Verify text contrast for every foreground/background pair. Keyboard-visible focus, semantic headings, labels, touch targets, captions/transcripts, reduced motion and Tamil glyph support.

## Robot states
idle, greeting, listening, thinking, speaking, success, retry, offline. All states must have accessible text labels.
