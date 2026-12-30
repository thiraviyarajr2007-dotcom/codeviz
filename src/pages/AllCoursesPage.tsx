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
    <Link to={`/courses/${track.courseSlug}`}>{track.title}</Link>: {getTrackLessons(track.id).filter(lesson => lesson.availability !== 'planned').length} available lessons
  </li>)}</ul>;
  const demoBanner = !isFirebaseConfigured && !bannerDismissed ? (
    <div className="mb-4 px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant flex flex-wrap items-center justify-between gap-3">
      <span>
        <strong className="text-on-surface">Guest Demo Mode:</strong> Sample progress is preloaded locally for {state.user.name}.
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        <Link to="/visualize/bubble-sort" className="font-semibold text-primary-ink hover:underline">
          Try a 15s Live Trace →
        </Link>
        <button
          type="button"
          onClick={startFreshDemo}
          className="px-2.5 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-semibold hover:bg-surface-container transition-colors"
        >
          Start Fresh (0%)
        </button>
        <button
          type="button"
          onClick={() => setBannerDismissed(true)}
          aria-label="Dismiss demo notice"
          className="text-on-surface-variant hover:text-on-surface px-1"
        >
          ✕
        </button>
      </div>
    </div>
  ) : undefined;
  return <CatalogView chrome={chrome} courses={courses} roadmap={roadmap} demoBanner={demoBanner}
    myLearning={{ label: `My Learning (${state.enrolledCourses.length})`, href: '/my-learning' }} />;
};
