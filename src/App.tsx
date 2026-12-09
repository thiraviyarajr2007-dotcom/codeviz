import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './state/AppContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { AllCoursesPage } from './pages/AllCoursesPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { MyLearningPage } from './pages/MyLearningPage';
import { StudentProfileProgressPage } from './pages/StudentProfileProgressPage';
import { LessonWorkspacePage } from './pages/LessonWorkspacePage';
import { PracticeQuizPage } from './pages/PracticeQuizPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { FaqSupportPage } from './pages/FaqSupportPage';
import { InternshipOpportunitiesPage } from './pages/InternshipOpportunitiesPage';
import { InternshipApplicationStatusPage } from './pages/InternshipApplicationStatusPage';
import { FutureRevenuePlanPage } from './pages/FutureRevenuePlanPage';
import { FutureRevenueCheckoutPage } from './pages/FutureRevenueCheckoutPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminCoursePricingPage } from './pages/admin/AdminCoursePricingPage';
import { AdminFeatureFlagsPage } from './pages/admin/AdminFeatureFlagsPage';
import { AdminInternshipReviewPage } from './pages/admin/AdminInternshipReviewPage';
import { BubbleSortPage } from './pages/visualizers/BubbleSortPage';
import { StackQueueLinkedListPage } from './pages/visualizers/StackQueueLinkedListPage';
import { BinaryTreesGraphPage } from './pages/visualizers/BinaryTreesGraphPage';
import { PythonTracingPage } from './pages/visualizers/PythonTracingPage';
import { CPointersPage } from './pages/visualizers/CPointersPage';
import { SqlJoinsPage } from './pages/visualizers/SqlJoinsPage';
import { PostgresqlPage } from './pages/visualizers/PostgresqlPage';

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/courses" element={<AllCoursesPage />} />
    <Route path="/courses/:slug" element={<CourseDetailsPage />} />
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
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
