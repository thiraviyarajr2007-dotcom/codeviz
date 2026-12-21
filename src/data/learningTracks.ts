import { COURSES, getOrderedCourseLessons } from './catalog';

/** The five learner-facing courses; PostgreSQL remains part of the SQL course. */
export const LEARNING_TRACKS = [
  { id: 'python', title: 'Python Programming', courseSlug: 'python', moduleIds: null },
  { id: 'dsa-linear', title: 'DSA — Linear', courseSlug: 'dsa', moduleIds: null },
  { id: 'dsa-nonlinear', title: 'DSA — Non-Linear', courseSlug: 'dsa-nonlinear', moduleIds: null },
  { id: 'c', title: 'Complete C Programming', courseSlug: 'c-pointers', moduleIds: null },
  { id: 'sql', title: 'SQL & PostgreSQL', courseSlug: 'sql-postgresql', moduleIds: null },
] as const;

export function getTrackLessons(trackId: string): ReturnType<typeof getOrderedCourseLessons> {
  if (trackId === 'postgresql') {
    return getTrackLessons('sql').filter(lesson => lesson.moduleId === 'sql-m2');
  }
  const track = LEARNING_TRACKS.find(item => item.id === trackId);
  const course = COURSES.find(item => item.slug === track?.courseSlug);
  if (!track || !course) return [];
  return getOrderedCourseLessons(course).filter(lesson =>
    !track.moduleIds || (track.moduleIds as readonly string[]).includes(lesson.moduleId)
  );
}
