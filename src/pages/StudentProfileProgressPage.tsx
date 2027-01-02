import { QUIZ_QUESTIONS } from '../data/catalog';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { ProgressRing } from '../components/ProgressRing';
import { CourseCertificateModal } from '../components/CourseCertificateModal';
import { StudyStreakCard } from '../components/StudyStreakCard';
import { COURSES, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const StudentProfileProgressPage: React.FC = () => {
  const { state, isFirebaseConfigured, signOutDemo, resetDemoState, importProgressData } = useAppState();
  const navigate = useNavigate();

  const [importStatus, setImportStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [certCourseSlug, setCertCourseSlug] = useState<string | null>(null);
  const [highContrast, setHighContrast] = useState(() => {
    try {
      return localStorage.getItem('codeviz.contrast') === 'high';
    } catch {
      return false;
    }
  });
  const [dyslexiaMode, setDyslexiaMode] = useState(() => {
    try {
      return localStorage.getItem('codeviz.reading') === 'dyslexia';
    } catch {
      return false;
    }
  });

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

  const handleExportProgress = () => {
    const payload = JSON.stringify(
      {
        enrolledCourses: state.enrolledCourses,
        completedLessons: state.completedLessons,
        completedProblems: state.completedProblems,
        bookmarkedCourses: state.bookmarkedCourses,
        quizAnswers: state.quizAnswers,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codeviz-progress.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importProgressData(text);
      if (res.ok) {
        setImportStatus({ ok: true, message: 'Progress imported successfully.' });
      } else {
        setImportStatus({ ok: false, message: res.error || 'Unable to import progress.' });
      }
    } catch {
      setImportStatus({ ok: false, message: 'Could not read the selected file.' });
    }
    e.target.value = '';
  };

  const toggleHighContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    if (next) {
      document.documentElement.dataset.contrast = 'high';
      try { localStorage.setItem('codeviz.contrast', 'high'); } catch {}
    } else {
      delete document.documentElement.dataset.contrast;
      try { localStorage.removeItem('codeviz.contrast'); } catch {}
    }
  };

  const toggleDyslexiaMode = () => {
    const next = !dyslexiaMode;
    setDyslexiaMode(next);
    if (next) {
      document.documentElement.dataset.reading = 'dyslexia';
      try { localStorage.setItem('codeviz.reading', 'dyslexia'); } catch {}
    } else {
      delete document.documentElement.dataset.reading;
      try { localStorage.removeItem('codeviz.reading'); } catch {}
    }
  };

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
              className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Sign Out
            </button>
            {!isFirebaseConfigured && (
              <button
                type="button"
                onClick={resetDemoState}
                className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border border-error/40 text-xs font-semibold text-error hover:bg-error-container/40"
              >
                Reset Local Demo Data
              </button>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-on-surface-variant mb-3">Overall Mastery</div>
            <ProgressRing percent={overallPct} label={`${completed} of ${totalLessons} lessons`} />
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card flex flex-col">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-on-surface-variant">Quiz Accuracy</div>
            <div className="text-3xl font-bold text-secondary-ink mt-2 tabular-nums">
              {quizAttempted > 0 ? `${Math.round((quizCorrect / quizAttempted) * 100)}%` : '—'}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {quizCorrect} / {quizAttempted} answered correctly
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card flex flex-col">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-on-surface-variant">Verified Problems</div>
            <div className="text-3xl font-bold text-primary-ink mt-2 tabular-nums">
              {state.verifiedProblems.length}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {state.completedProblems.length} total practiced · {state.applications.length} demo apps
            </p>
            <Link to="/internships/applications" className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] text-xs text-primary-ink font-semibold hover:underline mt-1">
              View Application Status →
            </Link>
          </div>
        </section>

        <StudyStreakCard activityDates={state.activityDates} />

        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 depth-card">
          <h2 className="font-title-sm text-title-sm text-on-surface">Track-by-Track Progress</h2>
          <div className="space-y-4">
            {COURSES.map((course) => {
              const stats = getCourseStats(course, state.completedLessons);

              return (
                <div key={course.slug} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <Link to={`/courses/${course.slug}`} className="inline-flex items-center min-h-[36px] font-medium text-on-surface hover:text-primary-ink">
                      {course.title}
                    </Link>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                        {stats.completedCount}/{stats.completableLessons} ({stats.progressPct}%)
                      </span>
                      {stats.progressPct === 100 ? (
                        <button
                          type="button"
                          onClick={() => setCertCourseSlug(course.slug)}
                          className="cv-tactile inline-flex items-center min-h-[36px] text-xs font-semibold text-primary-ink hover:underline"
                        >
                          Certificate
                        </button>
                      ) : (
                        <span className="text-[11px] font-medium text-on-surface-variant">
                          Unlock at 100%
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ width: `${stats.progressPct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 depth-card">
            <div>
              <h2 className="font-title-sm text-title-sm text-on-surface">Backup &amp; Portability</h2>
              <p className="text-xs text-on-surface-variant mt-1">
                Export your local learning progress or restore from a saved JSON backup.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportProgress}
                className="inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
              >
                Export Progress (JSON)
              </button>
              <label className="inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-xs font-semibold hover:bg-surface-container cursor-pointer">
                <span>Import Progress (JSON)</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  aria-label="Import Progress (JSON)"
                  onChange={handleImportFile}
                  className="sr-only"
                />
              </label>
            </div>
            {importStatus && (
              <div
                role={importStatus.ok ? 'status' : 'alert'}
                className={`p-3 rounded-lg text-xs font-medium border ${
                  importStatus.ok
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-error-container border-error/30 text-on-error-container'
                }`}
              >
                {importStatus.message}
              </div>
            )}
          </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4 depth-card">
            <div>
              <h2 className="font-title-sm text-title-sm text-on-surface">Reading &amp; Accessibility Preferences</h2>
              <p className="text-xs text-on-surface-variant mt-1">
                Customize contrast and reading spacing across all lessons and labs.
              </p>
            </div>
            <div className="space-y-3">
              <label className="flex items-center justify-between gap-3 p-3 rounded-lg border border-outline-variant bg-surface-container-low cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-on-surface">High Contrast Mode</div>
                  <div className="text-[11px] text-on-surface-variant">Strengthens borders and secondary text contrast.</div>
                </div>
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={toggleHighContrast}
                  aria-label="High Contrast Mode"
                />
              </label>
              <label className="flex items-center justify-between gap-3 p-3 rounded-lg border border-outline-variant bg-surface-container-low cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-on-surface">Dyslexia-Friendly Reading</div>
                  <div className="text-[11px] text-on-surface-variant">Increases letter spacing, word spacing, and line height.</div>
                </div>
                <input
                  type="checkbox"
                  checked={dyslexiaMode}
                  onChange={toggleDyslexiaMode}
                  aria-label="Dyslexia-Friendly Reading"
                />
              </label>
            </div>
          </section>
        </div>
      </div>
      {certCourseSlug && (() => {
        const target = COURSES.find((c) => c.slug === certCourseSlug);
        if (!target) return null;
        const targetStats = getCourseStats(target, state.completedLessons);
        const trackQuizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === target.slug);
        const attempted = trackQuizzes.filter((q) => state.quizAnswers[q.id]).length;
        const correct = trackQuizzes.filter((q) => state.quizAnswers[q.id]?.isCorrect).length;
        return (
          <CourseCertificateModal
            open
            onClose={() => setCertCourseSlug(null)}
            learnerName={state.user.name}
            trackTitle={target.title}
            completedLessons={targetStats.completedCount}
            totalLessons={targetStats.completableLessons}
            progressPct={targetStats.progressPct}
            quizCorrect={correct}
            quizAttempted={attempted}
            isFirebaseConfigured={isFirebaseConfigured}
          />
        );
      })()}
    </StudentSidebarLayout>
  );
};
