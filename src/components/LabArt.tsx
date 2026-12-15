import React from 'react';

type Props = { kind: string; className?: string };

/** Compact, decorative illustrations of the concepts represented by each lab. */
export const LabArt: React.FC<Props> = ({ kind, className = '' }) => {
  const blue = '#2563eb', purple = '#8055e8', ink = '#243b70', pale = '#e5edff';
  const cell = (x: number, y: number, value: string | number, active = false, w = 28) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height="26" rx="4" fill={active ? blue : '#fff'} stroke={active ? blue : '#94b4ef'} />
      <text x={x + w / 2} y={y + 17} fill={active ? '#fff' : ink} textAnchor="middle">{value}</text>
    </g>
  );
  const node = (x: number, y: number, v: number, color: string) => (
    <g key={v}><circle cx={x} cy={y} r="12" fill={color} stroke={blue}/><text x={x} y={y+4} textAnchor="middle" fill={ink}>{v}</text></g>
  );
  let drawing: React.ReactNode;
  switch (kind) {
    case 'python':
    case 'python-tracing':
      drawing = <><rect x="12" y="8" width="65" height="21" rx="5" fill={pale} stroke="#9db5ef"/><text x="44" y="22" textAnchor="middle" fill={blue}>x = 10</text>
        <text x="12" y="45" fill={blue}>arr = [2, 5, 8, 12]</text>{[2,5,8,12].map((v,i)=>cell(12+i*32,54,v,i===2))}</>;
      break;
    case 'dsa':
    case 'binary-trees-graph-traversal':
      drawing = <><path d="M80 17 L48 44 L29 69 M48 44 L67 69 M80 17 L112 44 L94 69 M112 44 L132 69" fill="none" stroke={blue} strokeWidth="1.8"/>
        {[[80,17,8],[48,44,3],[112,44,12],[29,69,1],[67,69,6],[94,69,10],[132,69,14]].map(([x,y,v],i)=>node(x,y,v,i===0?'#a7ceff':i<3?'#d9c7ff':'#fff'))}</>;
      break;
    case 'c-pointers':
      drawing = <><rect x="10" y="12" width="54" height="22" rx="5" fill={pale} stroke="#94b4ef"/><text x="37" y="27" textAnchor="middle" fill={blue}>int *p</text>
        {cell(10,48,'p',false,38)}<path d="M48 61 H84 M79 56 L85 61 L79 66" fill="none" stroke={blue} strokeWidth="2"/>
        <rect x="88" y="43" width="61" height="35" rx="6" fill="#e2d5ff" stroke={purple}/><text x="118" y="65" textAnchor="middle" fill={ink}>10</text><text x="118" y="36" textAnchor="middle" fill={ink}>Heap</text></>;
      break;
    case 'binary-search':
      drawing = <><path d="M28 22 H132 M28 22 V30 M80 22 V30 M132 22 V30" fill="none" stroke={blue} strokeWidth="2"/>
        <text x="28" y="16" textAnchor="middle" fill={ink}>L</text><text x="80" y="16" textAnchor="middle" fill={purple}>M</text><text x="132" y="16" textAnchor="middle" fill={ink}>H</text>
        {[2,5,8,16,23,38].map((v,i)=>cell(8+i*25,35,v,i===3,23))}</>;
      break;
    case 'bubble-sort':
      drawing = <><path d="M50 19 Q78 -1 106 19 M101 13 L106 19 L98 19 M106 64 Q78 85 50 64" fill="none" stroke={purple} strokeWidth="2"/>
        {[5,3,8,4].map((v,i)=>cell(17+i*32,29,v,i===1))}</>;
      break;
    case 'stack-queue-linked-list':
      drawing = <><rect x="12" y="8" width="38" height="68" rx="5" fill={pale} stroke={blue}/><path d="M12 25 H50 M12 42 H50 M12 59 H50 M50 42 H82 L77 37 M82 42 L77 47" fill="none" stroke={blue} strokeWidth="1.5"/>
        {[0,1,2].map(i=><rect key={i} x={88+i*20} y="31" width="20" height="22" rx="3" fill={pale} stroke={blue}/>)}</>;
      break;
    case 'postgresql':
      drawing = <><rect x="14" y="12" width="58" height="25" rx="5" fill={pale} stroke={blue}/><text x="43" y="28" textAnchor="middle" fill={ink}>v1</text>
        <rect x="92" y="12" width="58" height="25" rx="5" fill="#e2d5ff" stroke={purple}/><text x="121" y="28" textAnchor="middle" fill={ink}>v2</text>
        <path d="M43 37 V49 H121 V37 M82 49 V58" fill="none" stroke={blue} strokeWidth="2"/>
        <rect x="39" y="58" width="86" height="19" rx="4" fill="#fff" stroke={blue}/><text x="82" y="71" textAnchor="middle" fill={ink}>snapshot</text></>;
      break;
    case 'sql-joins':
    case 'sql-postgresql':
      drawing = <><rect x="12" y="9" width="53" height="42" rx="4" fill="#fff" stroke={blue}/><rect x="12" y="9" width="53" height="13" rx="3" fill={blue}/>
        <text x="38" y="19" textAnchor="middle" fill="#fff">A</text><path d="M12 35 H65 M30 22 V51" stroke="#94b4ef"/>
        <rect x="91" y="9" width="53" height="42" rx="4" fill="#fff" stroke={purple}/><rect x="91" y="9" width="53" height="13" rx="3" fill={purple}/>
        <text x="117" y="19" textAnchor="middle" fill="#fff">B</text><path d="M91 35 H144 M109 22 V51" stroke="#b9a5ef"/>
        <circle cx="69" cy="65" r="14" fill="#80b4ff" fillOpacity=".8"/><circle cx="88" cy="65" r="14" fill="#9a79f3" fillOpacity=".75"/></>;
      break;
    default:
      drawing = <>{[2,5,8,16].map((v,i)=>cell(14+i*32,27,v,i===3))}<circle cx="143" cy="19" r="8" fill="none" stroke={purple} strokeWidth="2"/><path d="M149 25 L155 31" stroke={purple} strokeWidth="2"/></>;
  }
  return <svg className={className} viewBox="0 0 164 84" role="img" aria-label={`${kind} concept illustration`} style={{fontFamily:'ui-monospace, monospace',fontSize:11,fontWeight:600}}>{drawing}</svg>;
};
