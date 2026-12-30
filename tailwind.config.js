import forms from '@tailwindcss/forms';

/**
 * Approved Stitch identity (single source of truth: src/styles/tokens.css).
 * Primary #2563EB · Secondary #8B5CF6 · Tertiary #3B82F6 · Neutral #F9FAFB.
 * Every color utility resolves through the CSS variables in tokens.css so
 * Tailwind utilities and raw CSS can never drift apart. Text-bearing pairs
 * use the accessible ink variants (primary-ink #1D4ED8, secondary-ink
 * #6D28D9); the base hues are for fills, icons, and large/bold emphasis.
 */
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

const semanticColors = [
  'surface-container-highest',
  'tertiary-container',
  'surface-variant',
  'surface-dim',
  'primary-fixed-dim',
  'outline',
  'secondary-container',
  'on-secondary-fixed-variant',
  'on-tertiary-fixed-variant',
  'secondary-fixed-dim',
  'primary',
  'on-primary-fixed',
  'on-secondary-container',
  'on-tertiary-container',
  'tertiary',
  'on-secondary',
  'inverse-surface',
  'on-primary',
  'tertiary-fixed-dim',
  'on-primary-fixed-variant',
  'error',
  'secondary',
  'on-error-container',
  'inverse-primary',
  'surface',
  'on-tertiary-fixed',
  'surface-container',
  'error-container',
  'tertiary-fixed',
  'primary-fixed',
  'secondary-fixed',
  'on-background',
  'primary-container',
  'on-primary-container',
  'surface-container-lowest',
  'surface-bright',
  'on-surface',
  'on-surface-variant',
  'on-error',
  'surface-container-low',
  'surface-tint',
  'outline-variant',
  'surface-container-high',
  'on-tertiary',
  'background',
  'on-secondary-fixed',
  'inverse-on-surface',
  'neutral',
  'primary-ink',
  'secondary-ink',
  'tertiary-ink',
  'success',
  'warning',
  'focus',
  'selected',
  'disabled',
].reduce((acc, name) => ({ ...acc, [name]: token(name) }), {});

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      screens: { xl: '1280px', '2xl': '1536px' },
      colors: semanticColors,
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-mobile": "1rem",
        "space-sm": "0.5rem",
        "space-lg": "1.5rem",
        "space-xl": "2rem",
        "margin": "2rem",
        "space-xs": "0.25rem",
        "space-md": "1rem",
        "gutter": "1rem"
      },
      fontFamily: {
        "sans": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "system-ui", "sans-serif"],
        "mono": ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        "body-base": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "system-ui", "sans-serif"],
        "caption-sm": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "system-ui", "sans-serif"],
        "label-caps": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "system-ui", "sans-serif"],
        "display-lg": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Display", "system-ui", "sans-serif"],
        "headline-md": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Display", "system-ui", "sans-serif"],
        "title-sm": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "system-ui", "sans-serif"],
        "code-base": ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        "display-lg-mobile": ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Display", "system-ui", "sans-serif"],
        "memory-address": ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      fontSize: {
        "body-base": ["var(--cv-text-body-size)", { lineHeight: "var(--cv-text-body-lh)", letterSpacing: "var(--cv-text-body-ls)", fontWeight: "400" }],
        "caption-sm": ["var(--cv-text-caption-size)", { lineHeight: "var(--cv-text-caption-lh)", letterSpacing: "var(--cv-text-caption-ls)", fontWeight: "400" }],
        "label-caps": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.03em", fontWeight: "600" }],
        "display-lg": ["var(--cv-text-display-size)", { lineHeight: "var(--cv-text-display-lh)", letterSpacing: "var(--cv-text-display-ls)", fontWeight: "700" }],
        "headline-md": ["var(--cv-text-h2-size)", { lineHeight: "var(--cv-text-h2-lh)", letterSpacing: "var(--cv-text-h2-ls)", fontWeight: "600" }],
        "title-sm": ["var(--cv-text-h3-size)", { lineHeight: "var(--cv-text-h3-lh)", letterSpacing: "var(--cv-text-h3-ls)", fontWeight: "600" }],
        "code-base": ["var(--cv-text-code-size)", { lineHeight: "var(--cv-text-code-lh)", letterSpacing: "0", fontWeight: "400" }],
        "display-lg-mobile": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "var(--cv-text-display-ls)", fontWeight: "700" }],
        "memory-address": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.02em", fontWeight: "500" }]
      }
    }
  },
  plugins: [forms]
};
