import { Link } from 'react-router-dom';

import React, { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { useOptionalTheme } from '../state/ThemeContext';
import { UnifiedTopBar } from '../components/UnifiedNavShell';
import { SiteFooter } from '../components/SiteFooter';
import { useActiveLineGlide } from '../lib/useScrubGuard';
import {
  LandingIntroStageRibbon,
  LandingProofStrip,
  useLandingIntro,
} from '../components/LandingIntroHero';

import './codeviz-six.css';



// Presentation-only contract. Bind these props to the existing application stores,

// router and simulation engine. Never seed production with screenshot demo values.

export type Action = { label: string; href?: string; run?: () => void; disabled?: boolean };

export type DiagramKind = 'python'|'search'|'sort'|'linear'|'tree'|'traces'|'pointer'|'sql'|'postgres'|'decision'|'function'|'errors';

export type Course = {

  id: string; title: string; description: string; category: string; level: string; searchText?: string;

  icon?: string; diagram: DiagramKind; duration: string; modules: number; lessons: number;

  problems: number; completed: number; free: boolean; saved: boolean;

  open: Action; syllabus: Action; visualizer: Action; toggleSaved: () => void;

};

export type Lab = { title: string; subtitle: string; diagram: DiagramKind; action: Action };

export type NavItem = Action & { icon?: string; active?: boolean; count?: number; note?: string };

export type Chrome = { logo: string; home: string; nav: NavItem[]; footer: Action[]; dashboard: Action; admin?: Action; notifications?: Action; courseMenu?: ReactNode };

const icons: Record<string,string[]> = {

 home:['M3 10l9-7 9 7','M5 9v11h5v-7h4v7h5V9'], book:['M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z','M12 7v14'], code:['M9 6l-6 6 6 6','M15 6l6 6-6 6','M14 3l-4 18'], target:['M20 12a8 8 0 1 1-8-8','M16 12a4 4 0 1 1-4-4','M12 12l8-8','M20 4h-5','M20 4v5'], briefcase:['M3 8h18v12H3z','M8 8V4h8v4','M3 13h18'], chart:['M4 20V12h3v8','M10 20V8h3v12','M16 20V4h3v16'], bell:['M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8','M10 20h4'], help:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20','M9 9a3 3 0 1 1 3 3v2','M12 17h.01'], grid:['M3 3h7v7H3z','M14 3h7v7h-7z','M3 14h7v7H3z','M14 14h7v7h-7z'], layers:['M12 2l10 6-10 6L2 8z','M2 12l10 6 10-6','M2 16l10 6 10-6'], clock:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20','M12 6v6l4 2'], play:['M8 5l12 7-12 7z'], pause:['M9 5v14','M15 5v14'], next:['M5 5l10 7-10 7z','M19 5v14'], prev:['M19 5l-10 7 10 7z','M5 5v14'], reset:['M3 11a9 9 0 1 1 2 7','M3 4v7h7'], chevron:['M9 18l6-6-6-6'], down:['M6 9l6 6 6-6'], search:['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16','M17 17l5 5'], bookmark:['M6 3h12v18l-6-4-6 4z'], cap:['M2 9l10-5 10 5-10 5z','M6 11v6l6 3 6-3v-6'], check:['M5 12l5 5L20 7'], arrow:['M3 12h17','M14 6l6 6-6 6'], settings:['M12 3v3','M12 18v3','M3 12h3','M18 12h3','M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10']

};

export function Icon({name, size=18}:{name:string;size?:number}) {return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{(icons[name]||icons.chevron).map((d,i)=><path key={i} d={d}/>)}</svg>}

export function Button({action,kind='primary',icon,current}:{action:Action;kind?:'primary'|'outline'|'violet'|'quiet';icon?:string;current?:boolean}){const cls=`cv6-button cv6-${kind} min-h-[44px] sm:min-h-[40px]`;const contents=<>{icon&&<Icon name={icon}/>}<span>{action.label}</span></>;return action.href&&!action.disabled?<Link aria-label={icon==="bell"?action.label:undefined} aria-current={current?'page':undefined} className={cls} to={action.href} onClick={action.run}>{contents}</Link>:<button className={cls} type="button" disabled={action.disabled||!action.run} onClick={action.run}>{contents}</button>}

