import React from 'react';
import type { TopicDiagramProps } from './AvlRotationDiagram';

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Static overview diagram illustrating a Segment Tree with interval coverage and node sums. */
export const SegmentTreeDiagram: React.FC<TopicDiagramProps> = ({
  className = '',
  decorative = false,
}) => (
  <svg
    viewBox="0 0 320 132"
    className={`w-full h-auto rounded-xl border border-[#D9E2EF] bg-[#F9FAFB] ${className}`.trim()}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative || undefined}
    aria-label={decorative ? undefined : 'Segment tree interval coverage for range sum query'}
  >
    {!decorative && <title>Segment Tree Interval Coverage</title>}

    {/* Edges */}
    <line x1="160" y1="30" x2="88" y2="66" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    <line x1="160" y1="30" x2="232" y2="66" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
    <line x1="88" y1="66" x2="48" y2="104" stroke="#D9E2EF" strokeWidth="1.75" />
    <line x1="88" y1="66" x2="124" y2="104" stroke="#3B82F6" strokeWidth="1.75" />
    <line x1="232" y1="66" x2="196" y2="104" stroke="#8B5CF6" strokeWidth="1.75" />
    <line x1="232" y1="66" x2="272" y2="104" stroke="#D9E2EF" strokeWidth="1.75" />

    {/* Root [0..3] */}
    <rect x="114" y="14" width="92" height="26" rx="8" fill="#2563EB" />
    <text x="160" y="31" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#FFFFFF">
      [0..3] = 18
    </text>

    {/* Mid level [0..1] and [2..3] */}
    <rect x="44" y="54" width="88" height="24" rx="7" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.5" />
    <text x="88" y="70" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      [0..1] = 7
    </text>

    <rect x="188" y="54" width="88" height="24" rx="7" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="232" y="70" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      [2..3] = 11
    </text>

    {/* Leaves [0]..[3] */}
    {[
      { x: 20, label: '[0]:2', active: false },
      { x: 94, label: '[1]:5', active: true },
      { x: 168, label: '[2]:7', active: true },
      { x: 242, label: '[3]:4', active: false },
    ].map((leaf) => (
      <g key={leaf.label}>
        <rect
          x={leaf.x}
          y="94"
          width="58"
          height="24"
          rx="6"
          fill={leaf.active ? '#DBE1FF' : '#FFFFFF'}
          stroke={leaf.active ? '#2563EB' : '#D9E2EF'}
          strokeWidth={leaf.active ? '1.5' : '1'}
        />
        <text
          x={leaf.x + 29}
          y="110"
          textAnchor="middle"
          fontSize="10"
          fontFamily={mono}
          fontWeight={leaf.active ? '700' : '600'}
          fill={leaf.active ? '#1D4ED8' : '#111827'}
        >
          {leaf.label}
        </text>
      </g>
    ))}

    <text x="16" y="22" fontSize="9" fontFamily={sans} fontWeight="700" fill="#434655">
      query(1, 2) → 5 + 7
    </text>
  </svg>
);
