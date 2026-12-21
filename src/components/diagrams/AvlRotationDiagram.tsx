import React from 'react';

export interface TopicDiagramProps {
  className?: string;
  decorative?: boolean;
}

const mono = 'JetBrains Mono, ui-monospace, monospace';
const sans = 'Inter, system-ui, sans-serif';

/** Static overview diagram showing an LL-imbalance AVL tree before and after right rotation with balance factors. */
export const AvlRotationDiagram: React.FC<TopicDiagramProps> = ({
  className = '',
  decorative = false,
}) => (
  <svg
    viewBox="0 0 320 132"
    className={`w-full h-auto rounded-xl border border-[#D9E2EF] bg-[#F9FAFB] ${className}`.trim()}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative || undefined}
    aria-label={decorative ? undefined : 'AVL right rotation balancing left-heavy tree'}
  >
    {!decorative && <title>AVL Right Rotation with Balance Factors</title>}

    {/* Left: Left-heavy before rotation */}
    <text x="72" y="18" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#434655">
      LEFT-HEAVY (bf = +2)
    </text>
    <line x1="88" y1="40" x2="60" y2="70" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
    <line x1="60" y1="70" x2="36" y2="100" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />

    <circle cx="88" cy="40" r="13" fill="#EFE7FF" stroke="#8B5CF6" strokeWidth="1.75" />
    <text x="88" y="44" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="700" fill="#6D28D9">
      30
    </text>
    <text x="108" y="34" fontSize="9" fontFamily={mono} fontWeight="700" fill="#8B5CF6">
      +2
    </text>

    <circle cx="60" cy="70" r="12" fill="#DBE1FF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="60" y="74" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      20
    </text>
    <text x="79" y="66" fontSize="9" fontFamily={mono} fontWeight="600" fill="#2563EB">
      +1
    </text>

    <circle cx="36" cy="100" r="12" fill="#FFFFFF" stroke="#D9E2EF" strokeWidth="1.5" />
    <text x="36" y="104" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="600" fill="#111827">
      10
    </text>
    <text x="54" y="104" fontSize="9" fontFamily={mono} fill="#434655">
      0
    </text>

    {/* Center rotation arrow */}
    <path d="M 134 68 H 176" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    <polygon points="174,64 182,68 174,72" fill="#2563EB" />
    <rect x="132" y="44" width="52" height="18" rx="9" fill="#DBE1FF" />
    <text x="158" y="56" textAnchor="middle" fontSize="9" fontFamily={sans} fontWeight="700" fill="#1D4ED8">
      rotateR
    </text>

    {/* Right: Balanced after rotation */}
    <text x="248" y="18" textAnchor="middle" fontSize="9.5" fontFamily={sans} fontWeight="700" fill="#1D4ED8">
      BALANCED (|bf| ≤ 1)
    </text>
    <line x1="248" y1="44" x2="214" y2="88" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    <line x1="248" y1="44" x2="282" y2="88" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />

    <circle cx="248" cy="44" r="14" fill="#2563EB" />
    <text x="248" y="48" textAnchor="middle" fontSize="11" fontFamily={mono} fontWeight="700" fill="#FFFFFF">
      20
    </text>
    <text x="268" y="38" fontSize="9" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      0
    </text>

    <circle cx="214" cy="88" r="13" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="214" y="92" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#111827">
      10
    </text>
    <text x="214" y="114" textAnchor="middle" fontSize="9" fontFamily={mono} fill="#434655">
      bf: 0
    </text>

    <circle cx="282" cy="88" r="13" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.5" />
    <text x="282" y="92" textAnchor="middle" fontSize="10.5" fontFamily={mono} fontWeight="700" fill="#1D4ED8">
      30
    </text>
    <text x="282" y="114" textAnchor="middle" fontSize="9" fontFamily={mono} fill="#434655">
      bf: 0
    </text>
  </svg>
);
