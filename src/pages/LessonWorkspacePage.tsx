import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PythonWorkspace, aliasExample } from '../codeviz-six/CodeVizViews';
import { chrome } from '../codeviz-six/adapters';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';
import { useAppState } from '../state/AppContext';
import { LegacyLessonWorkspacePage } from './LegacyLessonWorkspacePage';

export const LessonWorkspacePage: React.FC<{forceMobile?: boolean}> = ({forceMobile=false}) => {
  const [params] = useSearchParams();
  const {state,toggleLessonComplete,toggleProblemComplete,recordQuizAnswer,isFirebaseConfigured} = useAppState();
  const course = COURSES.find(item=>item.slug==='python')!;
  const lesson = getOrderedCourseLessons(course).find(item=>item.id==='py-3')!;
  const module = course.modules.find(item=>item.id===lesson.moduleId)!;
  const section = course.sections?.find(item=>item.id===lesson.sectionId);
  const ordered = getOrderedCourseLessons(course).filter(item=>item.availability!=='planned');
  const lessonIndex = ordered.findIndex(item=>item.id===lesson.id);
  const problemIds = lesson.problemIds || module.problemIds || [];
  const problems = (course.codingProblems || []).filter(item=>problemIds.includes(item.id));
  const [frame,setFrame] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [speed,setSpeed] = useState(1);
  const [practiceIndex,setPracticeIndex] = useState(0);
  const [draft,setDraft] = useState('');
  const [choice,setChoice] = useState<number|null>(null);
  const [checked,setChecked] = useState(false);
  const activeProblem = problems[practiceIndex];
  const key = activeProblem ? `codeviz_draft_${isFirebaseConfigured?`account:${state.user.uid??'guest'}:`:''}${activeProblem.id}` : '';
  useEffect(()=>{if(!playing)return;if(frame>=aliasExample.length-1){setPlaying(false);return;}const timer=window.setTimeout(()=>setFrame(index=>index+1),1200/speed);return()=>window.clearTimeout(timer);},[playing,frame,speed]);
  useEffect(()=>{if(!activeProblem)return;try{setDraft(localStorage.getItem(key)??activeProblem.starterCode)}catch{setDraft(activeProblem.starterCode)}},[activeProblem?.id,key]);
  if (forceMobile || params.get('course')!=='python' || params.get('lesson')!=='py-3') return <LegacyLessonWorkspacePage forceMobile={forceMobile}/>;
  const notes = () => {const text=[lesson.title,lesson.objective,lesson.explanation,'',lesson.codeExample||'',...(lesson.walkthroughSteps||[])].join('\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${lesson.id}-notes.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  const quickCheck = lesson.quickCheck && <div><p>{lesson.quickCheck.prompt}</p>{lesson.quickCheck.options.map((option,index)=><label key={option}><input type="radio" name="py-3-check" checked={choice===index} onChange={()=>{setChoice(index);setChecked(false)}}/>{option}</label>)}<button type="button" disabled={choice===null} onClick={()=>{if(choice===null)return;recordQuizAnswer(`checkpoint:${lesson.id}`,choice,choice===lesson.quickCheck?.correctIndex);setChecked(true)}}>Check Answer</button>{checked&&<p>{choice===lesson.quickCheck.correctIndex?'Correct.':'Try again.'} {lesson.quickCheck.explanation}</p>}</div>;
  return <PythonWorkspace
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
    playback={{index:frame,length:aliasExample.length,playing,speed,seek:index=>{setPlaying(false);setFrame(index)},toggle:()=>setPlaying(value=>!value),setSpeed,reset:()=>{setPlaying(false);setFrame(0)}}}
    why={<p>{lesson.whyItMatters}</p>}
    problems={problems.map(problem=>({id:problem.id,title:problem.title,starter:problem.starterCode,
      description:<div><p>{problem.statement}</p><p><strong>Input:</strong> {problem.inputDescription}</p><p><strong>Output:</strong> {problem.outputDescription}</p><p><strong>Constraints:</strong> {problem.constraints.join(' · ')}</p></div>,
      sample:<div>{problem.samples.map((item,index)=><pre key={index}>Input: {item.input}{"\n"}Output: {item.output}</pre>)}</div>,
      hints:<ol>{problem.hints.map(item=><li key={item}>{item}</li>)}</ol>,
      walkthrough:<ol>{problem.visualWalkthrough.map(item=><li key={item}>{item}</li>)}</ol>,
      solution:<pre>{problem.referenceSolution}</pre>,
    }))}
    practiceIndex={practiceIndex} setPracticeIndex={setPracticeIndex}
    scratchpad={{value:draft,onChange:value=>{setDraft(value);try{localStorage.setItem(key,value)}catch{}},reset:()=>{setDraft(activeProblem.starterCode);try{localStorage.setItem(key,activeProblem.starterCode)}catch{}}}}
    executionNotice={<><strong>Code Execution Unavailable:</strong> This client-only prototype does not execute learner code or auto-grade submissions. Use the starter code, sample walkthrough, hints, and reference solution for guided practice.</>}
    executionControls={activeProblem&&<label><input type="checkbox" checked={state.completedProblems.includes(activeProblem.id)} onChange={()=>toggleProblemComplete(activeProblem.id)}/> Mark problem complete</label>}
  />;
};
