import { COURSE_IDS } from './data/courseIds';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ThemeProvider } from './state/ThemeContext';
import { PublicNavbar } from './components/PublicNavbar';
import { StudentSidebarLayout } from './components/StudentSidebarLayout';
import { AdminSidebarLayout } from './components/AdminSidebarLayout';
import { AppProvider } from './state/AppContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { OPEN_COMMAND_PALETTE_EVENT } from './lib/commandPaletteEvents';
import { LandingPage } from './pages/LandingPage';

const LazyCommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const LazyPilotFeedbackWidget = lazy(() =>
  import('./components/PilotFeedbackWidget').then((m) => ({ default: m.PilotFeedbackWidget }))
);

function CommandPaletteHost() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    };
  }, []);

  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <LazyCommandPalette controlledOpen={open} onClose={() => setOpen(false)} />
    </Suspense>
  );
}

const AllCoursesPage = lazy(() => import('./pages/AllCoursesPage').then((m) => ({ default: m.AllCoursesPage })));
const CourseDetailsPage = lazy(() => import('./pages/CourseDetailsPage').then((m) => ({ default: m.CourseDetailsPage })));
const StudyGuidePage = lazy(() => import('./pages/StudyGuidePage').then((m) => ({ default: m.StudyGuidePage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const SignUpPage = lazy(() => import('./pages/SignUpPage').then((m) => ({ default: m.SignUpPage })));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const StudentDashboardPage = lazy(() => import('./pages/StudentDashboardPage').then((m) => ({ default: m.StudentDashboardPage })));
const MyLearningPage = lazy(() => import('./pages/MyLearningPage').then((m) => ({ default: m.MyLearningPage })));
const StudentProfileProgressPage = lazy(() => import('./pages/StudentProfileProgressPage').then((m) => ({ default: m.StudentProfileProgressPage })));
const LessonWorkspacePage = lazy(() => import('./pages/LessonWorkspacePage').then((m) => ({ default: m.LessonWorkspacePage })));
const PracticeQuizPage = lazy(() => import('./pages/PracticeQuizPage').then((m) => ({ default: m.PracticeQuizPage })));
const ArenaPage = lazy(() => import('./pages/ArenaPage').then((m) => ({ default: m.ArenaPage })));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage })));
const FaqSupportPage = lazy(() => import('./pages/FaqSupportPage').then((m) => ({ default: m.FaqSupportPage })));
const InternshipOpportunitiesPage = lazy(() => import('./pages/InternshipOpportunitiesPage').then((m) => ({ default: m.InternshipOpportunitiesPage })));
const InternshipApplicationStatusPage = lazy(() => import('./pages/InternshipApplicationStatusPage').then((m) => ({ default: m.InternshipApplicationStatusPage })));
const FutureRevenuePlanPage = lazy(() => import('./pages/FutureRevenuePlanPage').then((m) => ({ default: m.FutureRevenuePlanPage })));
const FutureRevenueCheckoutPage = lazy(() => import('./pages/FutureRevenueCheckoutPage').then((m) => ({ default: m.FutureRevenueCheckoutPage })));
const ADMIN_ENABLED = import.meta.env.VITE_ENABLE_ADMIN === 'true';

const AdminDashboardPage = ADMIN_ENABLED
  ? lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })))
  : null;
const AdminCoursePricingPage = ADMIN_ENABLED
  ? lazy(() => import('./pages/admin/AdminCoursePricingPage').then((m) => ({ default: m.AdminCoursePricingPage })))
  : null;
const AdminFeatureFlagsPage = ADMIN_ENABLED
  ? lazy(() => import('./pages/admin/AdminFeatureFlagsPage').then((m) => ({ default: m.AdminFeatureFlagsPage })))
  : null;
const AdminInternshipReviewPage = ADMIN_ENABLED
  ? lazy(() => import('./pages/admin/AdminInternshipReviewPage').then((m) => ({ default: m.AdminInternshipReviewPage })))
  : null;
