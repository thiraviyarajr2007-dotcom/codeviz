import { Link } from 'react-router-dom';

import React, { useEffect, useMemo, useState, type ReactNode } from 'react';

import './codeviz-six.css';



// Presentation-only contract. Bind these props to the existing application stores,

// router and simulation engine. Never seed production with screenshot demo values.

export type Action = { label: string; href?: string; run?: () => void; disabled?: boolean };

export type DiagramKind = 'python'|'search'|'sort'|'linear'|'tree'|'pointer'|'sql'|'postgres'|'decision'|'function'|'errors';

export type Course = {

  id: string; title: string; description: string; category: string; level: string; searchText?: string;

  icon?: string; diagram: DiagramKind; duration: string; modules: number; lessons: number;

  problems: number; completed: number; free: boolean; saved: boolean;

  open: Action; syllabus: Action; visualizer: Action; toggleSaved: () => void;

};

export type Lab = { title: string; subtitle: string; diagram: DiagramKind; action: Action };

export type NavItem = Action & { icon?: string; active?: boolean; count?: number; note?: string };

export type Chrome = { logo: string; home: string; nav: NavItem[]; footer: Action[]; dashboard: Action; admin: Action; notifications?: Action; courseMenu?: ReactNode };

const icons: Record<string,string[]> = {

 home:['M3 10l9-7 9 7','M5 9v11h5v-7h4v7h5V9'], book:['M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z','M12 7v14'], code:['M9 6l-6 6 6 6','M15 6l6 6-6 6','M14 3l-4 18'], target:['M20 12a8 8 0 1 1-8-8','M16 12a4 4 0 1 1-4-4','M12 12l8-8','M20 4h-5','M20 4v5'], briefcase:['M3 8h18v12H3z','M8 8V4h8v4','M3 13h18'], chart:['M4 20V12h3v8','M10 20V8h3v12','M16 20V4h3v16'], bell:['M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8','M10 20h4'], help:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20','M9 9a3 3 0 1 1 3 3v2','M12 17h.01'], grid:['M3 3h7v7H3z','M14 3h7v7h-7z','M3 14h7v7H3z','M14 14h7v7h-7z'], layers:['M12 2l10 6-10 6L2 8z','M2 12l10 6 10-6','M2 16l10 6 10-6'], clock:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20','M12 6v6l4 2'], play:['M8 5l12 7-12 7z'], pause:['M9 5v14','M15 5v14'], next:['M5 5l10 7-10 7z','M19 5v14'], prev:['M19 5l-10 7 10 7z','M5 5v14'], reset:['M3 11a9 9 0 1 1 2 7','M3 4v7h7'], chevron:['M9 18l6-6-6-6'], down:['M6 9l6 6 6-6'], search:['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16','M17 17l5 5'], bookmark:['M6 3h12v18l-6-4-6 4z'], cap:['M2 9l10-5 10 5-10 5z','M6 11v6l6 3 6-3v-6'], check:['M5 12l5 5L20 7'], arrow:['M3 12h17','M14 6l6 6-6 6'], settings:['M12 3v3','M12 18v3','M3 12h3','M18 12h3','M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10']

};

export function Icon({name, size=18}:{name:string;size?:number}) {return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{(icons[name]||icons.chevron).map((d,i)=><path key={i} d={d}/>)}</svg>}

export function Button({action,kind='primary',icon}:{action:Action;kind?:'primary'|'outline'|'violet'|'quiet';icon?:string}){const cls=`cv6-button cv6-${kind}`;const contents=<>{icon&&<Icon name={icon}/>}<span>{action.label}</span></>;return action.href&&!action.disabled?<Link className={cls} to={action.href} onClick={action.run}>{contents}</Link>:<button className={cls} type="button" disabled={action.disabled||!action.run} onClick={action.run}>{contents}</button>}

function Panel({children,className=''}:{children:ReactNode;className?:string}){return <section className={`cv6-panel ${className}`}>{children}</section>}

function Chip({children,tone='blue'}:{children:ReactNode;tone?:'blue'|'violet'|'green'|'neutral'}){return <span className={`cv6-chip cv6-chip-${tone}`}>{children}</span>}

function Heading({title,sub,right}:{title:string;sub?:string;right?:ReactNode}){return <div className="cv6-heading"><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{right}</div>}

const pct=(done:number,total:number)=>total>0?Math.max(0,Math.min(100,Math.round(100*done/total))):0;

function Progress({value}:{value:number}){return <div className="cv6-progress" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}><span style={{width:`${Math.max(0,Math.min(100,value))}%`}}/></div>}

function Logo({chrome}:{chrome:Chrome}){return <Link className="cv6-logo" to={chrome.home}><img src={chrome.logo} alt="CodeViz"/></Link>}

function Header({chrome,active}:{chrome:Chrome;active?:string}){return <header className="cv6-header"><Logo chrome={chrome}/><nav aria-label="Main navigation" className="cv6-nav">{chrome.nav.map(n=> <React.Fragment key={n.label}>{n.label==='Courses'&&chrome.courseMenu?chrome.courseMenu:<Button action={n} kind={n.label===active?'outline':'quiet'}/>}</React.Fragment>)}</nav><div className="cv6-header-actions">{chrome.notifications&&<Button action={chrome.notifications} kind="quiet" icon="bell"/>}<Button action={chrome.dashboard} kind={active==='Courses'?'primary':'outline'}/><Button action={chrome.admin} kind={active==='Courses'?'outline':'primary'}/></div></header>}

