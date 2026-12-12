# CodeViz Design Token Audit

## 1. Overview
This audit documents the design tokens, typography, color palette, spacing, elevation, and motion rules observed in `tailwind.config.js`, `src/index.css`, and `index.html`.

## 2. Color System (`tailwind.config.js`)
CodeViz uses a Material Design 3-inspired tonal surface hierarchy with semantic roles:

| Token | Hex Value | Role |
|---|---|---|
| `primary` | `#004ac6` | Primary brand blue |
| `primary-container` | `#2563eb` | Interactive primary actions (buttons, active borders) |
| `primary-fixed` | `#dbe1ff` | Active line highlight & badge backgrounds |
| `on-primary` | `#ffffff` | Text on primary surfaces |
| `on-primary-fixed` | `#00174b` | High-contrast text on `primary-fixed` |
| `on-primary-fixed-variant` | `#003ea8` | Variant text on `primary-fixed` |
| `secondary` | `#712ae2` | Secondary accent purple |
| `secondary-container` | `#8a4cfc` | Secondary container highlight |
| `secondary-fixed` | `#eaddff` | Simulation mode badge background |
| `on-secondary-fixed-variant` | `#5a00c6` | Text on `secondary-fixed` |
| `tertiary` | `#943700` | Tertiary warm accent |
| `tertiary-container` | `#bc4800` | Tertiary container accent |
| `surface` / `background` | `#f8f9fa` | Page canvas background |
| `surface-container-lowest` | `#ffffff` | Card and panel surfaces |
| `surface-container-low` | `#f3f4f5` | Nested code/input containers |
| `surface-container` | `#edeeef` | Subtle container fills |
| `surface-container-high` | `#e7e8e9` | Elevated neutral containers |
| `surface-container-highest` | `#e1e3e4` | Highest neutral surface |
| `on-surface` / `on-background` | `#191c1d` | Primary body & heading text |
| `on-surface-variant` | `#434655` | Secondary/muted labels |
| `outline` | `#737686` | Muted/disabled text & icons |
| `outline-variant` | `#c3c6d7` | Hairline 1px borders |
| `error` | `#ba1a1a` | Error text & icons |
| `error-container` | `#ffdad6` | Error container fill |

## 3. Typography (`tailwind.config.js` & `index.html`)
- **Primary Sans**: `Inter`, `-apple-system`, `BlinkMacSystemFont`, `SF Pro Text`, `system-ui`, `sans-serif` (loaded via Google Fonts in `index.html`).
- **Monospace**: `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace` (loaded via Google Fonts in `index.html`).
- **Iconography**: `Material Symbols Outlined` (`wght 100..700`, `FILL 0..1`).
- **Type Scale**:
  - `display-lg`: `36px / 40px`, `-0.02em`, `700`
  - `display-lg-mobile`: `28px / 34px`, `-0.02em`, `700`
  - `headline-md`: `22px / 28px`, `-0.015em`, `600`
  - `title-sm`: `16px / 24px`, `-0.005em`, `600`
  - `body-base`: `15px / 24px`, `400`
  - `code-base`: `13.5px / 21px`, `400` (`font-variant-ligatures: none` on `pre, code` in `src/index.css`)
  - `caption-sm`: `12px / 16px`, `400`
  - `label-caps`: `12px / 16px`, `0.03em`, `600`
  - `memory-address`: `12px / 16px`, `0.02em`, `500`

## 4. Spacing, Radii & Elevation (`tailwind.config.js` & `src/index.css`)
- **Spacing tokens**: `space-xs` (`0.25rem`), `space-sm` (`0.5rem`), `space-md` (`1rem`), `space-lg` (`1.5rem`), `space-xl` (`2rem`), `margin-mobile` (`1rem`), `margin` (`2rem`), `gutter` (`1rem`).
- **Border Radii**: `DEFAULT` (`0.25rem`), `lg` (`0.5rem`), `xl` (`0.75rem`), `full` (`9999px`).
- **Custom Utility Classes (`src/index.css`)**:
  - `.glass-chrome`: `rgba(255, 255, 255, 0.82)` with `backdrop-filter: blur(20px) saturate(180%)`
  - `.depth-card` & `.depth-card:hover`: layered ambient shadow + top inset highlight (`inset 0 1px 0 rgba(255,255,255,0.9)`)
  - `.depth-cell` & `.depth-cell-active`: tactile 3D-bottom-lip shadow for array/memory cells
  - `.viz-grid-bg`: `#f8f9fa` with `20px × 20px` radial dot grid
  - `.tabular-nums`: `font-variant-numeric: tabular-nums` for step counters and addresses
  - `.animate-fade-slide-in`: `0.32s cubic-bezier(0.16, 1, 0.3, 1)` entrance transition

## 5. Accessibility & Interaction Tokens
- Global `:focus-visible` outline: `2px solid #2563eb`, `outline-offset: 2px` (`src/index.css`).
- `touch-action: manipulation` applied to `button, a, select, input[type="checkbox"], input[type="radio"], input[type="range"]`.
- `TraceEngineViewer.tsx` uses non-color badges + `<del>` + arrow + `sr-only` text for variable state diffs (Added/Changed/Removed/Unchanged), avoiding color-only state communication.
- `darkMode: "class"` is configured in `tailwind.config.js`, while `index.html` pins `<html lang="en" class="light">` (light mode only in Phase 1).
