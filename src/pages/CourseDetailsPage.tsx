import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PythonOverview, type DiagramKind, type SectionSummary } from '../codeviz-six/CodeVizViews';
import { chrome, makeCourses } from '../codeviz-six/adapters';
import { COURSES, formatMinutes, getContinueLesson } from '../data/catalog';
import { useAppState } from '../state/AppContext';
import { LegacyCourseDetailsPage } from './LegacyCourseDetailsPage';

const diagrams: DiagramKind[] = ['python','decision','python','search','function','errors','tree','sort','python','decision','search'];

export const CourseDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state, toggleBookmarkCourse, toggleLessonComplete, isFirebaseConfigured } = useAppState();
  if (slug !== 'python') return <LegacyCourseDetailsPage />;
  const source = COURSES.find(course => course.slug === 'python')!;
  const next = getContinueLesson(source, state.completedLessons);
  const course = makeCourses(state, toggleBookmarkCourse).find(item => item.id === 'python')!;
  course.open = { label: 'Continue Learning', href: next?.route || '/workspace?course=python' };
  course.visualizer = { label: 'Course Visualizer', href: source.visualizerRoute };
  const sections: SectionSummary[] = (source.sections || []).map((section, index) => {
    const modules = section.moduleIds.map(id => source.modules.find(mod => mod.id === id)!).filter(Boolean);
    return {
      id: section.id, number: section.number, title: section.title.replace(/^Section\s+\d+\s*[—–-]\s*/, ''), description: section.summary,
      meta: `${modules.length} modules · ${modules.reduce((n,mod)=>n+(mod.problemIds?.length||0),0)} problems`,
      diagram: diagrams[index] || 'python',
      modules: modules.map((mod, moduleIndex) => {
        const lessons = mod.lessons.filter(lesson => lesson.availability !== 'planned');
        const done = lessons.filter(lesson => state.completedLessons.includes(lesson.id)).length;
        const minutes = mod.lessons.reduce((n,lesson)=>n+lesson.durationMinutes,0);
        return {
          id: mod.id, number: source.modules.findIndex(item => item.id === mod.id)+1,
          title: mod.title.replace(/^Module\s+\d+:\s*/, ''), description: mod.objective,
          meta: `${lessons.length} ${lessons.length===1?'lesson':'lessons'} · ${mod.problemIds?.length || 0} coding problems · ${formatMinutes(minutes)} · ${done}/${lessons.length} completed`,
          initiallyOpen: index === 0 && moduleIndex === 0,
          lessons: mod.lessons.map(lesson => ({
            title: lesson.title, meta: `${lesson.type} · ${lesson.duration} · ${mod.problemIds?.length || 0} coding problems`,
            kind: lesson.availability === 'simulation' ? 'Simulation' : undefined,
            open: { label: 'Open', href: lesson.route, disabled: !lesson.route },
            completed: state.completedLessons.includes(lesson.id),
            toggleCompleted: lesson.availability === 'planned' ? undefined : () => toggleLessonComplete(lesson.id),
          })),
        };
      }),
    };
  });
  const completedSections = sections.filter((s) =>
    s.modules.length > 0 && s.modules.every((m) => m.lessons.length > 0 && m.lessons.every((l) => l.completed))
  ).length;
  const demoBanner = (
    <div className="mb-4 px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant flex flex-wrap items-center justify-between gap-2">
      <span>
        {!isFirebaseConfigured ? (
          <>
            <strong className="text-on-surface">Guest Demo Mode:</strong> Progress saves locally for {state.user.name} ·{' '}
          </>
        ) : null}
        <strong className="text-on-surface">Section Milestones:</strong> {completedSections}/{sections.length} completed
      </span>
      <div className="flex items-center gap-3">
        <Link to="/courses/dsa" className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] font-semibold text-primary-ink hover:underline">
          Next Track: Linear DSA →
        </Link>
        {!isFirebaseConfigured && (
          <Link to="/profile" className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] font-semibold text-on-surface-variant hover:text-on-surface hover:underline">
            Profile &amp; Backup
          </Link>
        )}
      </div>
    </div>
  );
  return <PythonOverview chrome={chrome} course={course} sections={sections} demoBanner={demoBanner}
    prerequisites={<ul>{source.prerequisites.map(item => <li key={item}>{item}</li>)}</ul>}
    outcomes={<ul>{source.learningOutcomes.map(item => <li key={item}>{item}</li>)}</ul>}
    quiz={{ label: 'Course Practice Quiz →', href: '/practice?course=python' }} />;
};