const BubbleSortPage = lazy(() => import('./pages/visualizers/BubbleSortPage').then((m) => ({ default: m.BubbleSortPage })));
const StackQueueLinkedListPage = lazy(() => import('./pages/visualizers/StackQueueLinkedListPage').then((m) => ({ default: m.StackQueueLinkedListPage })));
const BinaryTreesGraphPage = lazy(() => import('./pages/visualizers/BinaryTreesGraphPage').then((m) => ({ default: m.BinaryTreesGraphPage })));
const ComputedTracesPage = lazy(() => import('./pages/visualizers/ComputedTracesPage').then((m) => ({ default: m.ComputedTracesPage })));
const PythonTracingPage = lazy(() => import('./pages/visualizers/PythonTracingPage').then((m) => ({ default: m.PythonTracingPage })));
const CPointersPage = lazy(() => import('./pages/visualizers/CPointersPage').then((m) => ({ default: m.CPointersPage })));
const SqlJoinsPage = lazy(() => import('./pages/visualizers/SqlJoinsPage').then((m) => ({ default: m.SqlJoinsPage })));
const PostgresqlPage = lazy(() => import('./pages/visualizers/PostgresqlPage').then((m) => ({ default: m.PostgresqlPage })));
function CourseRoute() {
  const { slug } = useParams();
  return COURSE_IDS.some(id => id === slug) ? <CourseDetailsPage /> : <NotFoundPage />;
}

const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function InfoPage({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div className="min-h-dvh bg-background text-on-surface">
      <PublicNavbar />
      <main className="mx-auto max-w-2xl px-5 py-12 space-y-5">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="space-y-4 leading-relaxed text-on-surface-variant">{children}</div>
        <Link className="inline-flex items-center min-h-[36px] text-primary-ink underline" to="/support">Visit support</Link>
      </main>
    </div>
  );
}

function AboutPage() {
  return (
    <InfoPage title="About CodeViz">
      <p>CodeViz helps you follow a program one step at a time. Watch values change, try a quiz, then use what you learned in a coding problem.</p>
      <Link className="inline-flex items-center min-h-[36px] text-primary-ink underline" to="/courses">Explore courses</Link>
    </InfoPage>
  );
}

function PrivacyPage() {
  return (
    <InfoPage title="Privacy">
      <p>CodeViz uses browser storage for preferences and local learning progress. Clearing site data can remove progress saved only on this device.</p>
      <p>When Firebase is enabled, CodeViz uses it for account sign-in. In local demo mode, signing in creates a demo session without saving your password.</p>
    </InfoPage>
  );
}

