import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, CourseCard, Diagram, Footer, Heading } from './LandingShared';
import { chrome } from './chrome';
import type { Course, Lab } from './LandingShared';
import { useAppState } from '../state/AppContext';

declare const __LANDING_CARDS__: (Omit<Course, 'toggleSaved'> & { lessonIds: string[] })[];
declare const __LANDING_LABS__: Lab[];
const labs = __LANDING_LABS__;

export function LandingBelowFold() {
  const { state, toggleBookmarkCourse } = useAppState();
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const courses = __LANDING_CARDS__.map(({ lessonIds, ...card }) => ({
    ...card,
    completed: lessonIds.filter(id => state.completedLessons.includes(id)).length,
    saved: state.bookmarkedCourses.includes(card.id),
    toggleSaved: () => toggleBookmarkCourse(card.id),
  }));

  useEffect(() => {
    if (location.hash === '#interactive-labs' || location.hash === '#visualizers') {
      requestAnimationFrame(() => document.getElementById('interactive-labs')?.scrollIntoView());
    }
  }, [location.hash]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const targets = root.querySelectorAll<HTMLElement>('.cv6-course, .cv6-lab');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-diagram-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <section className="cv6-landing-section">
        <Heading
          title="Visual curriculum"
          sub={`${courses.filter((course) => course.free).length} free courses · Learn by seeing, not just reading.`}
          right={<Button action={{ label: 'View Full Catalog', href: '/courses' }} kind="outline" icon="grid" />}
        />
        <div className="cv6-course-grid">
          {courses.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </section>
      <section id="interactive-labs" className="cv6-landing-section">
        <Heading
          title={`${labs.length} interactive labs`}
          sub="Explore interactive visual labs, run code and build a deeper understanding."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {labs.map((lab) => (
            <Link
              key={lab.title}
              to={lab.action.href || '/visualize/bubble-sort'}
              className="group flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 hover:border-primary/50 hover:shadow-sm transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-0.5 min-w-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="rounded-xl border border-outline-variant/60 bg-surface-container-low/70 px-3 py-4 flex items-center justify-center h-28 overflow-hidden">
                <Diagram kind={lab.diagram} />
              </div>
              <div className="pt-3.5 flex items-end justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <h3 className="text-[15px] font-semibold text-on-surface leading-snug line-clamp-1 group-hover:text-primary-ink transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-1">
                    {lab.subtitle}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-outline-variant/70 bg-surface-container-low text-on-surface-variant group-hover:bg-primary-container group-hover:text-on-primary group-hover:border-primary-container transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto my-8 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-on-surface">
            Ready to test your understanding?
          </h2>
          <p className="text-sm text-on-surface-variant">
            Jump into interactive checkpoints or explore sample internship tracks.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link
            to="/practice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-primary-container !text-white text-sm font-semibold hover:bg-primary transition-colors active:scale-[0.98]"
          >
            Practice Quiz
          </Link>
          <Link
            to="/internships"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors active:scale-[0.98]"
          >
            Explore Internships
          </Link>
        </div>
      </section>
      <Footer chrome={chrome} />
    </div>
  );
}
