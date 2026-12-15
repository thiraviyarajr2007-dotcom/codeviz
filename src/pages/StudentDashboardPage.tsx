import React from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { ProgressRing } from '../components/ProgressRing';
import { CourseTile } from '../components/CourseTile';
import { LabArt } from '../components/LabArt';
import {
  COURSES,
  QUIZ_QUESTIONS,
  VISUALIZER_LINKS,
  getContinueLesson,
  getCourseStats,
} from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const StudentDashboardPage: React.FC = () => {
  const { state, isFirebaseConfigured } = useAppState();

  const totalCompletable = COURSES.reduce(
    (acc, c) => acc + getCourseStats(c, state.completedLessons).completableLessons,
    0
  );
  const completedCount = COURSES.reduce(
    (acc, c) => acc + getCourseStats(c, state.completedLessons).completedCount,
    0
  );
  const overallPct = totalCompletable > 0 ? Math.round((completedCount / totalCompletable) * 100) : 0;
  const quizCorrect = QUIZ_QUESTIONS.filter((q) => state.quizAnswers[q.id]?.isCorrect).length;
  const quizTotal = QUIZ_QUESTIONS.length;

  const firstEnrolled =
    COURSES.find((c) => state.enrolledCourses.includes(c.slug)) ?? COURSES[0];
  const resumeLesson = getContinueLesson(firstEnrolled, state.completedLessons);

  return (
    <StudentSidebarLayout>
      <div className="cv-dashboard max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Action-First Hero Card */}
        <header className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 depth-card">
          <div className="space-y-2">
            <span className="text-label-caps font-label-caps text-primary-ink uppercase">
              {isFirebaseConfigured ? 'Student Dashboard' : 'Student Dashboard • Local Demo'}
            </span>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              Welcome back, {state.user.name}
            </h1>
            <p className="text-sm text-on-surface-variant">
              Next recommended step in <strong className="text-on-surface">{firstEnrolled.title}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <ProgressRing percent={overallPct} label={`${completedCount}/${totalCompletable} lessons`} />
            <Link
              to={resumeLesson?.route || '/workspace'}
              className="px-5 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100 shadow-sm inline-flex items-center gap-2"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">play_arrow</span>
              <span>Continue: {resumeLesson ? resumeLesson.title : 'Workspace'}</span>
            </Link>
          </div>
        </header>

        {/* Compact KPI Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Enrolled Courses</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {state.enrolledCourses.length}
              </span>
              <Link to="/my-learning" className="text-xs text-primary-ink font-semibold hover:underline">
                My Learning →
              </Link>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Quiz Score</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {quizCorrect}/{quizTotal}
              </span>
              <Link to="/practice" className="text-xs text-primary-ink font-semibold hover:underline">
                Practice Quiz →
              </Link>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 depth-card">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Internship Applications</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {state.applications.length}
              </span>
              <Link to="/internships/applications" className="text-xs text-secondary-ink font-semibold hover:underline">
                Track Status →
              </Link>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="cv-section-head"><div><h2>My learning</h2><p>Your enrolled courses and next lessons.</p></div>
            <Link className="cv-button-secondary" to="/my-learning">View My Learning →</Link></div>
          {state.enrolledCourses.length ? <div className="cv-course-grid">
            {COURSES.filter(c=>state.enrolledCourses.includes(c.slug)).map(c=><CourseTile key={c.slug} course={c}/>)}
          </div> : <div className="cv-panel"><p className="text-sm text-on-surface-variant mb-3">Explore a course to start tracking your learning.</p>
            <Link className="cv-button" to="/courses">Browse courses →</Link></div>}
        </section>
        <section>
          <div className="cv-section-head"><div><h2>Visualizer Launchpad</h2><p>Open a concept and explore its execution.</p></div></div>
          <div className="cv-lab-grid">{VISUALIZER_LINKS.map(v=><Link key={v.path} className="cv-lab-tile" to={v.path}>
            <div className="cv-lab-art"><LabArt kind={v.path.split('/').pop() || ''}/></div>
            <strong>{v.title}</strong><span>{v.category} <b aria-hidden="true">→</b></span>
          </Link>)}</div>
        </section>
      </div>
    </StudentSidebarLayout>
  );
};
