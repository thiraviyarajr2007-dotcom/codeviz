import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Button, CourseCard, Footer, Heading, Labs } from './LandingShared';
import { chrome } from './chrome';
import type { Course, Lab } from './LandingShared';
import { useAppState } from '../state/AppContext';

declare const __LANDING_CARDS__: (Omit<Course, 'toggleSaved'> & { lessonIds: string[] })[];
declare const __LANDING_LABS__: Lab[];
const labs = __LANDING_LABS__;

export function LandingBelowFold() {
  const { state, toggleBookmarkCourse } = useAppState();
  const location = useLocation();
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

  return (
    <>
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
        <Labs labs={labs} />
      </section>
      <div className="cv6-bottom-cta">
        <Button action={{ label: 'Practice Quiz', href: '/practice' }} icon="target" />
        <Button action={{ label: 'Explore internship examples', href: '/internships' }} icon="briefcase" kind="violet" />
      </div>
      <Footer chrome={chrome} />
    </>
  );
}
