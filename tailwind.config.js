import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-highest": "#e1e3e4",
        "tertiary-container": "#bc4800",
        "surface-variant": "#e1e3e4",
        "surface-dim": "#d9dadb",
        "primary-fixed-dim": "#b4c5ff",
        "outline": "#737686",
        "secondary-container": "#8a4cfc",
        "on-secondary-fixed-variant": "#5a00c6",
        "on-tertiary-fixed-variant": "#7d2d00",
        "secondary-fixed-dim": "#d2bbff",
        "primary": "#004ac6",
        "on-primary-fixed": "#00174b",
        "on-secondary-container": "#fffbff",
        "on-tertiary-container": "#ffede6",
        "tertiary": "#943700",
        "on-secondary": "#ffffff",
        "inverse-surface": "#2e3132",
        "on-primary": "#ffffff",
        "tertiary-fixed-dim": "#ffb596",
        "on-primary-fixed-variant": "#003ea8",
        "error": "#ba1a1a",
        "secondary": "#712ae2",
        "on-error-container": "#93000a",
        "inverse-primary": "#b4c5ff",
        "surface": "#f8f9fa",
        "on-tertiary-fixed": "#360f00",
        "surface-container": "#edeeef",
        "error-container": "#ffdad6",
        "tertiary-fixed": "#ffdbcd",
        "primary-fixed": "#dbe1ff",
        "secondary-fixed": "#eaddff",
        "on-background": "#191c1d",
        "primary-container": "#2563eb",
        "on-primary-container": "#eeefff",
        "surface-container-lowest": "#ffffff",
        "surface-bright": "#f8f9fa",
        "on-surface": "#191c1d",
        "on-surface-variant": "#434655",
        "on-error": "#ffffff",
        "surface-container-low": "#f3f4f5",
        "surface-tint": "#0053db",
        "outline-variant": "#c3c6d7",
        "surface-container-high": "#e7e8e9",
        "on-tertiary": "#ffffff",
        "background": "#f8f9fa",
        "on-secondary-fixed": "#25005a",
        "inverse-on-surface": "#f0f1f2"
      },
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
        "body-base": ["15px", { lineHeight: "24px", letterSpacing: "0", fontWeight: "400" }],
        "caption-sm": ["12px", { lineHeight: "16px", letterSpacing: "0", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.03em", fontWeight: "600" }],
        "display-lg": ["36px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["22px", { lineHeight: "28px", letterSpacing: "-0.015em", fontWeight: "600" }],
        "title-sm": ["16px", { lineHeight: "24px", letterSpacing: "-0.005em", fontWeight: "600" }],
        "code-base": ["13.5px", { lineHeight: "21px", letterSpacing: "0", fontWeight: "400" }],
        "display-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "memory-address": ["12px", { lineHeight: "16px", letterSpacing: "0.02em", fontWeight: "500" }]
      }
    }
  },
  plugins: [forms]
};
