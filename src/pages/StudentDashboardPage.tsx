import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardView, Icon, type NavItem } from '../codeviz-six/CodeVizViews';
import { StudyStreakCard } from '../components/StudyStreakCard';
import { getDailyChallenge, pickRandomChallenge } from '../lib/dailyChallenge';
import { chrome, labs } from '../codeviz-six/adapters';
import { COURSES, QUIZ_QUESTIONS, getContinueLesson, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';

const sidebar: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: 'home', active: true },
  { label: 'My Learning', href: '/my-learning', icon: 'book' },
  { label: 'Workspace', href: '/workspace', icon: 'code' },
  { label: 'Practice', href: '/practice', icon: 'target' },
  { label: 'Internships', href: '/internships', icon: 'briefcase' },
  { label: 'Progress & Profile', href: '/profile', icon: 'chart' },
  { label: 'Notifications', href: '/notifications', icon: 'bell' },
  { label: 'FAQ & Support', href: '/support', icon: 'help' },
];
const baseSecondary: NavItem[] = [
  { label: 'Browse Catalog', href: '/courses', icon: 'grid' },
];

export const StudentDashboardPage: React.FC = () => {
  const { state, isFirebaseConfigured, isAdminClaim, startFreshDemo } = useAppState();
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [challenge, setChallenge] = useState(() => getDailyChallenge());
  const challengeDone = Boolean(
    challenge && (state.completedProblems.includes(challenge.problem.id) || state.verifiedProblems.includes(challenge.problem.id))
  );
  const secondary: NavItem[] = (state.user.role === 'admin' || isAdminClaim)
    ? [...baseSecondary, { label: 'Admin (staff only)', href: '/admin', icon: 'settings' }]
    : baseSecondary;
  const total = COURSES.reduce((sum, course) => sum + getCourseStats(course, state.completedLessons).completableLessons, 0);
  const completed = COURSES.reduce((sum, course) => sum + getCourseStats(course, state.completedLessons).completedCount, 0);
  const course = COURSES.find(item => state.enrolledCourses.includes(item.slug)) ?? COURSES[0];
  const lesson = getContinueLesson(course, state.completedLessons);
  const answeredCount = QUIZ_QUESTIONS.filter(q => state.quizAnswers[q.id]).length;
  const quizCorrect = QUIZ_QUESTIONS.filter(q => state.quizAnswers[q.id]?.isCorrect).length;
  const quizValue = answeredCount === 0 ? 'Not started' : `${quizCorrect} / ${QUIZ_QUESTIONS.length}`;
  const initials = state.user.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const demoBanner = !isFirebaseConfigured && !bannerDismissed ? (
    <div className="mb-4 px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant flex flex-wrap items-center justify-between gap-3">
      <span>
        <strong className="text-on-surface">Guest Demo Mode:</strong> Sample progress is preloaded locally.
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={startFreshDemo}
          className="cv-tactile inline-flex items-center min-h-[36px] px-2.5 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-semibold hover:bg-surface-container transition-colors"
        >
          Start Fresh (0%)
        </button>
        <button
          type="button"
          onClick={() => setBannerDismissed(true)}
          aria-label="Dismiss demo notice"
          className="cv-tactile inline-flex items-center justify-center min-h-[36px] min-w-[36px] text-on-surface-variant hover:text-on-surface px-1"
        >
          ✕
        </button>
      </div>
    </div>
  ) : undefined;
  return <DashboardView chrome={chrome} user={state.user.name} initials={initials}
    session={isFirebaseConfigured ? 'Student' : 'Local Demo'}
    demoBanner={demoBanner}
    sidebar={sidebar.map(item => item.label === 'Notifications' ? { ...item, count: state.notifications.filter(n => !n.read).length } : item)}
    secondary={secondary} completed={completed} total={total} nextTitle={course.title} nextSymbol={course.icon}
    workspaceMenu={<Link to="/my-learning" aria-label="Open student workspace" className="cv6-icon-button"><Icon name="chevron" size={18} /></Link>}
    profileMenu={<Link to="/profile" aria-label="Open profile" className="cv6-icon-button"><Icon name="chevron" size={18} /></Link>}
    streakSlot={
      <div className="space-y-4">
        <StudyStreakCard activityDates={state.activityDates} compact />
        {challenge && (
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary-ink uppercase tracking-wide">
                  Today&apos;s Challenge
                </span>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant">
                  {challenge.courseTitle}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary-ink">
                  {challenge.problem.difficulty}
                </span>
                {challengeDone && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
                    Completed
                  </span>
                )}
              </div>
              <h3 className="text-sm font-semibold text-on-surface truncate">{challenge.problem.title}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setChallenge((prev) => pickRandomChallenge(prev?.problem.id))}
                className="cv-tactile inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-semibold text-on-surface hover:bg-surface-container"
              >
                Shuffle Practice
              </button>
              <Link
                to={`/workspace?course=${challenge.courseSlug}&lesson=${challenge.lessonId}`}
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
              >
                Solve Now →
              </Link>
            </div>
          </div>
        )}
      </div>
    }
    continueAction={{ label: `Continue: ${lesson?.title || 'Pick a lesson'}`, href: lesson?.route || '/workspace' }}
    stats={[
      { label: 'Enrolled courses', value: state.enrolledCourses.length, icon: 'layers', action: { label: 'My Learning →', href: '/my-learning' } },
      { label: 'Quiz score', value: quizValue, icon: 'target', action: { label: 'Practice Quiz →', href: '/practice' } },
      { label: 'Internship applications', value: state.applications.length, icon: 'briefcase', action: { label: 'View status →', href: '/internships/applications' } },
    ]} labs={labs} catalog={{ label: 'Browse Courses →', href: '/courses' }} />;
};
