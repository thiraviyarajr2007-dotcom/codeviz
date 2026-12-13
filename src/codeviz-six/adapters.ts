import type { Chrome, Course, DiagramKind, Lab } from './CodeVizViews';
import { COURSES, VISUALIZER_LINKS, getCourseStats } from '../data/catalog';
import type { AppState } from '../state/AppContext';

const diagramByCourse: Record<string, DiagramKind> = {
  python: 'python', dsa: 'tree', 'c-pointers': 'pointer', 'sql-postgresql': 'sql',
};
const labDiagrams: DiagramKind[] = ['search', 'sort', 'linear', 'tree', 'python', 'pointer', 'sql', 'postgres'];
const subtitles = ['Search · Trace · Visualize', 'Compare · Swap · Sort', 'Push · Pop · Enqueue · Dequeue', 'DFS · BFS · Traversal', 'Variables · Loops · Step Run', 'Pointers · Heap · malloc / free', 'INNER · LEFT · RIGHT · FULL', 'ACID · Concurrency · Index'];

export const chrome: Chrome = {
  logo: '/assets/code_viz_logo_trimmed.png', home: '/',
  nav: [
    { label: 'Courses', href: '/courses' }, { label: 'Visualizers', href: '/#visualizers' },
    { label: 'Workspace', href: '/workspace' }, { label: 'Practice', href: '/practice' },
    { label: 'Internships', href: '/internships' }, { label: 'Support', href: '/support' },
  ],
  footer: [
    { label: 'Courses', href: '/courses' }, { label: 'Workspace', href: '/workspace' },
    { label: 'FAQ & Support', href: '/support' }, { label: 'Future Plans (Inactive)', href: '/pricing' },
    { label: 'Admin Demo', href: '/admin' },
  ],
  dashboard: { label: 'Dashboard', href: '/dashboard' },
  admin: { label: 'Admin', href: '/admin' },
  notifications: { label: 'Notifications', href: '/notifications' },
};

export const labs: Lab[] = VISUALIZER_LINKS.map((lab, index) => ({
  title: lab.title, subtitle: subtitles[index], diagram: labDiagrams[index],
  action: { label: lab.title, href: lab.path },
}));

export function makeCourses(state: AppState, toggleBookmarkCourse: (slug: string) => void): Course[] {
  return COURSES.map(course => {
    const stats = getCourseStats(course, state.completedLessons);
    const open = `/courses/${course.slug}`;
    return {
      id: course.slug, title: course.title, description: course.subtitle,
      searchText: `${course.description} ${course.modules.flatMap(m => [m.title, ...m.lessons.map(l => l.title)]).join(' ')}`,
      category: course.category, level: course.level, diagram: diagramByCourse[course.slug],
      duration: stats.formattedDuration, modules: stats.moduleCount,
      lessons: stats.completableLessons, problems: stats.problemCount,
      completed: stats.completedCount, free: true,
      saved: state.bookmarkedCourses.includes(course.slug),
      open: { label: 'Open Course', href: open },
      syllabus: { label: 'View Syllabus', href: open },
      visualizer: { label: 'Visualizer', href: course.visualizerRoute },
      toggleSaved: () => toggleBookmarkCourse(course.slug),
    };
  });
}
