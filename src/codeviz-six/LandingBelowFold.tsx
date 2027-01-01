import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, CourseCard, Diagram, Footer, Heading, Panel } from './LandingShared';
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {labs.map((lab) => (
            <Panel key={lab.title} className="cv6-lab min-w-0">
              <Diagram kind={lab.diagram} />
              <h3 className="line-clamp-2">{lab.title}</h3>
              <div>
                <span className="line-clamp-2">{lab.subtitle}</span>
                <Button action={{ ...lab.action, label: `Open ${lab.title}` }} kind="quiet" icon="chevron" />
              </div>
            </Panel>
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