function TermsPage() {
  return (
    <InfoPage title="Terms of use">
      <p>CodeViz provides lessons, simulations and practice exercises for learning. Simulations illustrate selected examples and may differ from running a complete program.</p>
      <p>The pricing page previews future plans. Paid upgrades and payment processing are currently unavailable.</p>
    </InfoPage>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  const { pathname } = useLocation();
  const auth = ['/login', '/signup', '/forgot-password'].includes(pathname);
  const cv6Shell = pathname === '/' || pathname.startsWith('/courses');
  const twoCol = pathname.startsWith('/courses');
  const content = (
    <div role="status" className={auth ? 'mx-auto max-w-md px-6 py-24' : 'mx-auto max-w-6xl p-6 lg:p-10'}>
      <span className="sr-only">Loading workspace...</span>
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        <div className="h-8 w-2/5 rounded-lg bg-surface-container-high" />
        <div className="h-4 w-3/4 rounded bg-surface-container-high" />
        <div className={auth ? 'space-y-4' : twoCol ? 'grid gap-5 md:grid-cols-2' : 'grid gap-5 md:grid-cols-3'}>
          {[1, 2, 3].map(i => (
            <div key={i} className={auth ? 'h-12 rounded-lg bg-surface-container' : 'h-48 rounded-xl bg-surface-container'} />
          ))}
        </div>
      </div>
    </div>
  );
  if (pathname === '/pricing') return content;
  if (ADMIN_ENABLED && pathname.startsWith('/admin')) return <AdminSidebarLayout>{content}</AdminSidebarLayout>;
  if (/^\/(dashboard|my-learning|profile|practice|notifications|internships)(\/|$)/.test(pathname)) {
    return <StudentSidebarLayout>{content}</StudentSidebarLayout>;
  }
  return (
    <div className="min-h-dvh bg-background">
      {!auth && !cv6Shell && <PublicNavbar />}
      {cv6Shell && (
        <div aria-hidden="true" className="h-20 border-b border-outline-variant bg-surface-container-lowest px-6 flex items-center justify-between">
          <div className="h-7 w-32 rounded bg-surface-container-high motion-safe:animate-pulse" />
          <div className="h-8 w-44 rounded bg-surface-container-high motion-safe:animate-pulse" />
        </div>
      )}
      {content}
    </div>
  );
}

export const AppRoutes: React.FC = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/courses" element={<AllCoursesPage />} />
      <Route path="/courses/:slug" element={<CourseRoute />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-learning"
        element={
          <ProtectedRoute>
            <MyLearningPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <StudentProfileProgressPage />
          </ProtectedRoute>
        }
      />
      <Route path="/workspace" element={<LessonWorkspacePage />} />
      <Route path="/workspace/mobile" element={<LessonWorkspacePage forceMobile />} />
      <Route path="/practice" element={<PracticeQuizPage />} />
      <Route path="/study-guide/:slug" element={<StudyGuidePage />} />
      <Route path="/arena" element={<ArenaPage />} />
      <Route path="/visualize/bubble-sort" element={<BubbleSortPage />} />
      <Route path="/visualize/stack-queue-linked-list" element={<StackQueueLinkedListPage />} />
      <Route path="/visualize/binary-trees-graph-traversal" element={<BinaryTreesGraphPage />} />
      <Route path="/visualize/computed-traces" element={<ComputedTracesPage />} />
      <Route path="/visualize/python-tracing" element={<PythonTracingPage />} />
      <Route path="/visualize/c-pointers" element={<CPointersPage />} />
      <Route path="/visualize/sql-joins" element={<SqlJoinsPage />} />
      <Route path="/visualize/postgresql" element={<PostgresqlPage />} />
      <Route path="/internships" element={<InternshipOpportunitiesPage />} />
      <Route
        path="/internships/applications"
        element={
          <ProtectedRoute>
            <InternshipApplicationStatusPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/support" element={<FaqSupportPage />} />
      <Route
        path="/admin"
        element={
          ADMIN_ENABLED && AdminDashboardPage ? (
            <ProtectedRoute requireAdmin>
              <AdminDashboardPage />
            </ProtectedRoute>
          ) : (
            <NotFoundPage />
          )
        }
      />
      <Route
        path="/admin/courses"
        element={
          ADMIN_ENABLED && AdminCoursePricingPage ? (
            <ProtectedRoute requireAdmin>
              <AdminCoursePricingPage />
            </ProtectedRoute>
          ) : (
            <NotFoundPage />
          )
        }
      />
      <Route
        path="/admin/settings"
        element={
          ADMIN_ENABLED && AdminFeatureFlagsPage ? (
            <ProtectedRoute requireAdmin>
              <AdminFeatureFlagsPage />
            </ProtectedRoute>
          ) : (
            <NotFoundPage />
          )
        }
      />
      <Route
        path="/admin/internships"
        element={
          ADMIN_ENABLED && AdminInternshipReviewPage ? (
            <ProtectedRoute requireAdmin>
              <AdminInternshipReviewPage />
            </ProtectedRoute>
          ) : (
            <NotFoundPage />
          )
        }
      />
      <Route path="/admin/*" element={<NotFoundPage />} />
      <Route path="/pricing" element={
        <div className="min-h-dvh flex flex-col bg-background">
          <PublicNavbar />
          <Suspense fallback={<RouteFallback />}>
            <FutureRevenuePlanPage />
          </Suspense>
        </div>
      } />
      <Route path="/checkout" element={<FutureRevenueCheckoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

class PageBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="mx-auto max-w-lg p-6">
      <h1 className="text-2xl font-bold" role="alert">This page could not load</h1>
      <p className="my-4">Check your connection and try again. Unsaved edits may be lost.</p>
      <button className="rounded-lg bg-primary px-4 py-3 text-white" onClick={() => window.location.reload()}>Reload page</button>
      <a className="ml-4 underline" href="/courses">Browse courses</a>
    </main>;
  }
}

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <CommandPaletteHost />
          <Suspense fallback={null}><LazyPilotFeedbackWidget /></Suspense>
          <PageBoundary><AppRoutes /></PageBoundary>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
