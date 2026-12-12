# CodeViz Security Review

## 1. Scope
This review covers client-side routing guards, Firebase/Firestore security rules, authentication flows, URL parameter handling, local storage persistence, and payment/checkout surfaces as observed in the repository.

## 2. Firestore Security Rules (`firestore.rules`)
- **Rules version**: `rules_version = '2';`
- **Admin Authorization**: `isAdmin()` checks `isSignedIn() && request.auth.token.admin == true` (server-issued Firebase Auth custom claims, not client-writable document fields).
- **Privilege Escalation Prevention**: `hasNoPrivilegedUserFields(data)` blocks client writes to `['role', 'admin', 'isAdmin', 'subscriptionTier', 'billingStatus', 'password']` on `/users/{userId}`.
- **User Data (`/users/{userId}`)**:
  - `read`: `isOwner(userId) || isAdmin()`
  - `create, update`: `isOwner(userId) && hasNoPrivilegedUserFields(request.resource.data)`
  - `delete`: `isAdmin()`
- **Notifications (`/users/{userId}/notifications/{notificationId}`)**:
  - `read`: `isOwner(userId) || isAdmin()`
  - `update`: `isOwner(userId)` restricted to `affectedKeys().hasOnly(['read'])`
  - `create, delete`: `isAdmin()`
- **Public Read-Only Collections**: `/courses/{courseId}`, `/internships/{listingId}`, and `/platformConfig/{docId}` allow `read: if true` and `write: if isAdmin()`.
- **Internship Applications (`/internshipApplications/{applicationId}`)**:
  - `create`: requires `isSignedIn()`, `applicantUid == request.auth.uid`, `status == 'Submitted'`, and all 9 required fields.
  - `update`: `isAdmin()` only, restricted to `['status', 'updatedAt']`.
- **Support Requests (`/supportRequests/{requestId}`)**:
  - `create`: `isSignedIn() && request.resource.data.userUid == request.auth.uid`
  - `read`: `isAdmin() || (isSignedIn() && resource.data.userUid == request.auth.uid)`
- **Default Deny**: `match /{document=**} { allow read, write: if false; }`

## 3. Route Protection (`src/components/ProtectedRoute.tsx`)
- **Firebase-Configured Mode**:
  - Shows loading spinner while `authLoading` is true.
  - Redirects unauthenticated users to `/login` with `state={{ from: location.pathname }}`.
  - When `requireAdmin` is true and `!isAdminClaim`, renders an explicit "Admin Authorization Required" screen referencing the server-enforced `admin: true` custom claim.
- **Unconfigured Local Demo Mode (`!isFirebaseConfigured`)**:
  - Intentionally allows browsing prototype routes locally without Firebase credentials; admin pages display a "Local Demo Only" banner.

## 4. URL Query Parameter & Input Validation
- **`StackQueueLinkedListPage.tsx`**: `parseModeParam(raw)` validates `?mode=` against `['stack', 'queue', 'linked_list']` and falls back to `'stack'` on invalid input (MANUS-017).
- **`LessonWorkspacePage.tsx`**: Invalid or `'planned'` `?lesson=` parameters render an explicit Unavailable/Planned notice with course links rather than silently executing or redirecting to an unrelated lesson (F7).
- **Binary Search Input (`LessonWorkspacePage.tsx`)**: Target number input is constrained to `0–99` and parsed safely.
- **No `dangerouslySetInnerHTML` or `eval` usage**: Code examples and traces are rendered via React JSX text nodes.

## 5. Payment & Checkout Surfaces (`FutureRevenuePlanPage.tsx`, `FutureRevenueCheckoutPage.tsx`)
- All payment inputs and checkout buttons are `disabled` with explicit "Inactive" / "No payment processor connected" notices. No credit card data is collected, transmitted, or stored.

## 6. Local Storage Persistence (`AppContext.tsx`, `LessonWorkspacePage.tsx`)
- `AppContext.tsx` persists non-sensitive learning state (`codeviz_prototype_state_v1`) including `completedLessons`, `completedProblems`, `enrolledCourses`, `bookmarkedCourses`, and `quizAnswers`.
- `LessonWorkspacePage.tsx` persists scratchpad drafts per problem under `'codeviz_draft_' + problem.id`.
- No secrets, tokens, or payment credentials are stored in `localStorage`.

## 7. Remaining Security Considerations
- **External Font CDN**: `index.html` loads Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`). Production deployments should consider self-hosting fonts or configuring a strict Content-Security-Policy (CSP) header in `vercel.json`.
- **Firebase Emulator Rules Testing**: `@firebase/rules-unit-testing` is listed in `package.json`, and `firebase.json` configures Auth (`9099`) and Firestore (`8080`) emulators; live emulator execution was not part of the Vitest unit run.
