import type { Course, DiagramKind, Lab } from './CodeVizViews';
import { COURSES, VISUALIZER_LINKS, getCourseStats } from '../data/catalog';
import type { AppState } from '../state/AppContext';
import { chrome } from './chrome';

export { chrome };

const diagramByCourse: Record<string, DiagramKind> = {
  python: 'python', dsa: 'linear', 'dsa-nonlinear': 'tree', 'c-pointers': 'pointer', 'sql-postgresql': 'sql',
};
const labMetaByPath: Record<string, { diagram: DiagramKind; subtitle: string }> = {
  '/workspace?course=dsa&lesson=dsa-1': { diagram: 'search', subtitle: 'Search · Trace · Visualize' },
  '/visualize/bubble-sort': { diagram: 'sort', subtitle: 'Compare · Swap · Sort' },
  '/visualize/stack-queue-linked-list': { diagram: 'linear', subtitle: 'Push · Pop · Enqueue · Dequeue' },
  '/visualize/binary-trees-graph-traversal': { diagram: 'tree', subtitle: 'DFS · BFS · Traversal' },
  '/visualize/computed-traces': { diagram: 'traces', subtitle: 'AVL · Segment · Deque · DSU' },
  '/visualize/python-tracing': { diagram: 'python', subtitle: 'Variables · Loops · Step Run' },
  '/visualize/c-pointers': { diagram: 'pointer', subtitle: 'Pointers · Heap · malloc / free' },
  '/visualize/sql-joins': { diagram: 'sql', subtitle: 'INNER · LEFT · RIGHT · FULL' },
  '/visualize/postgresql': { diagram: 'postgres', subtitle: 'ACID · Concurrency · Index' },
};

export const labs: Lab[] = VISUALIZER_LINKS.map((lab) => {
  const meta = labMetaByPath[lab.path] ?? { diagram: 'tree' as DiagramKind, subtitle: lab.category };
  return {
    title: lab.title,
    subtitle: meta.subtitle,
    diagram: meta.diagram,
    action: { label: lab.title, href: lab.path },
  };
});

export function makeCourses(state: Pick<AppState, 'completedLessons' | 'bookmarkedCourses'>, toggleBookmarkCourse: (slug: string) => void): Course[] {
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
