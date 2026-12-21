import { COURSE_IDS } from './data/courseIds';
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom';
import { AppProvider } from './state/AppContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';

const AllCoursesPage = lazy(() => import('./pages/AllCoursesPage').then((m) => ({ default: m.AllCoursesPage })));
const CourseDetailsPage = lazy(() => import('./pages/CourseDetailsPage').then((m) => ({ default: m.CourseDetailsPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const SignUpPage = lazy(() => import('./pages/SignUpPage').then((m) => ({ default: m.SignUpPage })));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const StudentDashboardPage = lazy(() => import('./pages/StudentDashboardPage').then((m) => ({ default: m.StudentDashboardPage })));
const MyLearningPage = lazy(() => import('./pages/MyLearningPage').then((m) => ({ default: m.MyLearningPage })));
const StudentProfileProgressPage = lazy(() => import('./pages/StudentProfileProgressPage').then((m) => ({ default: m.StudentProfileProgressPage })));
const LessonWorkspacePage = lazy(() => import('./pages/LessonWorkspacePage').then((m) => ({ default: m.LessonWorkspacePage })));
const PracticeQuizPage = lazy(() => import('./pages/PracticeQuizPage').then((m) => ({ default: m.PracticeQuizPage })));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage })));
const FaqSupportPage = lazy(() => import('./pages/FaqSupportPage').then((m) => ({ default: m.FaqSupportPage })));
const InternshipOpportunitiesPage = lazy(() => import('./pages/InternshipOpportunitiesPage').then((m) => ({ default: m.InternshipOpportunitiesPage })));
const InternshipApplicationStatusPage = lazy(() => import('./pages/InternshipApplicationStatusPage').then((m) => ({ default: m.InternshipApplicationStatusPage })));
const FutureRevenuePlanPage = lazy(() => import('./pages/FutureRevenuePlanPage').then((m) => ({ default: m.FutureRevenuePlanPage })));
const FutureRevenueCheckoutPage = lazy(() => import('./pages/FutureRevenueCheckoutPage').then((m) => ({ default: m.FutureRevenueCheckoutPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminCoursePricingPage = lazy(() => import('./pages/admin/AdminCoursePricingPage').then((m) => ({ default: m.AdminCoursePricingPage })));
const AdminFeatureFlagsPage = lazy(() => import('./pages/admin/AdminFeatureFlagsPage').then((m) => ({ default: m.AdminFeatureFlagsPage })));
const AdminInternshipReviewPage = lazy(() => import('./pages/admin/AdminInternshipReviewPage').then((m) => ({ default: m.AdminInternshipReviewPage })));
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

const RouteFallback: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-background text-on-surface">
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-5 py-3.5 text-xs font-medium flex items-center gap-2.5 shadow-sm">
      <span className="w-3.5 h-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <span role="status">Loading workspace...</span>
    </div>
  </div>
);

export const AppRoutes: React.FC = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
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
          <ProtectedRoute requireAdmin>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute requireAdmin>
            <AdminCoursePricingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute requireAdmin>
            <AdminFeatureFlagsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/internships"
        element={
          <ProtectedRoute requireAdmin>
            <AdminInternshipReviewPage />
          </ProtectedRoute>
        }
      />
      <Route path="/pricing" element={<FutureRevenuePlanPage />} />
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
    <AppProvider>
      <BrowserRouter>
        <PageBoundary><AppRoutes /></PageBoundary>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
