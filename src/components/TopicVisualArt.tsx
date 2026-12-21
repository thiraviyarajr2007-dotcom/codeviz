import React from 'react';

export const TOPIC_VISUAL_SLUGS = [
  'python',
  'dsa',
  'dsa-nonlinear',
  'c-pointers',
  'sql-postgresql',
] as const;

export interface TopicVisualArtProps {
  slug: string;
  className?: string;
}

const C = {
  bg: 'rgb(var(--color-surface-container-low))',
  surface: 'rgb(var(--color-surface-container-lowest))',
  border: 'rgb(var(--color-outline-variant))',
  ink: 'rgb(var(--color-on-surface))',
  muted: 'rgb(var(--color-on-surface-variant))',
  primary: 'rgb(var(--color-primary))',
  primaryInk: 'rgb(var(--color-primary-ink))',
  primaryTint: 'rgb(var(--color-primary-fixed))',
  secondary: 'rgb(var(--color-secondary))',
  secondaryInk: 'rgb(var(--color-secondary-ink))',
  secondaryTint: 'rgb(var(--color-secondary-fixed))',
  tertiary: 'rgb(var(--color-tertiary))',
  tertiaryTint: 'rgb(var(--color-tertiary-fixed))',
} as const;

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Palette-aligned schematic SVG artwork for all five CodeViz learning tracks. */
export const TopicVisualArt: React.FC<TopicVisualArtProps> = ({ slug, className = '' }) => {
  const frameClass = `w-full h-28 rounded-xl border border-outline-variant/70 bg-surface-container-low ${className}`.trim();

  if (slug === 'python') {
    return (
      <svg viewBox="0 0 280 112" className={frameClass} aria-hidden="true">
        <rect x="14" y="16" width="70" height="26" rx="6" fill={C.surface} stroke={C.border} />
        <text x="49" y="33" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="600" fill={C.ink}>
          nums
        </text>
        <line x1="84" y1="29" x2="116" y2="29" stroke={C.primary} strokeWidth="2" strokeLinecap="round" />
        <polygon points="116,25 124,29 116,33" fill={C.primary} />
        <rect x="126" y="14" width="140" height="30" rx="7" fill={C.primaryTint} stroke={C.primary} />
        <text x="196" y="33" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="600" fill={C.primaryInk}>
          [2, 4, 6, 8]
        </text>

        <rect x="14" y="56" width="70" height="26" rx="6" fill={C.surface} stroke={C.border} />
        <text x="49" y="73" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="600" fill={C.ink}>
          total
        </text>
        <line x1="84" y1="69" x2="116" y2="69" stroke={C.secondary} strokeWidth="2" strokeLinecap="round" />
        <polygon points="116,65 124,69 116,73" fill={C.secondary} />
        <rect x="126" y="54" width="66" height="30" rx="7" fill={C.secondaryTint} stroke={C.secondary} />
        <text x="159" y="73" textAnchor="middle" fontSize="12" fontFamily={mono} fontWeight="700" fill={C.secondaryInk}>
          20
        </text>
        <text x="232" y="73" textAnchor="middle" fontSize="10" fontFamily={sans} fontWeight="600" fill={C.muted}>
          4 steps
        </text>
        {[0, 1, 2, 3].map((idx) => (
          <text key={idx} x={144 + idx * 34} y="100" textAnchor="middle" fontSize="9.5" fontFamily={mono} fill={C.muted}>
            [{idx}]
          </text>
        ))}
      </svg>
    );
  }

  if (slug === 'dsa') {
    return (
      <svg viewBox="0 0 280 112" className={frameClass} aria-hidden="true">
        <text x="16" y="22" fontSize="10" fontFamily={sans} fontWeight="700" fill={C.muted}>
          SLIDING WINDOW · O(n)
        </text>
        {[2, 1, 3, 2].map((val, i) => (
          <g key={i}>
            <rect
              x={16 + i * 42}
              y="32"
              width="36"
              height="32"
              rx="6"
              fill={i === 2 ? C.primaryTint : i < 3 ? C.tertiaryTint : C.surface}
              stroke={i === 2 ? C.primary : i < 3 ? C.tertiary : C.border}
              strokeWidth={i === 2 ? '1.5' : '1'}
            />
            <text x={34 + i * 42} y="52" textAnchor="middle" fontSize="12" fontFamily={mono} fontWeight="700" fill={i === 2 ? C.primaryInk : C.ink}>
              {val}
            </text>
          </g>
        ))}
        <line x1="16" y1="73" x2="136" y2="73" stroke={C.tertiary} strokeWidth="3" strokeLinecap="round" />
        <text x="16" y="92" fontSize="9.5" fontFamily={sans} fontWeight="500" fill={C.muted}>
          deque frontier → step trace
        </text>
        <rect x="188" y="28" width="78" height="58" rx="8" fill={C.secondaryTint} stroke={C.secondary} />
        <text x="227" y="48" textAnchor="middle" fontSize="9" fontFamily={sans} fontWeight="700" fill={C.secondaryInk}>
          WINDOW MAX
        </text>
        <text x="227" y="70" textAnchor="middle" fontSize="14" fontFamily={mono} fontWeight="700" fill={C.secondaryInk}>
          [3, 3]
        </text>
      </svg>
    );
  }

  if (slug === 'dsa-nonlinear') {
    return (
      <svg viewBox="0 0 280 112" className={frameClass} aria-hidden="true">
        <line x1="72" y1="28" x2="40" y2="68" stroke={C.border} strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="28" x2="104" y2="68" stroke={C.secondary} strokeWidth="2" strokeLinecap="round" />
        <circle cx="72" cy="28" r="14" fill={C.primary} />
        <text x="72" y="32" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="700" fill={C.surface}>
          10
        </text>
        <circle cx="40" cy="70" r="13" fill={C.surface} stroke={C.border} strokeWidth="1.5" />
        <text x="40" y="74" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="600" fill={C.ink}>
          5
        </text>
        <circle cx="104" cy="70" r="13" fill={C.secondaryTint} stroke={C.secondary} strokeWidth="1.5" />
        <text x="104" y="74" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="700" fill={C.secondaryInk}>
          15
        </text>
        <text x="72" y="100" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="600" fill={C.muted}>
          BST · DFS / BFS
        </text>

        <rect x="148" y="60" width="18" height="30" rx="4" fill={C.border} />
        <rect x="172" y="42" width="18" height="48" rx="4" fill={C.tertiary} />
        <rect x="196" y="50" width="18" height="40" rx="4" fill={C.secondary} />
        <rect x="220" y="28" width="18" height="62" rx="4" fill={C.primary} />
        <rect x="244" y="18" width="18" height="72" rx="4" fill={C.primary} />
        <text x="205" y="103" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="600" fill={C.muted}>
          Heap &amp; Sort
        </text>
      </svg>
    );
  }

  if (slug === 'c-pointers') {
    return (
      <svg viewBox="0 0 280 112" className={frameClass} aria-hidden="true">
        <rect x="14" y="20" width="96" height="68" rx="8" fill={C.surface} stroke={C.border} />
        <text x="24" y="38" fontSize="10" fontFamily={mono} fontWeight="600" fill={C.muted}>
          int *arr
        </text>
        <rect x="22" y="46" width="80" height="28" rx="6" fill={C.secondaryTint} stroke={C.secondary} />
        <text x="62" y="64" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill={C.secondaryInk}>
          0x6000A0
        </text>

        <path d="M 110 60 C 128 60, 130 52, 148 52" fill="none" stroke={C.secondary} strokeWidth="2" strokeLinecap="round" />
        <polygon points="146,48 154,52 146,56" fill={C.secondary} />

        <rect x="156" y="20" width="110" height="68" rx="8" fill={C.primaryTint} stroke={C.primary} />
        <text x="166" y="37" fontSize="9.5" fontFamily={mono} fontWeight="700" fill={C.primaryInk}>
          HEAP · malloc(16)
        </text>
        {[10, 20, 30].map((v, idx) => (
          <g key={v}>
            <rect x={165 + idx * 31} y="46" width="27" height="28" rx="4" fill={C.surface} stroke={C.primary} />
            <text x={178.5 + idx * 31} y="64" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill={C.ink}>
              {v}
            </text>
          </g>
        ))}
        <text x="140" y="102" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="600" fill={C.muted}>
          Stack → Heap Ownership
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 112" className={frameClass} aria-hidden="true">
      <g transform="translate(14, 14)">
        <rect width="84" height="54" rx="5" fill={C.surface} stroke={C.primary} />
        <rect width="84" height="19" rx="5" fill={C.primary} />
        <text x="42" y="13" textAnchor="middle" fontSize="10" fontFamily={sans} fontWeight="600" fill={C.surface}>
          students
        </text>
        <text x="42" y="34" textAnchor="middle" fontSize="10.5" fontFamily={mono} fill={C.ink}>
          1 · Arul
        </text>
        <text x="42" y="48" textAnchor="middle" fontSize="10.5" fontFamily={mono} fill={C.ink}>
          2 · Bala
        </text>
      </g>
      <g transform="translate(110, 14)">
        <rect width="84" height="54" rx="5" fill={C.surface} stroke={C.secondary} />
        <rect width="84" height="19" rx="5" fill={C.secondary} />
        <text x="42" y="13" textAnchor="middle" fontSize="10" fontFamily={sans} fontWeight="600" fill={C.surface}>
          marks
        </text>
        <text x="42" y="34" textAnchor="middle" fontSize="10.5" fontFamily={mono} fill={C.ink}>
          1 · 95
        </text>
        <text x="42" y="48" textAnchor="middle" fontSize="10.5" fontFamily={mono} fill={C.ink}>
          2 · 88
        </text>
      </g>
      <circle cx="222" cy="40" r="20" fill={C.tertiaryTint} fillOpacity="0.85" stroke={C.primary} />
      <circle cx="246" cy="40" r="20" fill={C.secondaryTint} fillOpacity="0.85" stroke={C.secondary} />
      <text x="234" y="43" textAnchor="middle" fontSize="8.5" fontFamily={sans} fontWeight="700" fill={C.primaryInk}>
        JOIN
      </text>
      <rect x="14" y="78" width="252" height="22" rx="6" fill={C.primaryTint} stroke={C.border} />
      <text x="140" y="93" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="600" fill={C.primaryInk}>
        INNER · LEFT · MVCC · B-TREE INDEX
      </text>
    </svg>
  );
};
