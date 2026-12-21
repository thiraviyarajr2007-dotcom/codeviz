import React from 'react';
import type { TopicDiagramProps } from './AvlRotationDiagram';

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Static overview diagram showing Disjoint Set Union (DSU) parent pointers before and after union(1, 3). */
export const DsuForestDiagram: React.FC<TopicDiagramProps> = ({
  className = '',
  decorative = false,
}) => (
  <svg
    viewBox="0 0 320 132"
    className={`w-full h-auto rounded-xl border border-[#D9E2EF] bg-[#F9FAFB] ${className}`.trim()}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative || undefined}
    aria-label={decorative ? undefined : 'Disjoint set union forest before and after union by rank'}
  >
    {!decorative && <title>DSU Forest Parent Pointers</title>}

    {/* Before union */}
    <text x="72" y="18" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#434655">
      BEFORE: 2 SETS
    </text>
    <line x1="44" y1="78" x2="44" y2="52" stroke="#2563EB" strokeWidth="2" />
    <polygon points="40,54 44,46 48,54" fill="#2563EB" />
    <circle cx="44" cy="36" r="12" fill="#2563EB" />
    <text x="44" y="40" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#FFFFFF">
      0
    </text>
    <circle cx="44" cy="90" r="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="44" y="94" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#111827">
      1
    </text>

    <line x1="100" y1="78" x2="100" y2="52" stroke="#8B5CF6" strokeWidth="2" />
    <polygon points="96,54 100,46 104,54" fill="#8B5CF6" />
    <circle cx="100" cy="36" r="12" fill="#8B5CF6" />
    <text x="100" y="40" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#FFFFFF">
      2
    </text>
    <circle cx="100" cy="90" r="12" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="100" y="94" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      3
    </text>

    {/* Union arrow */}
    <path d="M 130 66 H 178" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    <polygon points="176,62 184,66 176,70" fill="#2563EB" />
    <rect x="128" y="42" width="58" height="18" rx="9" fill="#DBE1FF" />
    <text x="157" y="54" textAnchor="middle" fontSize="9" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      union(1,3)
    </text>

    {/* After union */}
    <text x="250" y="18" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#1D4ED8">
      AFTER: root = 0
    </text>
    <line x1="224" y1="72" x2="244" y2="48" stroke="#2563EB" strokeWidth="2" />
    <line x1="276" y1="72" x2="256" y2="48" stroke="#8B5CF6" strokeWidth="2" />
    <line x1="276" y1="104" x2="276" y2="90" stroke="#8B5CF6" strokeWidth="2" />

    <circle cx="250" cy="38" r="13" fill="#2563EB" />
    <text x="250" y="42" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="700" fill="#FFFFFF">
      0
    </text>
    <circle cx="218" cy="80" r="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="218" y="84" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#111827">
      1
    </text>
    <circle cx="276" cy="80" r="12" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="276" y="84" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      2
    </text>
    <circle cx="276" cy="114" r="11" fill="#FFFFFF" stroke="#D9E2EF" strokeWidth="1.5" />
    <text x="276" y="118" textAnchor="middle" fontSize="10" fontFamily={mono} fontWeight="600" fill="#111827">
      3
    </text>
  </svg>
);
