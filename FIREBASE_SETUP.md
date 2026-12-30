# CodeViz Firebase Spark Setup Guide

This guide explains how to connect **CodeViz** to a free-tier **Firebase Spark** project or run it locally against the **Firebase Emulator Suite**.

## 1. Firebase Services to Enable (Spark Plan)

1. **Firebase Authentication**
   - Sign-in providers supported by the existing UI:
     - **Email/Password**
     - **Google**
     - **GitHub** (requires a GitHub OAuth App Client ID & Secret configured in Firebase Console)
2. **Cloud Firestore**
   - Create a single default Firestore database in **Production Mode** (then deploy `firestore.rules` and `firestore.indexes.json`).

> **Note:** Do not enable Identity Platform MFA/multi-tenancy or Phone/SMS Auth if you want to stay strictly within the no-cost Spark tier.

## 2. Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`) and fill in your Web App configuration:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_USE_FIREBASE_EMULATOR` (`true` for local emulator testing, `false` otherwise)

If these variables are empty, the app automatically runs in **Local Demo Mode** using browser `localStorage` (without storing passwords).

## 3. Firestore Data Model & Spark-Tier Efficiency

- `users/{uid}` — Single compact learning document per user (`displayName`, `handle`, `enrolledCourses`, `completedLessons`, `bookmarkedCourses`, `quizAnswers`, `updatedAt`). Uses **1 read** on login and targeted merges on user actions to stay well within Spark limits.
- `users/{uid}/notifications/{notificationId}` — Private per-user notifications (`read` flag updatable by owner).
- `internshipApplications/{applicationId}` — Student applications (`applicantUid == request.auth.uid`, status updatable only by admins).
- `courses/{courseId}`, `internships/{listingId}`, `platformConfig/{docId}` — Public read-only collections; admin-only writes.
- `supportRequests/{requestId}` — Authenticated users can create their own support requests; readable by owner or admin.

## 4. Server-Enforced Admin Authorization

Admin routes (`/admin/*`) and admin Firestore writes are enforced via **Firebase Auth Custom Claims** (`request.auth.token.admin == true`), **not** via client-side flags or user-writable Firestore fields.

To grant admin access to a user, run a trusted server/Admin SDK script (outside the frontend repo) with a service account:

```js
// Trusted Node.js admin script (never ship in frontend code)
await admin.auth().setCustomUserClaims(targetUid, { admin: true });
```

## 5. Spark Plan Quotas & Constraints

- **Cloud Firestore (Spark):** 1 GiB storage, **50,000 reads/day**, **20,000 writes/day**, **20,000 deletes/day**, 10 GiB/month outbound transfer. Backups, Point-in-Time Recovery, and TTL deletes require the paid **Blaze** plan.
- **Firebase Auth (Spark):** 150 password-reset emails/day, 1,000 email-verification emails/day, 100 new accounts/hour per IP. Phone/SMS Auth requires **Blaze**.
- **Future Revenue (`/pricing`, `/checkout`):** Intentionally kept **inactive** with no payment processor or billing enforcement.

## 6. Local Development & Verification Commands

Requires **Node.js 18+**, `firebase-tools`, and **Java JDK 17+** (required by the local Firestore Emulator runtime):

```powershell
# 1. Start local Firebase Emulators (Auth: 9099, Firestore: 8080, UI: 4000)
firebase emulators:start --only auth,firestore

# 2. Run Firestore Security Rules unit tests against the emulator
firebase emulators:exec --only firestore "npx vitest run src/test/firestore.rules.test.ts"

# 3. Build and run frontend unit tests
npm run build
npm test
```

## 7. Deployment Prerequisites (When Ready)

1. Authenticate CLI: `firebase login`
2. Select project: `firebase use <your-project-id>`
3. Deploy rules and indexes: `firebase deploy --only firestore:rules,firestore:indexes`
