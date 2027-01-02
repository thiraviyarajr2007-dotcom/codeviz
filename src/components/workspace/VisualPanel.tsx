import React from 'react';

interface VisualPanelProps {
  title?: string;
  variables?: Record<string, string | number | boolean | null>;
  stdout?: string[];
  children?: React.ReactNode;
}

export const VisualPanel: React.FC<VisualPanelProps> = ({
  title = 'State & Output',
  variables,
  stdout,
  children,
}) => {
  const entries = Object.entries(variables ?? {});
  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 space-y-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        {title}
      </div>

      {children}

      {entries.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-on-surface-variant">Variables</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {entries.map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface-container-low text-[14px] font-mono"
              >
                <span className="text-on-surface-variant">{k}</span>
                <span className="font-semibold text-on-surface">{String(v)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stdout && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-on-surface-variant">Console Output</div>
          <pre className="p-3 rounded-lg bg-surface-container-low text-[14px] font-mono text-on-surface min-h-[56px] whitespace-pre-wrap">
            {stdout.length > 0 ? stdout.join('\n') : '(no output yet)'}
          </pre>
        </div>
      )}
    </div>
  );
};
