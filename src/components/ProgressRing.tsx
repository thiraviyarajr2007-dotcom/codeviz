import React from 'react';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percent,
  size = 64,
  strokeWidth = 6,
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="inline-flex items-center gap-3 rounded-lg [:focus-visible_&]:outline [:focus-visible_&]:outline-2 [:focus-visible_&]:outline-offset-2 [:focus-visible_&]:outline-focus">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--cv-color-line)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--cv-viz-active)"
          strokeWidth={strokeWidth}
          strokeLinecap={clamped === 0 ? 'butt' : 'round'}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div>
        <div className="text-xl font-bold text-on-surface tabular-nums leading-tight">{clamped}%</div>
        {label && <div className="text-xs text-on-surface-variant">{label}</div>}
      </div>
    </div>
  );
};
