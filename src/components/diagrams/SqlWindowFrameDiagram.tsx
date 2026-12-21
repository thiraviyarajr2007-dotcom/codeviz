import React from 'react';
import type { TopicDiagramProps } from './AvlRotationDiagram';

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Static overview diagram illustrating SQL PARTITION BY, ROWS frame bounds, and running aggregate. */
export const SqlWindowFrameDiagram: React.FC<TopicDiagramProps> = ({
  className = '',
  decorative = false,
}) => (
  <svg
    viewBox="0 0 320 132"
    className={`w-full h-auto rounded-xl border border-[#D9E2EF] bg-[#F9FAFB] ${className}`.trim()}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative || undefined}
    aria-label={decorative ? undefined : 'SQL window function partition and 1 preceding frame'}
  >
    {!decorative && <title>SQL Window Partition &amp; Frame Bounds</title>}

    <text x="14" y="18" fontSize="9.5" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      PARTITION BY dept · ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
    </text>

    {/* Table frame */}
    <rect x="14" y="26" width="292" height="94" rx="8" fill="#FFFFFF" stroke="#D9E2EF" />
    <rect x="14" y="26" width="292" height="22" rx="8" fill="#22252A" />
    <text x="48" y="40" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#FFFFFF">
      dept
    </text>
    <text x="116" y="40" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#FFFFFF">
      sal
    </text>
    <text x="194" y="40" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#FFFFFF">
      frame
    </text>
    <text x="268" y="40" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#FFFFFF">
      run_sum
    </text>

    {/* Row 1 (1 PRECEDING) */}
    <rect x="18" y="51" width="284" height="21" rx="4" fill="#DBEAFE" />
    <text x="48" y="65" textAnchor="middle" fontSize="10" fontFamily={mono} fill="#111827">
      Eng
    </text>
    <text x="116" y="65" textAnchor="middle" fontSize="10" fontFamily={mono} fill="#111827">
      100
    </text>
    <text x="194" y="65" textAnchor="middle" fontSize="9.5" fontFamily={mono} fontWeight="600" fill="#1D4ED8">
      1 PRECEDING
    </text>
    <text x="268" y="65" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      100
    </text>

    {/* Row 2 (CURRENT ROW) */}
    <rect x="18" y="75" width="284" height="21" rx="4" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1" />
    <text x="48" y="89" textAnchor="middle" fontSize="10" fontFamily={mono} fill="#111827">
      Eng
    </text>
    <text x="116" y="89" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="700" fill="#111827">
      140
    </text>
    <text x="194" y="89" textAnchor="middle" fontSize="9.5" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      CURRENT ROW
    </text>
    <text x="268" y="89" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      240
    </text>

    {/* Row 3 (Next Partition) */}
    <text x="48" y="111" textAnchor="middle" fontSize="10" fontFamily={mono} fill="#434655">
      Sales
    </text>
    <text x="116" y="111" textAnchor="middle" fontSize="10" fontFamily={mono} fill="#434655">
      90
    </text>
    <text x="194" y="111" textAnchor="middle" fontSize="9.5" fontFamily={sans} fill="#434655">
      new partition
    </text>
    <text x="268" y="111" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="600" fill="#434655">
      90
    </text>
  </svg>
);
