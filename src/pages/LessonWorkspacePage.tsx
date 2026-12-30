import React, { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { PythonWorkspace, aliasExample, usePlayback } from '../codeviz-six/CodeVizViews';
import { chrome } from '../codeviz-six/adapters';
import { GlossaryPanel } from '../components/GlossaryPanel';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { StudyGuideView } from '../components/StudyGuideView';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';
import { downloadLessonNotes } from '../lib/lessonNotes';
import { useScratchpad } from '../lib/useScratchpad';
import { useAppState } from '../state/AppContext';
import {
  LegacyLessonWorkspacePage,
  WorkspacePlaybackStyles,
  WorkspaceViewPicker,
  workspaceFocusModes,
  workspacePanes,
  type WorkspaceFocus,
  type WorkspacePane,
} from './LegacyLessonWorkspacePage';
import '../styles/print.css';

export const LessonWorkspacePage: React.FC<{forceMobile?: boolean}> = ({forceMobile=false}) => {
  const [params] = useSearchParams();
  if (!params.has('course') && !params.has('lesson')) {
    const python = COURSES.find(course => course.slug === 'python');
    const firstLesson = python && getOrderedCourseLessons(python).find(lesson => lesson.availability !== 'planned');
    if (python && firstLesson) {
      const next = new URLSearchParams(params);
      next.set('course', python.slug);
      next.set('lesson', firstLesson.id);
      return <Navigate replace to={{ search: next.toString() }} />;
    }
  }
  if (params.get('course') === 'dsa' && params.has('lesson')) {
    const nonlinear = COURSES.find(course => course.slug === 'dsa-nonlinear');
    if (nonlinear?.modules.some(mod => mod.lessons.some(lesson => lesson.id === params.get('lesson')))) {
      const next = new URLSearchParams(params);
      next.set('course', nonlinear.slug);
      return <Navigate replace to={{ search: next.toString() }} />;
    }
  }
  if (forceMobile || params.get('course') !== 'python' || params.get('lesson') !== 'py-3') {
    return <LegacyLessonWorkspacePage key={params.toString()} forceMobile={forceMobile}/>;
  }
  return <AliasingLesson/>;
};

const AliasingLesson = () => {
  const navigate = useNavigate();
  const {state,toggleLessonComplete,toggleProblemComplete,markProblemVerified,recordQuizAnswer,isFirebaseConfigured} = useAppState();
  const course = COURSES.find(item=>item.slug==='python')!;
  const lesson = getOrderedCourseLessons(course).find(item=>item.id==='py-3')!;
  const module = course.modules.find(item=>item.id===lesson.moduleId)!;
  const section = course.sections?.find(item=>item.id===lesson.sectionId);
  const ordered = getOrderedCourseLessons(course).filter(item=>item.availability!=='planned');
  const lessonIndex = ordered.findIndex(item=>item.id===lesson.id);
  const problemIds = lesson.problemIds || module.problemIds || [];
  const problems = (course.codingProblems || []).filter(item=>problemIds.includes(item.id));
  const playback = usePlayback(aliasExample.length, 1200);
  const studioRef = useRef<HTMLDivElement>(null);
  const [pane, setPane] = useState<WorkspacePane>('canvas');
  const [focus, setFocus] = useState<WorkspaceFocus>('split');
  const [practiceIndex,setPracticeIndex] = useState(0);
  const [choice,setChoice] = useState<number|null>(null);
  const [checked,setChecked] = useState(false);
  const savedQuickCheck = state.quizAnswers[`checkpoint-${lesson.id}`];
  useEffect(() => {
    setChoice(null);
    setChecked(false);
  }, [lesson.id]);
  const activeProblem = problems[practiceIndex];
  const key = activeProblem ? `codeviz_draft_${isFirebaseConfigured?`account:${state.user.uid??'guest'}:`:''}${activeProblem.id}` : '';
  const pad = useScratchpad(key, activeProblem?.starterCode);
  const notes = () => { downloadLessonNotes(course.slug, lesson.id); };

  const openLesson = (lessonId: string) => {
    const target = COURSES.flatMap(item => getOrderedCourseLessons(item)).find(item => item.id === lessonId);
    if (target?.route) navigate(target.route);
  };
  const quickCheck = lesson.quickCheck && <div><p>{lesson.quickCheck.prompt}</p>{savedQuickCheck && !checked && <p className="text-xs text-on-surface-variant mb-2">Previously answered in Practice — test your recall or <button type="button" className="underline text-primary-ink font-medium" onClick={() => { setChoice(savedQuickCheck.selectedIndex); setChecked(true); }}>show saved answer</button>.</p>}{lesson.quickCheck.options.map((option,index)=><label key={option}><input type="radio" name="py-3-check" checked={choice===index} onChange={()=>{setChoice(index);setChecked(false)}}/>{option}</label>)}<div className="flex flex-wrap items-center gap-2"><button type="button" disabled={choice===null} onClick={()=>{if(choice===null)return;recordQuizAnswer(`checkpoint-${lesson.id}`,choice,choice===lesson.quickCheck?.correctIndex);setChecked(true)}}>Check Answer</button>{checked && <button type="button" onClick={() => { setChoice(null); setChecked(false); }}>Try Again</button>}</div>{checked&&<p role="status">{choice===lesson.quickCheck.correctIndex?'Correct.':'Try again.'} {lesson.quickCheck.explanation}</p>}</div>;
  const walkthrough = lesson.walkthroughSteps?.length ? (
    <div className="max-w-[65ch] space-y-2">
      <ol className="list-decimal pl-5">
        {lesson.walkthroughSteps.map(item => <li key={item}>{item}</li>)}
      </ol>
      <button type="button" className="cv6-button cv6-outline min-h-[44px]" onClick={() => {
        playback.seek(0);
        setPane('canvas');
        if (focus === 'code') setFocus('split');
        requestAnimationFrame(() => studioRef.current?.querySelector<HTMLElement>('.cv6-canvas button[aria-label="Play"]')?.focus());
      }}>Start step walkthrough</button>
    </div>
  ) : <p>The written walkthrough is unavailable for this lesson.</p>;

  return <div ref={studioRef} data-workspace-studio="alias" data-pane={pane} data-focus={focus}
    className="bg-background [--workspace-dock-background:var(--cv-color-surface)] [--workspace-dock-border:var(--cv-color-outline-variant)]">
    <WorkspacePlaybackStyles scope="alias" />
    <style>{`
      [data-workspace-studio="alias"] .cv6-lesson-head + .cv6-work-grid :is(.cv6-explanation, .cv6-concept p, .cv6-callout, .cv6-accordion p) {
        max-width: 65ch;
      }
      @media (min-width: 768px) {
        [data-workspace-studio="alias"]:is([data-focus="code"], [data-focus="canvas"]) .cv6-lesson-head + .cv6-work-grid { grid-template-columns: minmax(0, 1fr); }
        [data-workspace-studio="alias"][data-focus="code"] .cv6-lesson-head + .cv6-work-grid > :nth-child(2),
        [data-workspace-studio="alias"][data-focus="canvas"] .cv6-lesson-head + .cv6-work-grid > :first-child { display: none; }
      }
      @media (width < 768px) {
        [data-workspace-studio="alias"][data-pane="canvas"] { padding-bottom: 8rem; }
        [data-workspace-studio="alias"]:is([data-pane="code"], [data-pane="explain"]) .cv6-lesson-head + .cv6-work-grid > :nth-child(2),
        [data-workspace-studio="alias"][data-pane="canvas"] .cv6-lesson-head + .cv6-work-grid > :first-child,
        [data-workspace-studio="alias"][data-pane="explain"] .cv6-lesson-head + .cv6-work-grid > :first-child > :is(.cv6-code, .cv6-panel-label),
        [data-workspace-studio="alias"][data-pane="code"] .cv6-lesson-head + .cv6-work-grid > :first-child > :is(.cv6-segments, .cv6-explanation) { display: none; }
      }
    `}</style>
    <WorkspaceViewPicker<WorkspacePane> label="Workspace pane" options={workspacePanes} value={pane}
      onChange={setPane} className="mx-auto max-w-[1440px] px-4 pt-3 md:hidden" />
    <WorkspaceViewPicker<WorkspaceFocus> label="Workspace focus" options={workspaceFocusModes} value={focus}
      onChange={setFocus} className="mx-auto hidden max-w-[1440px] px-4 pt-3 md:flex" />
    <PythonWorkspace
    chrome={chrome} breadcrumbs={[{label:course.title,href:'/courses/python'},{label:lesson.title}]}
    completed={state.completedLessons.includes(lesson.id)} toggleCompleted={()=>toggleLessonComplete(lesson.id)}
    quiz={{label:'Quiz',href:`/practice?course=python&module=${module.id}`}}
    notes={{label:'Download lesson notes',run:notes}}
    title={lesson.title} moduleLabel={`${section?.title||''} · ${module.title}`} duration={`${lesson.type} · ${lesson.duration}`}
    previous={{label:'← Prev Lesson',href:ordered[lessonIndex-1]?.route,disabled:lessonIndex===0}}
    next={{label:'Next Lesson →',href:ordered[lessonIndex+1]?.route||'/practice?course=python'}}
    lines={(lesson.codeExample||'').split('\n')} concept={lesson.conceptOneSentence||lesson.objective}
    walkthrough={walkthrough}
    mistake={<div><pre>{lesson.commonMistake?.wrongCode}</pre><pre>{lesson.commonMistake?.fixedCode}</pre><p>{lesson.commonMistake?.explanation}</p></div>}
    quickCheck={quickCheck} frames={aliasExample}
    playback={playback}
    why={<div><p><strong>Objective:</strong> {lesson.objective}</p><p>{lesson.whyItMatters}</p>{lesson.visualizerRoute&&<a href={lesson.visualizerRoute}>Open related visualizer</a>}</div>}
    problems={problems.map(problem=>({id:problem.id,title:problem.title,starter:problem.starterCode,
      description:<div><p>{problem.statement}</p><p><strong>Input:</strong> {problem.inputDescription}</p><p><strong>Output:</strong> {problem.outputDescription}</p><p><strong>Constraints:</strong> {problem.constraints.join(' · ')}</p><p><strong>Edge cases:</strong> {problem.edgeCases.join(' ')}</p></div>,
      sample:<div>{problem.samples.map((item,index)=><div key={index}><pre>Input: {item.input}{"\n"}Output: {item.output}</pre><p>{item.explanation}</p></div>)}</div>,
      hints:<ol>{problem.hints.map(item=><li key={item}>{item}</li>)}</ol>,
      walkthrough:<ol>{problem.visualWalkthrough.map(item=><li key={item}>{item}</li>)}</ol>,
      solution:<pre>{problem.referenceSolution}</pre>,
    }))}
    practiceIndex={practiceIndex} setPracticeIndex={setPracticeIndex}
    scratchpad={{value:pad.value,onChange:pad.change,reset:pad.reset}}
    executionNotice={<>{pad.undo && <button type="button" onClick={pad.undo}>Undo reset</button>}{pad.failed && <p role="alert">Draft storage unavailable. Copy your work before leaving.</p>}<strong>Browser Python Sandbox (Pyodide):</strong> Runs locally in your browser via WebAssembly (5s timeout). First run loads the Python runtime.</>}
    executionControls={activeProblem&&<div className="space-y-3"><PythonCodeRunnerPanel code={pad.value} samples={activeProblem.samples} problemId={activeProblem.id} isVerified={state.verifiedProblems.includes(activeProblem.id)} onVerified={markProblemVerified}/><label className="inline-flex items-center gap-2"><input type="checkbox" checked={state.completedProblems.includes(activeProblem.id)} onChange={()=>toggleProblemComplete(activeProblem.id)}/> I practiced this problem</label></div>}
    />
    <section className="cv6-container flex flex-col gap-6 py-8" aria-label="Lesson study resources">
      <details className="cv6-accordion" open>
        <summary>Plain-language glossary</summary>
        <GlossaryPanel initialTrack="python" onSelectLesson={openLesson} />
      </details>
      <details className="cv6-accordion" open>
        <summary>Track study guide</summary>
        <StudyGuideView trackSlug="python" onSelectLesson={openLesson} onPrint={() => window.print()} />
      </details>
    </section>
  </div>;
};
