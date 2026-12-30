# CodeViz interface system

This document records the existing CodeViz interface rules for future UI work. Semantic colors are owned by `src/styles/tokens.css`; do not replace token values or add a parallel palette.

## Locked semantic colors

### Light theme

| Role | Existing value |
| --- | --- |
| Canvas | `#F9FAFB` |
| Surface | `#FFFFFF` |
| Primary ink | `#111827` |
| Inverse surface | `#22252A` |
| Primary brand | `#2563EB` |
| Secondary brand | `#8B5CF6` |
| Tertiary brand | `#3B82F6` |
| Verified / sorted | `#08783D` (`--cv-color-success`); visualizer sorted state `#059669` |
| Error | `#B91C1C` |
| Warning | `#854D0E` |
| Outline variant | `#E5E7EB` |

The RGB semantic aliases in `:root` remain the source for opacity-aware utility classes. Keep them synchronized with the existing design tokens; do not substitute values in component classes.

### Dark theme

`[data-theme="dark"]` currently uses canvas `#0b1120`, surface `#111827`, elevated surface `#172033`, low surface `#1e293b`, primary ink `#f8fafc`, secondary ink `#cbd5e1`, muted ink `#94a3b8`, primary brand `#3b82f6`, secondary brand `#a78bfa`, and outline `#334155`. Existing visualization states use blue `#60a5fa`, violet `#c084fc`, emerald `#34d399`, amber `#fbbf24`, and red `#f87171` with their current translucent backgrounds.

### High contrast and reading preferences

`[data-contrast="high"]` sets outline variant `71 85 105`, outline `30 41 59`, line `#475569`, and on-surface-variant `30 41 59`. The dark high-contrast override sets outline variant `148 163 184`, outline `226 232 240`, line `#94a3b8`, and on-surface-variant `241 245 249`. Dyslexia-friendly reading remains controlled by `[data-reading="dyslexia"]` in `tokens.css`; preserve its existing letter spacing, word spacing, and line height.

## Layout and component geometry

- Use a 4px spacing grid: `4px`, `8px`, `12px`, `16px`, `24px`, and `32px`. Larger layout gaps should be multiples of 4px.
- Interactive controls have a minimum 40px height and target. Compact desktop toolbars may use 36px controls when their surrounding hit area remains usable; touch controls should retain at least 44px targets.
- Use concentric corner geometry: the inner radius is the outer radius minus the inset padding. Keep nested cards, code areas, and pills visually aligned to their parent surface.
- Use the existing `--radius-panel` and established rounded utility classes. Prefer a clear one-pixel semantic border for grouping and focus. Reserve shadows for elevation; avoid decorative glow on static content.
- Keep flex and grid children shrinkable with `min-w-0` when their content can overflow. Use dynamic viewport minimum height for full-page shells so mobile browser chrome does not cause jumps.

## Typography and numbers

- UI type uses Inter with system fallbacks. Code and trace values use JetBrains Mono with a monospace fallback.
- Use the existing display, headline, title, body, caption, and label scale in `tokens.css` and Tailwind configuration. Do not introduce a competing scale.
- Display headings wrap with balance; body paragraphs wrap with pretty text flow.
- Use `tabular-nums` for counters, progress values, scores, timers, and other values that update while the user watches.

## Motion and accessibility

- Keep `src/styles/motion.css` as the motion source of truth. Enter transitions use the existing 160–240ms range and `--ease-out`; exits should remain crisp with `--ease-exit` and the existing short duration tokens.
- Animate only the properties needed for the state change. Prefer transform and opacity for movement, and explicit color, border, or background properties for feedback.
- Preserve interruptible step changes and the `.is-scrubbing` transition suppression used during range interaction.
- Under `prefers-reduced-motion: reduce`, remove spatial movement and retain brief color or opacity feedback.
- Icon-only controls need an accurate accessible name. Keep keyboard behavior, pressed state, focus visibility, and tested data attributes intact.

## Ownership

Before changing a component, check `src/styles/tokens.css`, `src/styles/motion.css`, `src/index.css`, and the relevant shell or view stylesheet. Palette changes require an explicit product design decision; ordinary spacing, typography, alignment, focus, and motion refinements must use these existing tokens.
