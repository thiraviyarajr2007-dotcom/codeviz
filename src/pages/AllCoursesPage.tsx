import React from 'react';
import { Link } from 'react-router-dom';
import { CatalogView } from '../codeviz-six/CodeVizViews';
import { chrome, makeCourses } from '../codeviz-six/adapters';
import { COURSES, getContinueLesson } from '../data/catalog';
import { LEARNING_TRACKS, getTrackLessons } from '../data/learningTracks';
import { useAppState } from '../state/AppContext';

export const AllCoursesPage: React.FC = () => {
  const { state, toggleBookmarkCourse } = useAppState();
  const courses = makeCourses(state, toggleBookmarkCourse).map(view => {
    const source = COURSES.find(course => course.slug === view.id)!;
    const next = getContinueLesson(source, state.completedLessons);
    return { ...view, open: { label: 'Continue', href: next?.route || `/courses/${view.id}` } };
  });
  const roadmap = <ul>{LEARNING_TRACKS.map(track => <li key={track.id}>
    <Link to={`/courses/${track.courseSlug}`}>{track.title}</Link>: {getTrackLessons(track.id).filter(lesson => lesson.availability !== 'planned').length} available lessons
  </li>)}</ul>;
  return <CatalogView chrome={chrome} courses={courses} roadmap={roadmap}
    myLearning={{ label: `My Learning (${state.enrolledCourses.length})`, href: '/my-learning' }} />;
};
