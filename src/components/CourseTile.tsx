import React from 'react';
import { Link } from 'react-router-dom';
import { CourseInfo, getCourseStats } from '../data/catalog';
import { LabArt } from './LabArt';

export const CourseTile: React.FC<{ course: CourseInfo }> = ({course}) => {
  const stats = getCourseStats(course, []);
  return <article className="cv-course-tile">
    <div className="cv-art"><LabArt kind={course.slug}/></div>
    <div className="cv-course-content">
      <div className="cv-course-title"><h3>{course.title}</h3><span className="cv-free">Free</span></div>
      <p>{course.subtitle}</p>
      <div className="cv-meta">{stats.moduleCount} modules <span>·</span> {stats.completableLessons} lessons <span>·</span> {stats.problemCount} problems</div>
      <div className="cv-actions"><Link className="cv-button" to={`/courses/${course.slug}`}>Open course <span aria-hidden="true">→</span></Link>
        <Link className="cv-button-secondary" to={course.visualizerRoute}>Visualizer</Link></div>
    </div>
  </article>;
};
