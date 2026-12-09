import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { COURSES } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const StudentProfileProgressPage: React.FC = () => {
  const { state, signOutDemo, resetDemoState } = useAppState();
  const navigate = useNavigate();

  const totalLessons = COURSES.reduce(
    (acc, c) => acc + c.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0
  );
  const completed = state.completedLessons.length;
  const overallPct = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
  const quizAttempted = Object.keys(state.quizAnswers).length;
  const quizCorrect = Object.values(state.quizAnswers).filter((q) => q.isCorrect).length;

  const initials = state.user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <StudentSidebarLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary font-bold text-xl flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div>
              <h1 className="font-headline-md text-headline-md text-on-surface">{state.user.name}</h1>
              <p className="text-sm text-on-surface-variant">
                {state.user.email} • <span className="font-mono">{state.user.handle}</span>
              </p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold">
                Local Demo Profile (Browser Storage)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                signOutDemo();
                navigate('/login');
              }}
              className="px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Sign Out (Demo)
            </button>
            <button
              type="button"
              onClick={resetDemoState}
              className="px-3.5 py-2 rounded-lg border border-error/40 text-xs font-semibold text-error hover:bg-error-container/40"
            >
              Reset Local Demo Data
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Overall Mastery</div>
            <div className="text-3xl font-bold text-primary mt-2 tabular-nums">{overallPct}%</div>
            <p className="text-xs text-on-surface-variant mt-1">
              {completed} of {totalLessons} syllabus checkpoints completed
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Quiz Accuracy</div>
            <div className="text-3xl font-bold text-secondary mt-2 tabular-nums">
              {quizAttempted > 0 ? `${Math.round((quizCorrect / quizAttempted) * 100)}%` : '—'}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {quizCorrect} / {quizAttempted} answered correctly
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Active Applications</div>
            <div className="text-3xl font-bold text-on-surface mt-2 tabular-nums">
              {state.applications.length}
            </div>
            <Link to="/internships/applications" className="text-xs text-primary font-semibold hover:underline mt-1 inline-block">
              View Application Status →
            </Link>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
          <h2 className="font-title-sm text-title-sm text-on-surface">Track-by-Track Progress</h2>
          <div className="space-y-4">
            {COURSES.map((course) => {
              const allIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
              const done = allIds.filter((id) => state.completedLessons.includes(id)).length;
              const pct = allIds.length > 0 ? Math.round((done / allIds.length) * 100) : 0;

              return (
                <div key={course.slug} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <Link to={`/courses/${course.slug}`} className="font-medium text-on-surface hover:text-primary">
                      {course.title}
                    </Link>
                    <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                      {done}/{allIds.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full transition-all" style={{ width: `${pct}%` }} />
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
