import { QUIZ_QUESTIONS } from '../data/quizzes';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { ProgressRing } from '../components/ProgressRing';
import { COURSES, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const StudentProfileProgressPage: React.FC = () => {
  const { state, isFirebaseConfigured, signOutDemo, resetDemoState } = useAppState();
  const navigate = useNavigate();

  const totalLessons = COURSES.reduce(
    (acc, c) => acc + getCourseStats(c, state.completedLessons).completableLessons,
    0
  );
  const completed = COURSES.reduce(
    (acc, c) => acc + getCourseStats(c, state.completedLessons).completedCount,
    0
  );
  const overallPct = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
  const quizAttempted = QUIZ_QUESTIONS.filter((q) => state.quizAnswers[q.id]).length;
  const quizCorrect = QUIZ_QUESTIONS.filter((q) => state.quizAnswers[q.id]?.isCorrect).length;

  const initials = state.user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <StudentSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 depth-card">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary-ink font-bold text-xl flex items-center justify-center shrink-0 depth-cell">
              {initials}
            </div>
            <div>
              <h1 className="font-headline-md text-headline-md text-on-surface">{state.user.name}</h1>
              <p className="text-sm text-on-surface-variant">
                {state.user.email} • <span className="font-mono">{state.user.handle}</span>
              </p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold">
                {isFirebaseConfigured ? 'Firebase Account' : 'Local Demo Profile (Browser Storage)'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                void signOutDemo();
                navigate('/login');
              }}
              className="px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Sign Out
            </button>
            {!isFirebaseConfigured && (
              <button
                type="button"
                onClick={resetDemoState}
                className="px-3.5 py-2 rounded-lg border border-error/40 text-xs font-semibold text-error hover:bg-error-container/40"
              >
                Reset Local Demo Data
              </button>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase mb-3">Overall Mastery</div>
            <ProgressRing percent={overallPct} label={`${completed} of ${totalLessons} lessons`} />
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Quiz Accuracy</div>
            <div className="text-3xl font-bold text-secondary-ink mt-2 tabular-nums">
              {quizAttempted > 0 ? `${Math.round((quizCorrect / quizAttempted) * 100)}%` : '—'}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {quizCorrect} / {quizAttempted} answered correctly
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Active Applications</div>
            <div className="text-3xl font-bold text-on-surface mt-2 tabular-nums">
              {state.applications.length}
            </div>
            <Link to="/internships/applications" className="text-xs text-primary-ink font-semibold hover:underline mt-1 inline-block">
              View Application Status →
            </Link>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 depth-card">
          <h2 className="font-title-sm text-title-sm text-on-surface">Track-by-Track Progress</h2>
          <div className="space-y-4">
            {COURSES.map((course) => {
              const stats = getCourseStats(course, state.completedLessons);

              return (
                <div key={course.slug} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <Link to={`/courses/${course.slug}`} className="font-medium text-on-surface hover:text-primary-ink">
                      {course.title}
                    </Link>
                    <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                      {stats.completedCount}/{stats.completableLessons} ({stats.progressPct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full transition-all" style={{ width: `${stats.progressPct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </StudentSidebarLayout>
  );
};
