import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CatalogView } from '../codeviz-six/CodeVizViews';
import { chrome, makeCourses } from '../codeviz-six/adapters';
import { COURSES, getContinueLesson } from '../data/catalog';
import { LEARNING_TRACKS, getTrackLessons } from '../data/learningTracks';
import { useAppState } from '../state/AppContext';

export const AllCoursesPage: React.FC = () => {
  const { state, toggleBookmarkCourse, isFirebaseConfigured, startFreshDemo } = useAppState();
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const courses = makeCourses(state, toggleBookmarkCourse).map(view => {
    const source = COURSES.find(course => course.slug === view.id)!;
    const next = getContinueLesson(source, state.completedLessons);
    return { ...view, open: { label: 'Continue', href: next?.route || `/courses/${view.id}` } };
  });
  const roadmap = <ul>{LEARNING_TRACKS.map(track => <li key={track.id}>
    <Link to={`/courses/${track.courseSlug}`} className="inline-flex items-center min-h-[40px] sm:min-h-[36px] underline-offset-2 hover:underline">{track.title}</Link>: {getTrackLessons(track.id).filter(lesson => lesson.availability !== 'planned').length} available lessons
  </li>)}</ul>;
  const demoBanner = !isFirebaseConfigured && !bannerDismissed ? (
    <div className="mb-3 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant">
      <span>
        <strong className="text-on-surface font-medium">Guest Demo Mode</strong> · {state.user.name}
      </span>
      <Link to="/visualize/bubble-sort" className="inline-flex items-center min-h-[40px] sm:min-h-[36px] font-semibold text-primary-ink hover:underline">
        Try a 15s Live Trace →
      </Link>
      <button
        type="button"
        onClick={startFreshDemo}
        className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-2.5 py-0.5 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-medium hover:bg-surface-container transition-colors"
      >
        Start Fresh (0%)
      </button>
      <button
        type="button"
        onClick={() => setBannerDismissed(true)}
        aria-label="Dismiss demo notice"
        className="cv-tactile inline-flex items-center justify-center min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] text-on-surface-variant hover:text-on-surface px-1 leading-none"
      >
        ×
      </button>
    </div>
  ) : undefined;
  return <CatalogView chrome={chrome} courses={courses} roadmap={roadmap} demoBanner={demoBanner}
    myLearning={{ label: `My Learning (${state.enrolledCourses.length})`, href: '/my-learning' }} />;
};
