import React from 'react';
import { LabArt } from './LabArt';

export const SectionArt: React.FC<{number: number; slug: string}> = ({number, slug}) => {
  if (slug !== 'python') return <LabArt kind={slug}/>;
  if ([1,4,8].includes(number)) return <LabArt kind={number === 1 ? 'python' : 'binary-search'}/>;
  if (number === 7) return <LabArt kind="dsa"/>;
  const snippets: Record<number, string[]> = {
    2: ['a > b', '→', 'True'],
    3: ['x = 5', '↻', 'range()'],
    5: ['def add(a, b):', '    return a + b'],
    6: ['try:', '→', 'except:'],
  };
  return <svg viewBox="0 0 164 84" aria-hidden="true">
    {snippets[number]?.map((s,i,arr)=><text key={i} x={arr.length===2 ? 15 : 12+i*52} y={arr.length===2 ? 36+i*18 : 46}
      fill={i===1?'#7953e1':'#2059c5'} fontFamily="ui-monospace, monospace" fontSize={arr.length===2?11:9} fontWeight="600">{s}</text>)}
  </svg>;
};
