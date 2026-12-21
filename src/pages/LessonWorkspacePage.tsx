import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { PythonWorkspace, aliasExample, usePlayback } from '../codeviz-six/CodeVizViews';
import { chrome } from '../codeviz-six/adapters';
import { GlossaryPanel } from '../components/GlossaryPanel';
import { StudyGuideView } from '../components/StudyGuideView';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';
import { downloadLessonNotes } from '../lib/lessonNotes';
import { useScratchpad } from '../lib/useScratchpad';
import { useAppState } from '../state/AppContext';
import { LegacyLessonWorkspacePage } from './LegacyLessonWorkspacePage';
import '../styles/print.css';

export const LessonWorkspacePage: React.FC<{forceMobile?: boolean}> = ({forceMobile=false}) => {
  const [params] = useSearchParams();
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
  const {state,toggleLessonComplete,toggleProblemComplete,recordQuizAnswer,isFirebaseConfigured} = useAppState();
  const course = COURSES.find(item=>item.slug==='python')!;
  const lesson = getOrderedCourseLessons(course).find(item=>item.id==='py-3')!;
  const module = course.modules.find(item=>item.id===lesson.moduleId)!;
  const section = course.sections?.find(item=>item.id===lesson.sectionId);
  const ordered = getOrderedCourseLessons(course).filter(item=>item.availability!=='planned');
  const lessonIndex = ordered.findIndex(item=>item.id===lesson.id);
  const problemIds = lesson.problemIds || module.problemIds || [];
  const problems = (course.codingProblems || []).filter(item=>problemIds.includes(item.id));
  const playback = usePlayback(aliasExample.length, 1200);
  const [practiceIndex,setPracticeIndex] = useState(0);
  const [choice,setChoice] = useState<number|null>(null);
  const [checked,setChecked] = useState(false);
  useEffect(() => {
    const saved = state.quizAnswers[`checkpoint:${lesson.id}`];
    if (saved) { setChoice(saved.selectedIndex); setChecked(true); }
  }, [state.quizAnswers, lesson.id]);
  const activeProblem = problems[practiceIndex];
  const key = activeProblem ? `codeviz_draft_${isFirebaseConfigured?`account:${state.user.uid??'guest'}:`:''}${activeProblem.id}` : '';
  const pad = useScratchpad(key, activeProblem?.starterCode);
  const notes = () => { downloadLessonNotes(course.slug, lesson.id); };

  const openLesson = (lessonId: string) => {
    const target = COURSES.flatMap(item => getOrderedCourseLessons(item)).find(item => item.id === lessonId);
    if (target?.route) navigate(target.route);
  };
  const quickCheck = lesson.quickCheck && <div><p>{lesson.quickCheck.prompt}</p>{lesson.quickCheck.options.map((option,index)=><label key={option}><input type="radio" name="py-3-check" checked={choice===index} onChange={()=>{setChoice(index);setChecked(false)}}/>{option}</label>)}<button type="button" disabled={choice===null} onClick={()=>{if(choice===null)return;recordQuizAnswer(`checkpoint:${lesson.id}`,choice,choice===lesson.quickCheck?.correctIndex);setChecked(true)}}>Check Answer</button>{checked&&<p role="status">{choice===lesson.quickCheck.correctIndex?'Correct.':'Try again.'} {lesson.quickCheck.explanation}</p>}</div>;
  return <>
    <PythonWorkspace
    chrome={chrome} breadcrumbs={[{label:course.title,href:'/courses/python'},{label:lesson.title}]}
    completed={state.completedLessons.includes(lesson.id)} toggleCompleted={()=>toggleLessonComplete(lesson.id)}
    quiz={{label:'Quiz',href:`/practice?course=python&module=${module.id}`}}
    notes={{label:'Download lesson notes',run:notes}}
    title={lesson.title} moduleLabel={`${section?.title||''} · ${module.title}`} duration={`${lesson.type} · ${lesson.duration}`}
    previous={{label:'← Prev Lesson',href:ordered[lessonIndex-1]?.route,disabled:lessonIndex===0}}
    next={{label:'Next Lesson →',href:ordered[lessonIndex+1]?.route||'/practice?course=python'}}
    lines={(lesson.codeExample||'').split('\n')} concept={lesson.conceptOneSentence||lesson.objective}
    walkthrough={<ol>{lesson.walkthroughSteps?.map(item=><li key={item}>{item}</li>)}</ol>}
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
    executionNotice={<>{pad.undo && <button type="button" onClick={pad.undo}>Undo reset</button>}{pad.failed && <p role="alert">Draft storage unavailable. Copy your work before leaving.</p>}<strong>Code Execution Unavailable:</strong> Code running is not available here yet. Read the steps, try the starter code, and compare with the solution.</>}
    executionControls={activeProblem&&<label><input type="checkbox" checked={state.completedProblems.includes(activeProblem.id)} onChange={()=>toggleProblemComplete(activeProblem.id)}/> I practiced this problem</label>}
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
  </>;
};