export function Panel({children,className=''}:{children:ReactNode;className?:string}){return <section className={`cv6-panel ${className}`}>{children}</section>}

export function Chip({children,tone='blue'}:{children:ReactNode;tone?:'blue'|'violet'|'green'|'neutral'}){return <span className={`cv6-chip cv6-chip-${tone}`}>{children}</span>}

export function Heading({title,sub,right}:{title:string;sub?:string;right?:ReactNode}){return <div className="cv6-heading"><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{right}</div>}

export const pct=(done:number,total:number)=>total>0?Math.max(0,Math.min(100,Math.round(100*done/total))):0;

export function Progress({value}:{value:number}){return <div className="cv6-progress" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}><span style={{width:`${Math.max(0,Math.min(100,value))}%`}}/></div>}

export function Logo({chrome}:{chrome:Chrome}){return <Link className="cv6-logo" to={chrome.home} aria-label={chrome.home === '/dashboard' ? 'CodeViz Dashboard' : 'CodeViz home'}><img src={chrome.logo} alt="CodeViz"/></Link>}

export function Cv6ThemeButton({ compact = false }: { compact?: boolean }) {
  const themeCtx = useOptionalTheme();
  const [fallbackDark, setFallbackDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
  );
  const isDark = themeCtx ? themeCtx.resolvedTheme === 'dark' : fallbackDark;
  const toggle = () => {
    const next = isDark ? 'light' : 'dark';
    if (themeCtx) {
      themeCtx.setTheme(next);
    } else {
      setFallbackDark(next === 'dark');
      if (typeof document !== 'undefined') document.documentElement.dataset.theme = next;
    }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={compact ? 'cv6-icon-button' : 'cv6-button cv6-outline'}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}

export function Header({chrome:_chrome,active:_active}:{chrome:Chrome;active?:string}){return <UnifiedTopBar />}

export function Footer({chrome:_chrome}:{chrome:Chrome}){return <SiteFooter />}

export function Crumbs({chrome,items,right}:{chrome:Chrome;items:Action[];right?:ReactNode}){return <header className="cv6-header cv6-crumb-header"><a className="cv6-skip-link" href="#main-content">Skip to content</a><Logo chrome={chrome}/><nav aria-label="Breadcrumb" className="cv6-crumbs">{items.map(a=><React.Fragment key={a.label}><span aria-hidden="true">/</span><Button action={a} kind="quiet"/></React.Fragment>)}</nav><div className="cv6-header-actions">{right}</div></header>}



// Original flat SVG/HTML diagrams. No screenshot backgrounds or cropped UI.

export function Diagram({kind}:{kind:DiagramKind}){

 const blue='#2563EB', inkBlue='#1D4ED8', violet='#8B5CF6', inkViolet='#6D28D9', pale='#E8EFFF';

 const cell=(x:number,y:number,w:number,t:string|number,active=false)=> <g key={`${x}-${y}`}><rect x={x} y={y} width={w} height="24" rx="4" fill={active?inkBlue:'#fff'} stroke={blue} strokeWidth="1"/><text x={x+w/2} y={y+16} textAnchor="middle" fill={active?'#fff':'#111827'} fontSize="12" fontWeight="600">{t}</text></g>;

 const label=(x:number,y:number,w:number,t:string,purple=false)=> <g><rect x={x} y={y} width={w} height="24" rx="5" fill={purple?'#F0E9FF':pale} stroke={purple?violet:blue}/><text x={x+w/2} y={y+16} fontSize="12" fontWeight="600" textAnchor="middle" fill={purple?inkViolet:inkBlue}>{t}</text></g>;

 const arrow=(x1:number,y1:number,x2:number,y2:number,c=blue)=><g stroke={c} fill="none" strokeWidth="1.5"><path d={`M${x1} ${y1}L${x2} ${y2}`}/><path d={`M${x2-6} ${y2-4}l6 4-6 4`}/></g>;

 const tree=<g stroke={blue} strokeWidth="1.4"><path d="M100 25L65 58M100 25l35 33M65 58L45 87M65 58L85 87M135 58l-20 29M135 58l20 29"/>{[[100,25,8],[65,58,3],[135,58,12],[45,87,1],[85,87,6],[115,87,10],[155,87,14]].map(([x,y,v],i)=><g key={i}><circle cx={x} cy={y} r={12} fill={i===0?inkBlue:i<3?'#CBB7FF':'white'}/><text x={x} y={y+4} textAnchor="middle" fontSize="11" fill={i===0?'white':'#111827'} stroke="none" fontWeight="600">{v}</text></g>)}</g>;

 let body:ReactNode;

 switch(kind){

 case 'python':body=<>{label(31,9,62,'x = 10')}{label(31,40,138,'arr = [2, 5, 8, 12]')}{[2,5,8,12].map((v,i)=>cell(24+i*38,78,37,v,i===2))}{[0,1,2,3].map(i=><text key={i} x={42+i*38} y="116" textAnchor="middle" fontSize="10" fill="rgb(var(--color-on-surface-variant))">{i}</text>)}</>;break;

 case 'search':case 'sort':body=<>{(kind==='search'?[2,5,8,16]:[5,3,8,4]).map((v,i)=>cell(24+i*33,48,33,v,i===(kind==='search'?3:1)))}{kind==='search'?<g fill="none" stroke={violet} strokeWidth="2"><circle cx="174" cy="43" r="13"/><path d="M184 53l14 14"/></g>:<g fill="none" stroke={violet} strokeWidth="2"><path d="M56 35Q91 3 122 35l-9-2m9 2-2-9M122 84Q91 116 56 84l9 2m-9-2 2 9"/></g>}</>;break;

 case 'tree':body=<>{tree}{[12,18,25,36,46,56].map((h,i)=><rect key={i} x={47+i*19} y={126-h*.4} width="14" height={h*.4} rx="2" fill={i>2?'#C4B5FD':'#93C5FD'} stroke={i>2?violet:blue}/>)}</>;break;

 case 'traces':body=<>{[0,1,2,3].map(i=><g key={i}><rect x={18+i*42} y="16" width="36" height="24" rx="4" fill={i===1||i===2?pale:'#fff'} stroke={i===1||i===2?blue:'#94a3b8'}/><text x={36+i*42} y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">{[4,7,2,9][i]}</text></g>)}<rect x="58" y="13" width="80" height="30" rx="6" fill="none" stroke={violet} strokeWidth="2" strokeDasharray="4 2"/><path d="M100 52L64 78M100 52l36 26" stroke={blue} strokeWidth="1.5"/>{[[100,56,'Σ=13'],[64,84,'L'],[136,84,'R']].map(([x,y,t],i)=><g key={i}><rect x={Number(x)-24} y={Number(y)} width="48" height="24" rx="5" fill={i===0?inkBlue:'#F0E9FF'} stroke={i===0?inkBlue:violet}/><text x={Number(x)} y={Number(y)+16} textAnchor="middle" fontSize="11" fontWeight="700" fill={i===0?'#fff':inkViolet}>{t}</text></g>)}</>;break;

 case 'linear':body=<>{[0,1,2].map(i=><rect key={i} x="23" y={24+i*23} width="40" height="23" rx="3" fill={pale} stroke={blue}/>)}{arrow(67,58,105,58)}{[0,1,2].map(i=><rect key={i} x={111+i*23} y="46" width="23" height="24" rx="3" fill={pale} stroke={blue}/>)}</>;break;

 case 'pointer':body=<>{label(18,12,60,'int *p')}{label(15,61,48,'p')}{arrow(64,73,109,73)}<text x="151" y="53" fontSize="10" textAnchor="middle" fontWeight="600" fill="rgb(var(--color-on-surface))">Heap (Memory)</text>{label(111,61,72,'10',true)}<text x="146" y="99" fontSize="10" textAnchor="middle" fill="rgb(var(--color-on-surface-variant))">0x7ffde3c0</text></>;break;

 case 'sql':body=<>{[0,1].map(i=><g key={i} transform={`translate(${12+i*96},10)`}><rect width="80" height="53" rx="4" fill="white" stroke={i?violet:blue}/><rect width="80" height="19" rx="4" fill={i?inkViolet:inkBlue}/><text x="40" y="13" fontSize="10" textAnchor="middle" fill="white">{i?'marks':'students'}</text><text x="40" y="33" textAnchor="middle" fontSize="11" fill="#111827">{i?'1  95':'1  Arul'}</text><text x="40" y="47" textAnchor="middle" fontSize="11" fill="#111827">{i?'2  88':'2  Bala'}</text></g>)}<circle cx="79" cy="95" r="29" fill="#93C5FD" fillOpacity=".7" stroke={blue}/><circle cx="119" cy="95" r="29" fill="#C4B5FD" fillOpacity=".7" stroke={violet}/><text x="99" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E1B4B">INNER JOIN</text></>;break;

 case 'postgres':body=<><g fill={pale} stroke={blue}><path d="M24 35v55c0 20 65 20 65 0V35"/><ellipse cx="56" cy="35" rx="32" ry="12"/><path d="M24 62c0 17 65 17 65 0" fill="none"/></g>{label(107,24,70,'ACID',true)}{label(107,65,70,'INDEX')}</>;break;

 case 'decision':body=<>{label(20,45,64,'a > b')}{arrow(85,57,114,57)}{label(119,45,64,'True',true)}</>;break;

 case 'function':body=<g fill={blue} fontSize="13" fontFamily="monospace"><text x="35" y="52">def add(a, b):</text><text x="49" y="75">return a + b</text></g>;break;

 default:body=<>{label(17,45,56,'try:')}{arrow(74,57,105,57)}{label(109,45,79,'except:',true)}</>;

 }

 return <svg className="cv6-diagram" viewBox="0 0 200 130" role="img" aria-label={`${kind} educational diagram`}>{body}</svg>;

}

function PythonMark(){return <svg className="cv6-python-mark" viewBox="0 0 32 32" aria-hidden="true"><path fill="#3476AB" d="M16 2c-7 0-7 3-7 7v3h8v2H6c-4 0-5 3-5 7s2 7 6 7h3v-5c0-4 3-6 7-6h7c3 0 5-3 5-6V9c0-4-3-7-8-7z"/><circle cx="13" cy="7" r="1.3" fill="#fff"/><path fill="#FFD343" d="M16 30c7 0 7-3 7-7v-3h-8v-2h11c4 0 5-3 5-7s-2-7-6-7h-3v5c0 4-3 6-7 6H8c-3 0-5 3-5 6v2c0 4 3 7 8 7z"/><circle cx="19" cy="25" r="1.3" fill="#fff"/></svg>}

export function CourseIcon({course}:{course:Course}){const iconName=course.diagram==='sql'?'layers':course.diagram==='tree'?'chart':course.diagram==='pointer'?'target':'code';return course.icon?<img className="cv6-course-icon" src={course.icon} alt=""/>:course.id==='python'?<PythonMark/>:<span className="cv6-iconbox"><Icon name={iconName} size={25}/></span>}

function Metadata({course,showDuration=false}:{course:Course;showDuration?:boolean}){return <div className="cv6-meta">{showDuration&&<span><Icon name="clock"/>{course.duration}</span>}<span><Icon name="book"/>{course.modules} modules</span><span><Icon name="play"/>{course.lessons} lessons</span><span><Icon name="target"/>{course.problems} problems</span></div>}

export function CourseCard({course,catalog=false}:{course:Course;catalog?:boolean}){const progress=pct(course.completed,course.lessons);return <Panel className={`cv6-course ${catalog?'cv6-catalog-card':''}`}><div className="cv6-course-main"><div className="cv6-diagram-bg"><Diagram kind={course.diagram}/></div><div className="cv6-course-copy">{catalog&&<div className="cv6-course-label"><CourseIcon course={course}/><span>{course.category} · {course.level}</span><button type="button" className="cv6-icon-button cv6-save" aria-label={course.saved?'Remove bookmark':'Bookmark course'} aria-pressed={course.saved} onClick={course.toggleSaved}><svg viewBox="0 0 24 24" width="19" height="19" fill={course.saved?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></div>}<div className="cv6-course-title">{!catalog&&<CourseIcon course={course}/>}<h3>{course.title}</h3>{course.free&&!catalog&&<Chip tone="green">Free</Chip>}</div><p>{course.description}</p><div className="cv6-meta-wrap"><Metadata course={course} showDuration={catalog}/>{catalog&&course.free&&<Chip tone="green">Free</Chip>}</div>{!catalog&&<div className="cv6-actions"><Button action={course.open}/><Button action={course.visualizer} kind="outline" icon="play"/></div>}</div></div>{catalog&&<><div className="cv6-course-progress"><div><span>Progress ({course.completed}/{course.lessons})</span><strong>{progress}%</strong></div><Progress value={progress}/></div><div className="cv6-card-footer"><Button action={course.visualizer} kind="quiet" icon="play"/><div className="cv6-actions"><Button action={course.syllabus} kind="outline"/><Button action={course.open}/></div></div></>}</Panel>}

export function Labs({labs}:{labs:Lab[]}){return <div className="cv6-lab-grid">{labs.map(l=><Panel key={l.title} className="cv6-lab"><Diagram kind={l.diagram}/><h3>{l.title}</h3><div><span>{l.subtitle}</span><Button action={{...l.action,label:`Open ${l.title}`}} kind="quiet" icon="chevron"/></div></Panel>)}</div>}



export type PlaybackModel={index:number;length:number;playing:boolean;speed:number;seek:(i:number)=>void;toggle:()=>void;setSpeed?:(v:number)=>void;reset?:()=>void};

export function Playback({model,compact=false}:{model:PlaybackModel;compact?:boolean}){const clamp=(i:number)=>Math.min(Math.max(0,i),Math.max(0,model.length-1));return <div className="cv6-playback">{!compact&&model.setSpeed&&<label className="cv6-speed">Speed <select value={model.speed} onChange={e=>model.setSpeed?.(Number(e.target.value))}>{[.5,1,1.5,2].map(v=><option key={v} value={v}>{v}×</option>)}</select></label>}<button className="cv6-icon-button" aria-label="First step" onClick={()=>model.seek(0)} disabled={model.index===0}><Icon name="prev"/></button><button className="cv6-icon-button" aria-label="Previous Step" onClick={()=>model.seek(clamp(model.index-1))} disabled={model.index===0}>‹</button><button className="cv6-icon-button cv6-play" aria-label={model.playing?'Pause':'Play'} onClick={model.toggle}><Icon name={model.playing?'pause':'play'}/></button><button className="cv6-icon-button" aria-label="Next Step" onClick={()=>model.seek(clamp(model.index+1))} disabled={model.index>=model.length-1}>›</button><button className="cv6-icon-button" aria-label="Final step" onClick={()=>model.seek(Math.max(0,model.length-1))} disabled={model.index>=model.length-1}><Icon name="next"/></button>{model.reset&&<button className="cv6-icon-button" aria-label="Reset" onClick={model.reset}><Icon name="reset"/></button>}<span className="cv6-step" role="status">Step {model.length?model.index+1:0} / {model.length}</span></div>}

export function usePlayback(length:number, interval=1000):PlaybackModel {
  const [index,setIndex]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(1);
  const timerRef=useRef<number|null>(null);
  const playingRef=useRef(false);
  const clearTimer=()=>{if(timerRef.current!==null){window.clearTimeout(timerRef.current);timerRef.current=null;}};
  useLayoutEffect(()=>{
    playingRef.current=playing;
    clearTimer();
    if(!playing)return;
    if(index>=length-1){playingRef.current=false;setPlaying(false);return;}
    timerRef.current=window.setTimeout(()=>{
      timerRef.current=null;
      if(!playingRef.current)return;
      setIndex(i=>Math.min(i+1,length-1));
    },interval/speed);
    return clearTimer;
  },[playing,index,length,speed,interval]);
  return {
    index,length,playing,speed,
    seek:i=>{playingRef.current=false;clearTimer();setPlaying(false);setIndex(Math.max(0,Math.min(i,length-1)));},
    toggle:()=>{
      if(playingRef.current){playingRef.current=false;clearTimer();setPlaying(false);}
      else{if(index>=length-1)setIndex(0);playingRef.current=true;setPlaying(true);}
    },
    setSpeed,
    reset:()=>{playingRef.current=false;clearTimer();setPlaying(false);setIndex(0);}
  };
}

function HighlightCode({line}:{line:string}){const re=/(#.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:def|while|if|elif|else|return|for|in|class|try|except|import|from|pass|True|False|None)\b|\b\d+(?:\.\d+)?\b)/g;return <>{line.split(re).map((part,i)=><span key={i} className={i%2===0?undefined:part.startsWith('#')?'cv6-token-comment':part.startsWith('"')||part.startsWith("'")?'cv6-token-string':/^\d/.test(part)?'cv6-token-number':'cv6-token-keyword'}>{part}</span>)}</>}

export function CodeLines({lines,active,highlight=true}:{lines:string[];active:number;highlight?:boolean}){const {containerRef:codeRef,metrics:glide}=useActiveLineGlide<HTMLDivElement>(active,lines.length);return <div ref={codeRef} className="cv6-code cv-code-track" role="region" aria-label="Source code">{glide&&<span aria-hidden="true" data-cv-motion="" className="cv-code-glide" style={{height:`${glide.h}px`,transform:`translate3d(0, ${glide.y}px, 0)`}}/>}{lines.map((line,i)=><div key={i} data-code-line={i+1} className={`relative z-[1] ${i+1===active?'cv6-code-active':''}`}><span aria-hidden="true">{i+1}</span><code>{highlight?<HighlightCode line={line||' '}/>:line||' '}</code></div>)}</div>}

export const BINARY_VALUES=[2,5,8,12,16,23,38,56,72,91];

export function binaryFrames(values:number[],target:number){const frames:{low:number;mid:number;high:number;line:number;message:string;found:boolean}[]=[];let low=0,high=values.length-1;while(low<=high){const mid=Math.floor((low+high)/2);frames.push({low,mid,high,line:5,message:`mid = (${low} + ${high}) // 2 = ${mid}; arr[${mid}] = ${values[mid]}`,found:values[mid]===target});if(values[mid]===target){frames.push({low,mid,high,line:7,message:`Found ${target} at index ${mid}. Return ${mid}.`,found:true});break;}if(values[mid]<target){low=mid+1;frames.push({low,mid,high,line:9,message:`${values[mid]} < ${target}, so move low = ${mid} + 1 = ${low}.`,found:false});}else{high=mid-1;}}
  if (low > high) {
    frames.push({ low, high, mid: -1, line: 12, found: false,
      message: 'Target ' + target + ' not found. Return -1.' });
  }
  return frames;
}

const binaryCode=['def binary_search(arr, target):','    low = 0','    high = len(arr) - 1','    while low <= high:','        mid = (low + high) // 2','        if arr[mid] == target:','            return mid','        elif arr[mid] < target:','            low = mid + 1','        else:','            high = mid - 1','    return -1'];

function BinaryDemo({
  pythonIcon,
  introPhase = 'settled',
  introCycle = 0,
}: {
  pythonIcon?: string;
  introPhase?: 'idle' | 'igniting' | 'settled';
  introCycle?: number;
}) {
  const frames = useMemo(() => binaryFrames(BINARY_VALUES, 23), []);
  const playback = usePlayback(frames.length);
  React.useEffect(() => {
    if (introCycle > 0) playback.reset?.();
  }, [introCycle]);
  const frame = frames[playback.index];
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const t = e.target;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (t instanceof Element && t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="dialog"]')) return;
    if (document.querySelector('[role="dialog"]')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      playback.seek(Math.min(frames.length - 1, playback.index + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      playback.seek(Math.max(0, playback.index - 1));
    } else if (e.key === ' ' && !(t instanceof Element && t.closest('button, a, [role="button"], summary'))) {
      e.preventDefault();
      playback.toggle();
    }
  };
  return (
    <section
      tabIndex={0}
      aria-label="Interactive binary search stepper (use Left and Right arrows or Space)"
      onKeyDown={handleKeyDown}
      className={`cv6-panel cv6-binary ${introPhase === 'igniting' ? 'cv6-binary-igniting' : ''}`}
    >
      <div className="cv6-binary-top">
        {pythonIcon ? <img src={pythonIcon} alt="" /> : <PythonMark />}
        <strong>binary_search.py</strong>
        <Chip>
          Step {playback.index + 1} of {frames.length}
        </Chip>
      </div>
      <div className="cv6-binary-body">
        <CodeLines lines={binaryCode} active={frame.line} />
        <div className="cv6-binary-state">
          <div className="cv6-variable-row">
            <Chip>target = 23</Chip>
            <span className="cv6-chip-lo">
              <Chip>low = {frame.low}</Chip>
            </span>
            <span className="cv6-chip-mid">
              <Chip tone="violet">mid = {frame.mid < 0 ? '' : frame.mid}</Chip>
            </span>
            <span className="cv6-chip-hi">
              <Chip>high = {frame.high}</Chip>
            </span>
          </div>
          <div className="cv6-array">
            {BINARY_VALUES.map((v, i) => (
              <div key={i} style={{ '--i': i } as React.CSSProperties}>
                <small>{i}</small>
                <strong className={i === frame.mid ? 'selected' : ''}>{v}</strong>
                <div className="cv6-array-pointer">
                  {[frame.low === i ? 'low' : '', frame.mid === i ? 'mid' : '', frame.high === i ? 'high' : '']
                    .filter(Boolean)
                    .map((s) => (
                      <span
                        key={s}
                        className={`${s === 'mid' ? 'purple cv6-ptr-mid' : s === 'low' ? 'cv6-ptr-lo' : 'cv6-ptr-hi'}`}
                      >
                        ↑<b>{s}</b>
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <div className="cv6-callout">
            <Icon name="help" />
            {frame.message}
          </div>
          <Playback model={playback} compact />
        </div>
      </div>
    </section>
  );
}



// 01 — / : intentionally match approved reference at 1024 CSS px.

export function LandingView({
  chrome,
  freeCourseCount,
  labLabel,
  start,
  workspace,
  belowFold,
}: {
  chrome: Chrome;
  freeCourseCount: number;
  labLabel: string;
  start: Action;
  workspace: Action;
  belowFold?: ReactNode;
}) {
  const intro = useLandingIntro();
  const heroRef = useRef<HTMLElement>(null);
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
    heroRef.current.style.setProperty('--spot-x', `${x}%`);
    heroRef.current.style.setProperty('--spot-y', `${y}%`);
  };
  return (
    <div data-cv-screen="01" className="cv6 cv6-landing">
      <Header chrome={chrome} />
      <main id="main-content" tabIndex={-1} className="cv6-container">
        <section
          ref={heroRef}
          onPointerMove={handleHeroPointerMove}
          className={`cv6-hero cv6-hero-stage ${intro.isActive ? 'is-intro-active' : ''}`}
        >
          <div className="cv6-hero-ambient" aria-hidden="true" />
          <div className="cv6-hero-copy">
            <p className="cv6-hero-chip cv6-reveal" style={{ '--cv6-delay': '0ms' } as React.CSSProperties}>
              {freeCourseCount} free courses · {labLabel}
            </p>
            <h1 className="cv6-reveal" style={{ '--cv6-delay': '40ms' } as React.CSSProperties}>
              Read the code.
              <br />
              <span>See what changes.</span>
            </h1>
            <p className="cv6-reveal" style={{ '--cv6-delay': '80ms' } as React.CSSProperties}>
              Move through binary search one line at a time here, or explore pointers and SQL joins in the labs below.
            </p>
            <div className="cv6-actions cv6-reveal" style={{ '--cv6-delay': '120ms' } as React.CSSProperties}>
              <Button action={start} icon="play" />
              <Button action={workspace} kind="outline" icon="code" />
            </div>
            <LandingProofStrip freeCourseCount={freeCourseCount} />
          </div>
          <div
            className="cv6-hero-visual cv6-reveal"
            style={{ '--cv6-delay': '80ms' } as React.CSSProperties}
          >
            <LandingIntroStageRibbon phase={intro.phase} cycle={intro.cycle} onReplay={intro.replay} />
            <BinaryDemo introPhase={intro.phase} introCycle={intro.cycle} />
          </div>
        </section>
        {belowFold}
      </main>
    </div>
  );
}
