import React from 'react';
import type { TopicDiagramProps } from './AvlRotationDiagram';

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Static overview diagram illustrating a decreasing Monotonic Deque over a sliding window. */
export const MonotonicDequeDiagram: React.FC<TopicDiagramProps> = ({
  className = '',
  decorative = false,
}) => (
  <svg
    viewBox="0 0 320 132"
    className={`w-full h-auto rounded-xl border border-[#D9E2EF] bg-[#F9FAFB] ${className}`.trim()}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative || undefined}
    aria-label={decorative ? undefined : 'Monotonic deque sliding window maximum example'}
  >
    {!decorative && <title>Monotonic Deque Sliding Window</title>}

    <text x="16" y="20" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#434655">
      ARRAY · WINDOW k = 3
    </text>

    {[1, 3, -1, 5, 3].map((v, i) => {
      const inWindow = i >= 1 && i <= 3;
      const isMax = i === 3;
      return (
        <g key={i}>
          <rect
            x={16 + i * 42}
            y="28"
            width="36"
            height="30"
            rx="6"
            fill={isMax ? '#2563EB' : inWindow ? '#DBEAFE' : '#FFFFFF'}
            stroke={isMax ? '#2563EB' : inWindow ? '#3B82F6' : '#D9E2EF'}
            strokeWidth={inWindow ? '1.5' : '1'}
          />
          <text
            x={34 + i * 42}
            y="47"
            textAnchor="middle"
            fontSize="11.5"
            fontFamily={mono}
            fontWeight="700"
            fill={isMax ? '#FFFFFF' : '#111827'}
          >
            {v}
          </text>
        </g>
      );
    })}

    {/* Active window bracket */}
    <rect x="56" y="62" width="124" height="4" rx="2" fill="#3B82F6" />

    {/* Decreasing Deque box */}
    <rect x="16" y="78" width="194" height="40" rx="9" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="26" y="94" fontSize="9" fontFamily={sans} fontWeight="700" fill="#6D28D9">
      DEQUE (FRONT → BACK)
    </text>
    <text x="26" y="110" fontSize="11" fontFamily={mono} fontWeight="700" fill="#22252A">
      [5]   (popped 3, -1)
    </text>

    {/* Output pill */}
    <rect x="224" y="28" width="82" height="90" rx="10" fill="#DBE1FF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="265" y="54" textAnchor="middle" fontSize="9" fontFamily={sans} fontWeight="700" fill="#1D4ED8">
      WINDOW MAX
    </text>
    <text x="265" y="80" textAnchor="middle" fontSize="18" fontFamily={mono} fontWeight="700" fill="#2563EB">
      5
    </text>
    <text x="265" y="102" textAnchor="middle" fontSize="9" fontFamily={mono} fill="#434655">
      O(n) total
    </text>
  </svg>
);
