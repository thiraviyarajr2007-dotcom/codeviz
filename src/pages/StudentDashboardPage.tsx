import React from 'react';
import { DashboardView, type NavItem } from '../codeviz-six/CodeVizViews';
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
const secondary: NavItem[] = [
  { label: 'Browse Catalog', href: '/courses', icon: 'grid' },
  { label: 'Future Plans', href: '/pricing', icon: 'layers', note: 'Inactive' },
  { label: 'Admin Console', href: '/admin', icon: 'settings' },
];

export const StudentDashboardPage: React.FC = () => {
  const { state, isFirebaseConfigured } = useAppState();
  const total = COURSES.reduce((sum, course) => sum + getCourseStats(course, state.completedLessons).completableLessons, 0);
  const completed = COURSES.reduce((sum, course) => sum + getCourseStats(course, state.completedLessons).completedCount, 0);
  const course = COURSES.find(item => state.enrolledCourses.includes(item.slug)) ?? COURSES[0];
  const lesson = getContinueLesson(course, state.completedLessons);
  const quizCorrect = QUIZ_QUESTIONS.filter(q => state.quizAnswers[q.id]?.isCorrect).length;
  const initials = state.user.name.split(/\s+/).map(part => part[0]).join('').slice(0,2).toUpperCase();
  return <DashboardView chrome={chrome} user={state.user.name} initials={initials}
    session={isFirebaseConfigured ? 'Student' : 'Local Demo'}
    sidebar={sidebar.map(item => item.label === 'Notifications' ? { ...item, count: state.notifications.filter(n => !n.read).length } : item)}
    secondary={secondary} completed={completed} total={total} nextTitle={course.title}
    continueAction={{ label: `Continue: ${lesson?.title || 'Workspace'}`, href: lesson?.route || '/workspace' }}
    stats={[
      { label: 'Enrolled courses', value: state.enrolledCourses.length, icon: 'layers', action: { label: 'My Learning →', href: '/my-learning' } },
      { label: 'Quiz score', value: `${quizCorrect} / ${QUIZ_QUESTIONS.length}`, icon: 'target', action: { label: 'Practice Quiz →', href: '/practice' } },
      { label: 'Internship applications', value: state.applications.length, icon: 'briefcase', action: { label: 'Track Status →', href: '/internships/applications' } },
    ]} labs={labs} catalog={{ label: 'Browse Courses →', href: '/courses' }} />;
};