function Footer({chrome}:{chrome:Chrome}){return <footer className="cv6-footer"><Logo chrome={chrome}/><nav aria-label="Footer">{chrome.footer.map(a=><Button key={a.label} action={a} kind="quiet"/>)}</nav></footer>}

function Crumbs({chrome,items,right}:{chrome:Chrome;items:Action[];right?:ReactNode}){return <header className="cv6-header cv6-crumb-header"><Logo chrome={chrome}/><nav aria-label="Breadcrumb" className="cv6-crumbs">{items.map(a=><React.Fragment key={a.label}><span aria-hidden="true">/</span><Button action={a} kind="quiet"/></React.Fragment>)}</nav><div className="cv6-header-actions">{right}</div></header>}



// Original flat SVG/HTML diagrams. No screenshot backgrounds or cropped UI.

export function Diagram({kind}:{kind:DiagramKind}){

 const blue='#2563EB', violet='#8B5CF6', pale='#E8EFFF';

 const cell=(x:number,y:number,w:number,t:string|number,active=false)=> <g key={`${x}-${y}`}><rect x={x} y={y} width={w} height="24" rx="4" fill={active?blue:'#fff'} stroke={blue} strokeWidth="1"/><text x={x+w/2} y={y+16} textAnchor="middle" fill={active?'#fff':'#111827'} fontSize="12" fontWeight="600">{t}</text></g>;

 const label=(x:number,y:number,w:number,t:string,purple=false)=> <g><rect x={x} y={y} width={w} height="24" rx="5" fill={purple?'#F0E9FF':pale} stroke={purple?violet:blue}/><text x={x+w/2} y={y+16} fontSize="12" fontWeight="600" textAnchor="middle" fill={purple?'#6D28D9':blue}>{t}</text></g>;

 const arrow=(x1:number,y1:number,x2:number,y2:number,c=blue)=><g stroke={c} fill="none" strokeWidth="1.5"><path d={`M${x1} ${y1}L${x2} ${y2}`}/><path d={`M${x2-6} ${y2-4}l6 4-6 4`}/></g>;

 const tree=<g stroke={blue} strokeWidth="1.4"><path d="M100 25L65 58M100 25l35 33M65 58L45 87M65 58L85 87M135 58l-20 29M135 58l20 29"/>{[[100,25,8],[65,58,3],[135,58,12],[45,87,1],[85,87,6],[115,87,10],[155,87,14]].map(([x,y,v],i)=><g key={i}><circle cx={x} cy={y} r={12} fill={i===0?blue:i<3?'#CBB7FF':'white'}/><text x={x} y={y+4} textAnchor="middle" fontSize="11" fill={i===0?'white':'#111827'} stroke="none" fontWeight="600">{v}</text></g>)}</g>;

 let body:ReactNode;

 switch(kind){

 case 'python':body=<>{label(31,9,62,'x = 10')}{label(31,40,138,'arr = [2, 5, 8, 12]')}{[2,5,8,12].map((v,i)=>cell(24+i*38,78,37,v,i===2))}{[0,1,2,3].map(i=><text key={i} x={42+i*38} y="116" textAnchor="middle" fontSize="10" fill="#64748b">{i}</text>)}</>;break;

 case 'search':case 'sort':body=<>{(kind==='search'?[2,5,8,16]:[5,3,8,4]).map((v,i)=>cell(24+i*33,48,33,v,i===(kind==='search'?3:1)))}{kind==='search'?<g fill="none" stroke={violet} strokeWidth="2"><circle cx="174" cy="43" r="13"/><path d="M184 53l14 14"/></g>:<g fill="none" stroke={violet} strokeWidth="2"><path d="M56 35Q91 3 122 35l-9-2m9 2-2-9M122 84Q91 116 56 84l9 2m-9-2 2 9"/></g>}</>;break;

 case 'tree':body=<>{tree}{[12,18,25,36,46,56].map((h,i)=><rect key={i} x={47+i*19} y={126-h*.4} width="14" height={h*.4} rx="2" fill={i>2?'#C4B5FD':'#93C5FD'} stroke={i>2?violet:blue}/>)}</>;break;

 case 'linear':body=<>{[0,1,2].map(i=><rect key={i} x="23" y={24+i*23} width="40" height="23" rx="3" fill={pale} stroke={blue}/>)}{arrow(67,58,105,58)}{[0,1,2].map(i=><rect key={i} x={111+i*23} y="46" width="23" height="24" rx="3" fill={pale} stroke={blue}/>)}</>;break;

 case 'pointer':body=<>{label(18,12,60,'int *p')}{label(15,61,48,'p')}{arrow(64,73,109,73)}<text x="151" y="53" fontSize="10" textAnchor="middle" fontWeight="600">Heap (Memory)</text>{label(111,61,72,'10',true)}<text x="146" y="99" fontSize="10" textAnchor="middle">0x7ffde3c0</text></>;break;

 case 'sql':body=<>{[0,1].map(i=><g key={i} transform={`translate(${12+i*96},10)`}><rect width="80" height="53" rx="4" fill="white" stroke={i?violet:blue}/><rect width="80" height="19" rx="4" fill={i?violet:blue}/><text x="40" y="13" fontSize="10" textAnchor="middle" fill="white">{i?'marks':'students'}</text><text x="40" y="33" textAnchor="middle" fontSize="11">{i?'1  95':'1  Arul'}</text><text x="40" y="47" textAnchor="middle" fontSize="11">{i?'2  88':'2  Bala'}</text></g>)}<circle cx="79" cy="95" r="29" fill="#93C5FD" fillOpacity=".7" stroke={blue}/><circle cx="119" cy="95" r="29" fill="#C4B5FD" fillOpacity=".7" stroke={violet}/><text x="99" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="#312E81">INNER JOIN</text></>;break;

 case 'postgres':body=<><g fill={pale} stroke={blue}><path d="M24 35v55c0 20 65 20 65 0V35"/><ellipse cx="56" cy="35" rx="32" ry="12"/><path d="M24 62c0 17 65 17 65 0" fill="none"/></g>{label(107,24,70,'ACID',true)}{label(107,65,70,'INDEX')}</>;break;

 case 'decision':body=<>{label(20,45,64,'a > b')}{arrow(85,57,114,57)}{label(119,45,64,'True',true)}</>;break;

 case 'function':body=<g fill={blue} fontSize="13" fontFamily="monospace"><text x="35" y="52">def add(a, b):</text><text x="49" y="75">return a + b</text></g>;break;

 default:body=<>{label(17,45,56,'try:')}{arrow(74,57,105,57)}{label(109,45,79,'except:',true)}</>;

 }

 return <svg className="cv6-diagram" viewBox="0 0 200 130" role="img" aria-label={`${kind} educational diagram`}>{body}</svg>;

}

