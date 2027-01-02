import React from 'react';

interface CodePanelProps {
  code: string;
  activeLine?: number;
  languageLabel?: string;
}

export const CodePanel: React.FC<CodePanelProps> = ({ code, activeLine, languageLabel = 'Code' }) => {
  const lines = code.split('\n');
  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
      <div className="px-4 py-2 border-b border-outline-variant flex items-center justify-between text-xs font-semibold text-on-surface-variant">
        <span>{languageLabel}</span>
        {activeLine ? <span className="font-mono text-primary-ink">Line {activeLine}</span> : null}
      </div>
      <pre className="p-3 overflow-x-auto text-[14px] leading-6 font-mono text-on-surface">
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const isCurrent = activeLine === lineNo;
          return (
            <div
              key={lineNo}
              className={`flex gap-3 px-2 rounded ${
                isCurrent ? 'bg-primary-fixed/35 font-semibold' : ''
              }`}
            >
              <span className="w-6 shrink-0 text-right select-none text-outline">{lineNo}</span>
              <code className="whitespace-pre">{line || ' '}</code>
            </div>
          );
        })}
      </pre>
    </div>
  );
};
