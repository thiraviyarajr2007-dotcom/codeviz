# CodeViz Performance & Bundle Report

## 1. Production Build Metrics (`verifier` #12)
- **Command**: `npm run build` (`tsc -b && vite build`)
- **Result**: Exit `0` in `11.07s`
- **Modules Transformed**: `110`

## 2. Observed Bundle Chunks (`dist/`)

| Chunk | Raw Size | Gzip Size | Notes |
|---|---|---|---|
| `dist/index.html` | `1.21 kB` | `0.58 kB` | Entry HTML with Google Fonts links |
| `dist/assets/index-CFzXwtnq.css` | `41.59 kB` | `8.24 kB` | Tailwind CSS + custom `.depth-card` / `.glass-chrome` styles |
| `dist/assets/LessonWorkspacePage-ZmY32ydk.js` | `34.10 kB` | `8.15 kB` | Lazy-loaded workspace chunk |
| `dist/assets/vendor-react-CPKDWCrr.js` | `162.70 kB` | `53.11 kB` | React + ReactDOM + React Router |
| `dist/assets/index-DkxobWAx.js` | `252.31 kB` | `72.14 kB` | Core application bundle |
| `dist/assets/vendor-firebase-50GVIz0v.js` | `722.60 kB` | `182.13 kB` | Firebase SDK (Auth + Firestore) |

## 3. Code Splitting & Runtime Observations
- **Route-Level Lazy Loading (`src/App.tsx`)**: 28 page components (including all 7 standalone visualizers, workspace, practice quiz, and admin pages) are loaded via `React.lazy()` + `Suspense`, keeping the initial landing route lightweight.
- **Vendor Chunking**: React and Firebase are separated into dedicated vendor chunks (`vendor-react`, `vendor-firebase`).
- **Firebase SDK Size**: `vendor-firebase` is the largest chunk (`722.60 kB` raw / `182.13 kB` gzip). Lazy-loading Firebase Auth/Firestore only when `isFirebaseConfigured` is true could further reduce initial network transfer in Local Demo Mode.
- **Live Browser Core Web Vitals (LCP/CLS/INP)**: Not measured in this environment because Chrome DevTools (`DevToolsActivePort`) was unavailable.
