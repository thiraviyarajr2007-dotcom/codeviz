import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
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
    if (location.hash === '#visualizers') {
      requestAnimationFrame(() => document.getElementById('visualizers')?.scrollIntoView());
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
      <section id="visualizers" className="cv6-landing-section">
        <Heading
          title={`${labs.length} interactive labs`}
          sub="Explore interactive visual labs, run code and build a deeper understanding."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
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
      <div className="cv6-bottom-cta">
        <Button action={{ label: 'Practice Quiz', href: '/practice' }} icon="target" />
        <Button action={{ label: 'Explore internship examples', href: '/internships' }} icon="briefcase" kind="violet" />
      </div>
      <Footer chrome={chrome} />
    </div>
  );
}