function PythonMark(){return <svg className="cv6-python-mark" viewBox="0 0 32 32" aria-hidden="true"><path fill="#3476AB" d="M16 2c-7 0-7 3-7 7v3h8v2H6c-4 0-5 3-5 7s2 7 6 7h3v-5c0-4 3-6 7-6h7c3 0 5-3 5-6V9c0-4-3-7-8-7z"/><circle cx="13" cy="7" r="1.3" fill="#fff"/><path fill="#FFD343" d="M16 30c7 0 7-3 7-7v-3h-8v-2h11c4 0 5-3 5-7s-2-7-6-7h-3v5c0 4-3 6-7 6H8c-3 0-5 3-5 6v2c0 4 3 7 8 7z"/><circle cx="19" cy="25" r="1.3" fill="#fff"/></svg>}

function CourseIcon({course}:{course:Course}){return course.icon?<img className="cv6-course-icon" src={course.icon} alt=""/>:course.id==='python'?<PythonMark/>:<span className="cv6-iconbox"><Icon name={course.diagram==='sql'?'layers':course.diagram==='tree'?'layers':'code'} size={25}/></span>}

function Metadata({course,showDuration=false}:{course:Course;showDuration?:boolean}){return <div className="cv6-meta">{showDuration&&<span><Icon name="clock"/>{course.duration}</span>}<span><Icon name="book"/>{course.modules} modules</span><span><Icon name="play"/>{course.lessons} {showDuration?'available':'lessons'}</span><span><Icon name="target"/>{course.problems} problems</span></div>}

