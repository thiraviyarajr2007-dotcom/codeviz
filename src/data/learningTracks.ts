import { COURSES, getOrderedCourseLessons } from './catalog';

/** Views over existing IDs: no copied lessons, renamed slugs or progress migration. */
export const LEARNING_TRACKS = [
  { id: 'python', title: 'Python Programming', courseSlug: 'python', moduleIds: null },
  { id: 'dsa-linear', title: 'DSA — Linear', courseSlug: 'dsa', moduleIds: ['dsa-m1', 'dsa-m2'] },
  { id: 'dsa-nonlinear', title: 'DSA — Non-Linear', courseSlug: 'dsa', moduleIds: ['dsa-m3'] },
  { id: 'c', title: 'Complete C Programming', courseSlug: 'c-pointers', moduleIds: null },
  { id: 'sql', title: 'SQL', courseSlug: 'sql-postgresql', moduleIds: ['sql-m1'] },
  { id: 'postgresql', title: 'PostgreSQL', courseSlug: 'sql-postgresql', moduleIds: ['sql-m2'] },
] as const;

export function getTrackLessons(trackId: string) {
  const track = LEARNING_TRACKS.find(item => item.id === trackId);
  const course = COURSES.find(item => item.slug === track?.courseSlug);
  if (!track || !course) return [];
  return getOrderedCourseLessons(course).filter(lesson =>
    !track.moduleIds || (track.moduleIds as readonly string[]).includes(lesson.moduleId)
  );
}
