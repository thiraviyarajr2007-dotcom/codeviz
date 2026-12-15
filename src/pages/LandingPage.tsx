import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { BrandLogo } from '../components/BrandLogo';
import { CourseTile } from '../components/CourseTile';
import { LabArt } from '../components/LabArt';
import { COURSES, VISUALIZER_LINKS } from '../data/catalog';
import { BINARY_SEARCH_CODE, generateBinarySearchSteps } from '../lib/binarySearch';

const values = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
// Show each midpoint calculation and the final match from the shared engine.
const trace = generateBinarySearchSteps(values, 23);
const midpoints = trace.filter(step => step.line === 4);
const match = trace.find(step => step.foundIdx !== null)!;
const states = [...midpoints, match];

export const LandingPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = states[index];
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === states.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [playing, index]);
  const jump = (i: number) => { setPlaying(false); setIndex(Math.max(0, Math.min(states.length-1,i))); };
  return <div className="cv-public">
    <PublicNavbar/>
    <main className="cv-landing">
      <section className="cv-hero">
        <div className="cv-intro">
          <span className="cv-pill">{COURSES.length} free courses · {VISUALIZER_LINKS.length} visual labs</span>
          <h1>Read the code.<br/><span>See what changes.</span></h1>
          <p>Move through a worked example one line at a time. Watch a value change, follow a pointer, or discover which rows survive a join.</p>
          <div className="cv-actions"><Link className="cv-button" to="/courses">Start Learning Free <span aria-hidden="true">→</span></Link>
            <Link className="cv-button-secondary" to="/workspace">Open Workspace</Link></div>
        </div>
        <div className="cv-trace" aria-label="Interactive binary search preview">
          <div className="cv-trace-head"><strong>binary_search.py</strong><span>Step {index+1} of {states.length}</span></div>
          <div className="cv-trace-body">
            <pre className="cv-code"><code>{BINARY_SEARCH_CODE.map((line,i)=><span key={i} className={step.line===i+1?'cv-line active':'cv-line'}><i>{i+1}</i>{line}</span>)}</code></pre>
            <div className="cv-state">
              <div className="cv-chips"><span>target = 23</span><span>low = {step.low}</span><span>mid = {step.mid}</span><span>high = {step.high}</span></div>
              <div className="cv-array">{values.map((v,i)=><div key={i} className={'cv-slot'+(i===step.mid?' current':'')}><small>{i}</small><b>{v}</b><em>{[i===step.low?'L':'',i===step.mid?'M':'',i===step.high?'H':''].filter(Boolean).join('/')}</em></div>)}</div>
              <p className="cv-note" role="status">{step.note}</p>
              <div className="cv-controls">
                <button type="button" aria-label="Reset" onClick={()=>jump(0)}>↺</button>
                <button type="button" aria-label="Previous Step" disabled={index===0} onClick={()=>jump(index-1)}>‹</button>
                <button type="button" className="cv-play" onClick={()=>{if(index===states.length-1&&!playing)setIndex(0);setPlaying(!playing);}}>{playing?'Pause':'Play'}</button>
                <button type="button" aria-label="Next Step" disabled={index===states.length-1} onClick={()=>jump(index+1)}>›</button>
                <div className="cv-jumps">{states.map((_,i)=><button type="button" key={i} aria-label={`Jump to step ${i+1}`} aria-pressed={i===index} onClick={()=>jump(i)}>{i+1}</button>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cv-section" id="tracks">
        <div className="cv-section-head"><div><h2>{COURSES.length} free courses</h2><p>Visual curriculum · Learn by seeing, one step at a time.</p></div>
          <Link className="cv-button-secondary" to="/courses">View Full Catalog →</Link></div>
        <div className="cv-course-grid">{COURSES.map(c=><CourseTile key={c.slug} course={c}/>)}</div>
      </section>
      <section className="cv-section" id="internships">
        <div className="cv-section-head"><div><h2>Concept Visualizers &amp; Workspace</h2><p>Explore interactive labs and build a deeper understanding.</p></div></div>
        <div className="cv-lab-grid">{VISUALIZER_LINKS.map(v=><Link key={v.path} className="cv-lab-tile" to={v.path}>
          <div className="cv-lab-art"><LabArt kind={v.path.split('/').pop() || ''}/></div><strong>{v.title}</strong><span>{v.category} <b aria-hidden="true">→</b></span>
        </Link>)}</div>
        <div className="cv-bottom-actions"><Link className="cv-button" to="/visualize">All Visualizers →</Link><Link className="cv-button-secondary" to="/practice">Practice Quiz →</Link><Link className="cv-button-secondary" to="/internships">Internships (Demo) →</Link></div>
      </section>
    </main>
    <footer className="cv-footer"><BrandLogo size="sm"/><div><Link to="/courses">Courses</Link><Link to="/workspace">Workspace</Link><Link to="/support">FAQ &amp; Support</Link><Link to="/pricing">Future Plans (Inactive)</Link><Link to="/admin">Admin Demo</Link></div></footer>
  </div>;
};