function CourseCard({course,catalog=false}:{course:Course;catalog?:boolean}){const progress=pct(course.completed,course.lessons);return <Panel className={`cv6-course ${catalog?'cv6-catalog-card':''}`}><div className="cv6-course-main"><div className="cv6-diagram-bg"><Diagram kind={course.diagram}/></div><div className="cv6-course-copy">{catalog&&<div className="cv6-course-label"><CourseIcon course={course}/><span>{course.category} · {course.level}</span><button type="button" className="cv6-icon-button cv6-save" aria-label={course.saved?'Remove bookmark':'Bookmark course'} aria-pressed={course.saved} onClick={course.toggleSaved}><svg viewBox="0 0 24 24" width="19" height="19" fill={course.saved?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></div>}<div className="cv6-course-title">{!catalog&&<CourseIcon course={course}/>}<h3>{course.title}</h3>{course.free&&!catalog&&<Chip tone="green">Free</Chip>}</div><p>{course.description}</p><div className="cv6-meta-wrap"><Metadata course={course} showDuration={catalog}/>{catalog&&course.free&&<Chip tone="green">Free</Chip>}</div>{!catalog&&<div className="cv6-actions"><Button action={course.open}/><Button action={course.visualizer} kind="outline" icon="play"/></div>}</div></div>{catalog&&<><div className="cv6-course-progress"><div><span>Progress ({course.completed}/{course.lessons})</span><strong>{progress}%</strong></div><Progress value={progress}/></div><div className="cv6-card-footer"><Button action={course.visualizer} kind="quiet" icon="play"/><div className="cv6-actions"><Button action={course.open} kind="outline"/><Button action={course.syllabus}/></div></div></>}</Panel>}

function Labs({labs}:{labs:Lab[]}){return <div className="cv6-lab-grid">{labs.map(l=><Panel key={l.title} className="cv6-lab"><Diagram kind={l.diagram}/><h3>{l.title}</h3><div><span>{l.subtitle}</span><Button action={{...l.action,label:`Open ${l.title}`}} kind="quiet" icon="chevron"/></div></Panel>)}</div>}



export type PlaybackModel={index:number;length:number;playing:boolean;speed:number;seek:(i:number)=>void;toggle:()=>void;setSpeed?:(v:number)=>void;reset?:()=>void};

function Playback({model,compact=false}:{model:PlaybackModel;compact?:boolean}){const clamp=(i:number)=>Math.min(Math.max(0,i),Math.max(0,model.length-1));return <div className="cv6-playback">{!compact&&model.setSpeed&&<label className="cv6-speed">Speed <select value={model.speed} onChange={e=>model.setSpeed?.(Number(e.target.value))}>{[.5,1,1.5,2].map(v=><option key={v} value={v}>{v}×</option>)}</select></label>}<button className="cv6-icon-button" aria-label="First step" onClick={()=>model.seek(0)} disabled={model.index===0}><Icon name="prev"/></button><button className="cv6-icon-button" aria-label="Previous Step" onClick={()=>model.seek(clamp(model.index-1))} disabled={model.index===0}>‹</button><button className="cv6-icon-button cv6-play" aria-label={model.playing?'Pause':'Play'} onClick={model.toggle}><Icon name={model.playing?'pause':'play'}/></button><button className="cv6-icon-button" aria-label="Next Step" onClick={()=>model.seek(clamp(model.index+1))} disabled={model.index>=model.length-1}>›</button><button className="cv6-icon-button" aria-label="Final step" onClick={()=>model.seek(Math.max(0,model.length-1))} disabled={model.index>=model.length-1}><Icon name="next"/></button>{model.reset&&<button className="cv6-icon-button" aria-label="Reset" onClick={model.reset}><Icon name="reset"/></button>}<span className="cv6-step">Step {model.length?model.index+1:0} / {model.length}</span></div>}

function usePlayback(length:number):PlaybackModel {const [index,setIndex]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(1);useEffect(()=>{if(!playing)return;if(index>=length-1){setPlaying(false);return;}const timer=window.setTimeout(()=>setIndex(i=>Math.min(i+1,length-1)),1000/speed);return()=>window.clearTimeout(timer);},[playing,index,length,speed]);return {index,length,playing,speed,seek:i=>{setPlaying(false);setIndex(Math.max(0,Math.min(i,length-1)));},toggle:()=>{if(playing)setPlaying(false);else{if(index>=length-1)setIndex(0);setPlaying(true);}},setSpeed,reset:()=>{setPlaying(false);setIndex(0);}}}

function HighlightCode({line}:{line:string}){const re=/(#.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:def|while|if|elif|else|return|for|in|class|try|except|import|from|pass|True|False|None)\b|\b\d+(?:\.\d+)?\b)/g;return <>{line.split(re).map((part,i)=><span key={i} className={i%2===0?undefined:part.startsWith('#')?'cv6-token-comment':part.startsWith('"')||part.startsWith("'")?'cv6-token-string':/^\d/.test(part)?'cv6-token-number':'cv6-token-keyword'}>{part}</span>)}</>}

function CodeLines({lines,active,highlight=true}:{lines:string[];active:number;highlight?:boolean}){return <div className="cv6-code" role="region" aria-label="Source code">{lines.map((line,i)=><div key={i} className={i+1===active?'cv6-code-active':''}><span aria-hidden="true">{i+1}</span><code>{highlight?<HighlightCode line={line||' '}/>:line||' '}</code></div>)}</div>}

export const BINARY_VALUES=[2,5,8,12,16,23,38,56,72,91];

export function binaryFrames(values:number[],target:number){const frames:{low:number;mid:number;high:number;line:number;message:string;found:boolean}[]=[];let low=0,high=values.length-1;while(low<=high){const mid=Math.floor((low+high)/2);frames.push({low,mid,high,line:5,message:`mid = (${low} + ${high}) // 2 = ${mid}; arr[${mid}] = ${values[mid]}`,found:values[mid]===target});if(values[mid]===target){frames.push({low,mid,high,line:7,message:`Found ${target} at index ${mid}. Return ${mid}.`,found:true});break;}if(values[mid]<target)low=mid+1;else high=mid-1;}return frames;}

const binaryCode=['def binary_search(arr, target):','    low = 0','    high = len(arr) - 1','    while low <= high:','        mid = (low + high) // 2','        if arr[mid] == target:','            return mid','        elif arr[mid] < target:','            low = mid + 1','        else:','            high = mid - 1','    return -1'];

function BinaryDemo({pythonIcon}:{pythonIcon?:string}){const frames=useMemo(()=>binaryFrames(BINARY_VALUES,23),[]), playback=usePlayback(frames.length), frame=frames[playback.index];return <Panel className="cv6-binary"><div className="cv6-binary-top">{pythonIcon?<img src={pythonIcon} alt=""/>:<PythonMark/>}<strong>binary_search.py</strong><Chip>Step {playback.index+1} of {frames.length}</Chip></div><div className="cv6-binary-body"><CodeLines lines={binaryCode} active={frame.line}/><div className="cv6-binary-state"><div className="cv6-variable-row"><Chip>target = 23</Chip><Chip>low = {frame.low}</Chip><Chip tone="violet">mid = {frame.mid}</Chip><Chip>high = {frame.high}</Chip></div><div className="cv6-array">{BINARY_VALUES.map((v,i)=><div key={i}><small>{i}</small><strong className={i===frame.mid?'selected':''}>{v}</strong><div className="cv6-array-pointer">{[frame.low===i?'low':'',frame.mid===i?'mid':'',frame.high===i?'high':''].filter(Boolean).map(s=><span key={s} className={s==='mid'?'purple':''}>↑<b>{s}</b></span>)}</div></div>)}</div><div className="cv6-callout"><Icon name="help"/>{frame.message}</div><Playback model={playback} compact/></div></div></Panel>}



// 01 — / : intentionally match approved reference at 1024 CSS px.

export function LandingView({chrome,courses,labs,start,workspace,catalog,quiz,internships,labLabel}:{chrome:Chrome;courses:Course[];labs:Lab[];start:Action;workspace:Action;catalog:Action;quiz:Action;internships:Action;labLabel:string}){return <div data-cv-screen="01" className="cv6 cv6-landing"><Header chrome={chrome}/><main className="cv6-container"><section className="cv6-hero"><div className="cv6-hero-copy"><h2 className="cv6-hero-chip">{courses.filter(c=>c.free).length} free courses · {labLabel}</h2><h1>Read the code.<br/><span>See what changes.</span></h1><p>Move through a worked example one line at a time. Watch a value change, follow a pointer, or discover which rows survive a join.</p><div className="cv6-actions"><Button action={start} icon="play"/><Button action={workspace} kind="outline" icon="code"/></div></div><BinaryDemo pythonIcon={courses.find(c=>c.id==='python')?.icon}/></section><section className="cv6-landing-section"><Heading title="Visual curriculum" sub={`${courses.filter(c=>c.free).length} free courses · Learn by seeing, not just reading.`} right={<Button action={catalog} kind="outline" icon="grid"/>}/><div className="cv6-course-grid">{courses.map(c=><CourseCard key={c.id} course={c}/>)}</div></section><section className="cv6-landing-section"><Heading title={`All ${labLabel.replace(/ visual labs$/,'')} Concept Visualizers & Workspace`} sub="Explore interactive visual labs, run code and build a deeper understanding."/><Labs labs={labs}/></section><div className="cv6-bottom-cta"><Button action={quiz} icon="target"/><Button action={internships} icon="briefcase" kind="violet"/></div></main><Footer chrome={chrome}/></div>}



// 02 — /dashboard

export type DashboardProps={chrome:Chrome;user:string;initials:string;session:string;workspaceMenu?:ReactNode;profileMenu?:ReactNode;sidebar:NavItem[];secondary:NavItem[];completed:number;total:number;nextTitle:string;nextIcon?:string;continueAction:Action;stats:{label:string;value:string|number;icon:string;action:Action}[];labs:Lab[];catalog:Action};

function SidebarItems({items}:{items:NavItem[]}){return <nav className="cv6-side-nav">{items.map(a=><div key={a.label} className={`cv6-side-row ${a.active?'active':''}`}><Button action={a} icon={a.icon} kind="quiet"/>{a.count!==undefined&&<Chip tone="violet">{a.count}</Chip>}{a.note&&<small>{a.note}</small>}</div>)}</nav>}

export function DashboardView(p:DashboardProps){const value=pct(p.completed,p.total);return <div data-cv-screen="02" className="cv6 cv6-dashboard"><aside className="cv6-sidebar"><Logo chrome={p.chrome}/><Panel className="cv6-side-workspace"><Icon name="cap" size={26}/><div><strong>Student Workspace</strong><small>{p.session}</small></div>{p.workspaceMenu}</Panel><SidebarItems items={p.sidebar}/><hr/><SidebarItems items={p.secondary}/><Panel className="cv6-profile"><span className="cv6-avatar">{p.initials}</span><div><strong>{p.user}</strong><small>{p.session}</small></div>{p.profileMenu}</Panel></aside><main className="cv6-dashboard-main"><Chip>STUDENT DASHBOARD · {p.session.toUpperCase()}</Chip><h1>Welcome back, <span>{p.user}</span></h1><p>Continue your learning journey with interactive visualizers, practice, and real examples.</p><Panel className="cv6-resume"><div className="cv6-ring" style={{background:`conic-gradient(var(--cv6-blue) ${value}%,#e1e6ef ${value}% 100%)`}}><div><strong>{value}%</strong><small>{p.completed} / {p.total} lessons</small></div></div><div className="cv6-resume-body"><div className="cv6-resume-title">{p.nextIcon&&<img src={p.nextIcon} alt=""/>}<div><p>Next recommended step in</p><h2>{p.nextTitle}</h2></div></div><Button action={p.continueAction} icon="play"/></div></Panel><div className="cv6-kpis">{p.stats.map(s=><Panel key={s.label} className="cv6-kpi"><span className="cv6-iconbox"><Icon name={s.icon} size={26}/></span><div><small>{s.label}</small><strong>{s.value}</strong></div><Button action={s.action} kind="outline"/></Panel>)}</div><Heading title="Visualizer Launchpad" sub="Explore key concepts with interactive visualizations." right={<Button action={p.catalog} kind="outline" icon="grid"/>}/><Labs labs={p.labs}/></main></div>}



// 03 — /courses

export function CatalogView({chrome,courses,myLearning,roadmap}:{chrome:Chrome;courses:Course[];myLearning:Action;roadmap?:ReactNode}){const [query,setQuery]=useState(''),[category,setCategory]=useState('All'),[level,setLevel]=useState('All');const categories=['All',...Array.from(new Set(courses.map(c=>c.category)))],levels=['All',...Array.from(new Set(courses.map(c=>c.level)))];const filtered=courses.filter(c=>(category==='All'||c.category===category)&&(level==='All'||c.level===level)&&`${c.title} ${c.description} ${c.category} ${c.searchText||''}`.toLowerCase().includes(query.trim().toLowerCase()));return <div data-cv-screen="03" className="cv6 cv6-catalog"><Header chrome={chrome} active="Courses"/><main className="cv6-container"><div className="cv6-catalog-head"><div><Chip>COURSE CATALOG</Chip><h1>All Courses</h1><p>Visual learning tracks for Python, Data Structures, C Memory, and SQL/PostgreSQL.</p>{roadmap&&<details><summary>Six-track roadmap — current coverage is partial</summary>{roadmap}</details>}</div><Button action={myLearning} kind="outline" icon="cap"/></div><Panel className="cv6-filters"><label className="cv6-search"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search courses, topics, or visualizers..." aria-label="Search courses"/></label><div className="cv6-filter-tabs">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="cv6-level">Level: <select aria-label="Difficulty level" value={level} onChange={e=>setLevel(e.target.value)}>{levels.map(l=><option key={l}>{l}</option>)}</select></label></Panel><div className="cv6-course-grid">{filtered.map(c=><CourseCard course={c} key={c.id} catalog/>)}</div>{!filtered.length&&<Panel>No courses match these filters. <button onClick={()=>{setQuery('');setCategory('All');setLevel('All');}}>Clear filters</button></Panel>}</main><Footer chrome={chrome}/></div>}



// 04 — /courses/python. Render every section/module from the real curriculum.

export type LessonSummary={title:string;meta:string;kind?:string;open:Action;completed?:boolean;toggleCompleted?:()=>void};

export type ModuleSummary={id:string;number:number;title:string;description:string;meta:string;lessons:LessonSummary[];initiallyOpen?:boolean};

export type SectionSummary={id:string;number:number;title:string;description:string;meta:string;diagram:DiagramKind;modules:ModuleSummary[]};

export function PythonOverview({chrome,course,sections,prerequisites,outcomes,quiz}:{chrome:Chrome;course:Course;sections:SectionSummary[];prerequisites:ReactNode;outcomes:ReactNode;quiz:Action}){const progress=pct(course.completed,course.lessons);return <div data-cv-screen="04" className="cv6 cv6-overview"><Header chrome={chrome} active="Courses"/><main className="cv6-container"><div className="cv6-breadcrumb">Home / Courses / {course.title}</div><div className="cv6-overview-top"><Panel><div className="cv6-overview-title"><CourseIcon course={course}/><div><div className="cv6-actions"><Chip>Python</Chip><Chip tone="violet">{course.level}</Chip>{course.free&&<Chip tone="green">Free Launch Track</Chip>}</div><h1>{course.title}</h1><p>{course.description}</p></div></div><div className="cv6-overview-stats">{[[course.duration,'Duration','clock'],[sections.length,'Sections','layers'],[course.modules,'Modules','book'],[course.lessons,'Lessons','play'],[course.problems,'Coding problems','target']].map(([v,t,icon])=><div key={String(t)}><Icon name={String(icon)} size={24}/><div><strong>{v}</strong><small>{t === 'Coding problems' ? `${v} coding problems` : t}</small></div></div>)}</div><div className="cv6-course-progress"><div><span>Course progress</span><strong>{course.completed}/{course.lessons} done ({progress}%)</strong></div><Progress value={progress}/></div><div className="cv6-actions cv6-equal"><Button action={course.open} icon="play"/><Button action={course.visualizer} kind="outline" icon="code"/></div></Panel><Panel><div className="cv6-sum-demo"><div><Chip>nums</Chip><Icon name="arrow"/><code>[2, 4, 6, 8]</code></div><div><Chip>total</Chip><Icon name="arrow"/><Chip tone="violet">20</Chip><small>4 steps</small></div></div><details className="cv6-accordion"><summary>Prerequisites &amp; Learning Outcomes (4)</summary>{prerequisites}{outcomes}</details></Panel></div><Heading title="Curriculum & Visual Labs" right={<Button action={quiz} kind="outline" icon="target"/>}/><div className="cv6-sections">{sections.map(s=><Panel className="cv6-section" key={s.id}><div className="cv6-section-intro"><div><Chip>{String(s.number).padStart(2,'0')}</Chip><h3>{`Section ${s.number} — ${s.title}`}</h3></div><p>{s.description}</p><small>{s.meta}</small><div className="cv6-diagram-bg"><Diagram kind={s.diagram}/></div></div><div className="cv6-modules">{s.modules.map(m=><details className="cv6-accordion" key={m.id} open={m.initiallyOpen||undefined}><summary role="button"><div><strong>Module {m.number}: {m.title}</strong><p>{m.description}</p><small>{m.meta}</small></div></summary>{m.lessons.map((l,i)=><div className="cv6-lesson-row" key={`${l.title}-${i}`}>{<input type="checkbox" aria-label={`Complete ${l.title}`} checked={!!l.completed} disabled={!l.toggleCompleted} onChange={l.toggleCompleted}/>}<div><strong>{l.title}</strong><small>{l.meta}</small></div>{l.kind&&<Chip tone="violet">{l.kind}</Chip>}<Button action={l.open} kind="outline"/></div>)}</details>)}</div></Panel>)}</div></main><Footer chrome={chrome}/></div>}



// 05 — /workspace?course=python&lesson=py-3. Curated reference simulation.

export type ObjectFrame={line:number;code:string;message:string;refs:{name:string;objectId:string}[];objects:{id:string;items:number[];status:string}[]};

export const aliasExample:ObjectFrame[]=[

 {line:1,code:'a = [1, 2]',message:'a points to @obj1.',refs:[{name:'a',objectId:'@obj1'}],objects:[{id:'@obj1',items:[1,2],status:'UNCHANGED'}]},

 {line:2,code:'b = a',message:'a and b reference the same list.',refs:[{name:'a',objectId:'@obj1'},{name:'b',objectId:'@obj1'}],objects:[{id:'@obj1',items:[1,2],status:'SHARED'}]},

 {line:3,code:'b.append(3)',message:'Mutating b also changes the list seen by a.',refs:[{name:'a',objectId:'@obj1'},{name:'b',objectId:'@obj1'}],objects:[{id:'@obj1',items:[1,2,3],status:'MUTATED'}]},

 {line:4,code:'b = [9, 10]',message:'b now refers to a new list; a still points to the original list.',refs:[{name:'a',objectId:'@obj1'},{name:'b',objectId:'@obj2'}],objects:[{id:'@obj1',items:[1,2,3],status:'UNCHANGED'},{id:'@obj2',items:[9,10],status:'NEW'}]}

];

export type PracticeProblem={id:string;title:string;description:ReactNode;sample:ReactNode;starter:string;hints:ReactNode;walkthrough:ReactNode;solution:ReactNode};

export type PythonWorkspaceProps={chrome:Chrome;breadcrumbs:Action[];completed:boolean;toggleCompleted?:()=>void;quiz:Action;notes:Action;title:string;moduleLabel:string;duration:string;previous:Action;next:Action;lines:string[];concept:string;walkthrough:ReactNode;mistake:ReactNode;quickCheck:ReactNode;frames:ObjectFrame[];playback:PlaybackModel;why:ReactNode;problems:PracticeProblem[];scratchpad:{value:string;onChange:(s:string)=>void;reset:()=>void};practiceIndex:number;setPracticeIndex:(i:number)=>void;executionNotice?:ReactNode;executionControls?:ReactNode};

function ReferenceDiagram({frame}:{frame:ObjectFrame}){return <div className="cv6-reference-diagram">{frame.objects.map(o=><div className="cv6-ref-row" key={o.id}><div className="cv6-ref-names">{frame.refs.filter(r=>r.objectId===o.id).map(r=><div key={r.name}><Chip>{r.name}</Chip><Icon name="arrow"/></div>)}</div><div className="cv6-object"><div><code>{o.id}</code><Chip tone="neutral">{o.status}</Chip></div><div className="cv6-actions">{o.items.map((v,i)=><Chip key={i} tone="violet">{v}</Chip>)}</div></div></div>)}</div>}

function Segments({items,value,onChange}:{items:string[];value:string;onChange:(v:string)=>void}){return <div className="cv6-segments" role="group">{items.map(i=><button type="button" key={i} aria-pressed={i===value} className={i===value?'selected':''} onClick={()=>onChange(i)}>{i}</button>)}</div>}

export function PythonWorkspace(p:PythonWorkspaceProps){const [tab,setTab]=useState('Walkthrough'),[reveal,setReveal]=useState('');const f=p.frames[p.playback.index];const problem=p.problems[p.practiceIndex];return <div data-cv-screen="05" className="cv6 cv6-workspace"><Crumbs chrome={p.chrome} items={p.breadcrumbs} right={<>{p.completed&&<Chip tone="green">✓ Completed</Chip>}<Button action={p.quiz}/></>}/><main className="cv6-container"><Panel className="cv6-lesson-head"><div><Button action={p.notes} kind="quiet"/><h1>{p.title}</h1><p>{p.moduleLabel}</p><small>{p.duration} · </small><Chip tone="violet">Curated Simulation</Chip></div><div className="cv6-actions"><Button action={p.previous} kind="outline"/><Button action={p.next}/></div></Panel><div className="cv6-work-grid"><Panel><div className="cv6-panel-label">CODE EXAMPLE (PYTHON)<code>Line {f?.line??0}</code></div><CodeLines lines={p.lines} active={f?.line??0}/><Segments items={['Walkthrough','Mistake','Quick Check']} value={tab} onChange={setTab}/><div className="cv6-explanation">{tab==='Walkthrough'?p.walkthrough:tab==='Mistake'?p.mistake:p.quickCheck}</div></Panel><Panel><div className="cv6-concept"><small>CORE CONCEPT</small><p>{p.concept}</p></div><div className="cv6-canvas"><div className="cv6-heading"><div><h3>Reference Aliasing: Mutation vs Rebinding</h3><p>Curated object reference simulation.</p></div><Chip tone="violet">Curated Interactive Simulation</Chip></div><div className="cv6-heading"><code>{f?.code}</code><Playback model={p.playback}/></div><Progress value={pct(p.playback.index+1,p.playback.length)}/>{f&&<ReferenceDiagram frame={f}/>}<div className="cv6-callout">{f?.message}</div></div><details className="cv6-accordion"><summary>Why It Matters</summary>{p.why}</details></Panel></div>{problem&&<Panel className="cv6-practice"><Heading title={problem.title} sub={`MODULE CODING PRACTICE (${p.problems.length} PROBLEMS)`} right={<div className="cv6-actions">{p.problems.map((pr,i)=><Button key={pr.id} action={{label:`Problem ${i+1}`,run:()=>{setReveal('');p.setPracticeIndex(i);}}} kind={i===p.practiceIndex?'primary':'outline'}/>)}</div>}/>{p.executionNotice&&<div className="cv6-warning">{p.executionNotice}</div>}<div className="cv6-work-grid"><div>{problem.description}<h4>Samples</h4><div className="cv6-code">{problem.sample}</div></div><div><div className="cv6-heading"><small>PYTHON SCRATCHPAD</small><Button action={{label:'Reset to Starter Code',run:p.scratchpad.reset}} kind="outline"/></div><textarea className="cv6-scratchpad" aria-label="Python scratchpad" spellCheck={false} value={p.scratchpad.value} onChange={e=>p.scratchpad.onChange(e.target.value)}/><div className="cv6-actions">{['Show Hints','Expected Visual Walkthrough','Reveal Reference Solution'].map(label=><Button key={label} action={{label,run:()=>setReveal(r=>r===label?'':label)}} kind="outline"/>)}</div>{reveal&&<div className="cv6-explanation">{reveal==='Show Hints'?problem.hints:reveal==='Expected Visual Walkthrough'?problem.walkthrough:problem.solution}</div>}{p.executionControls}</div></div></Panel>}</main></div>}



// 06 — /visualize/stack-queue-linked-list. Existing engine owns the full history.

export type LinearProps={chrome:Chrome;breadcrumbs:Action[];courses:Action;switchVisualizer?:ReactNode;mode:'Stack'|'Queue'|'Linked List';setMode:(v:'Stack'|'Queue'|'Linked List')=>void;filename:string;lines:string[];activeLine:number;message:string;values:number[];playback:PlaybackModel;input:string;setInput:(v:string)=>void;insert:Action;remove:Action;notice?:ReactNode;extraOperations?:ReactNode};

function LinearCanvas({mode,values}:{mode:LinearProps['mode'];values:number[]}){return <div className={`cv6-linear-canvas cv6-${mode==='Stack'?'stack':mode==='Queue'?'queue':'linked'}`} aria-label={`${mode} contents`}>{(mode==='Stack'?[...values].reverse():values).map((v,i)=><React.Fragment key={i}>{mode==='Linked List'&&i>0&&<Icon name="arrow"/>}<div className={i===0?'active':''}><strong><span className="tabular-nums">{v}</span></strong>{i===0&&<small>{mode==='Stack'?'TOP':mode==='Queue'?'FRONT':'HEAD'}</small>}</div></React.Fragment>)}{!values.length&&<span>Empty {mode.toLowerCase()}</span>}</div>}

export function LinearView(p:LinearProps){return <div data-cv-screen="06" className="cv6 cv6-linear"><Crumbs chrome={p.chrome} items={p.breadcrumbs} right={<>{p.switchVisualizer}<Button action={p.courses} kind="outline"/><Button action={p.chrome.dashboard}/></>}/><main className="cv6-container"><Chip>DSA — LINEAR</Chip><h1>Stack, Queue &amp; Linked List</h1><p>Curated simulation</p><Panel className="cv6-linear-toolbar"><div className="cv6-actions"><Chip>{p.filename}</Chip><Segments items={['Stack','Queue','Linked List']} value={p.mode} onChange={v=>p.setMode(v as LinearProps['mode'])}/></div><Playback model={p.playback}/><input type="range" min={0} max={Math.max(0,p.playback.length-1)} value={p.playback.index} aria-label="Execution step" onChange={e=>p.playback.seek(Number(e.target.value))}/></Panel><div className="cv6-work-grid"><Panel className="cv6-trace-panel"><div className="cv6-panel-label">EXECUTION TRACE<code>Line {p.activeLine}</code></div><CodeLines lines={p.lines} active={p.activeLine} highlight={false}/><div className="cv6-callout cv6-trace-message"><Icon name="help"/>{p.message}</div></Panel><Panel><div className="cv6-panel-label"><span className="cv6-violet-text">â—� LIVE STATE CANVAS</span><Chip tone="violet">Input-Driven Simulation</Chip><span className="cv6-mini-progress"><Progress value={pct(p.playback.index+1,p.playback.length)}/>{pct(p.playback.index+1,p.playback.length)}%</span></div><div className="cv6-divider"/><Heading title={`Interactive ${p.mode} Canvas`} right={<div className="cv6-actions"><label className="cv6-value">Next Value: <input type="number" min={-999} max={999} step={1} aria-label="Next node value" value={p.input} onChange={e=>p.setInput(e.target.value)}/></label><Button action={p.insert}/><Button action={p.remove} kind="outline"/>{p.extraOperations}</div>}/><p className="cv6-notice">{p.notice||'Whole numbers from -999 to 999; up to 7 nodes. Repeated values and zero are supported. Playback follows your operation history; Reset restores the example.'}</p><div className="cv6-canvas"><LinearCanvas mode={p.mode} values={p.values}/></div></Panel></div></main></div>}
