import React from 'react';
import type { HeroBannerProps } from './PythonHeroBanner';

/** Decorative wide hero banner for the DSA Linear track (arrays, sliding window & linked nodes). */
export const DsaLinearHeroBanner: React.FC<HeroBannerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`.trim()}
    aria-hidden="true"
  >
    <rect width="1200" height="240" fill="#F9FAFB" />
    <ellipse cx="900" cy="120" rx="380" ry="125" fill="#EFF6FF" opacity="0.8" />

    {/* Sliding window highlight */}
    <rect x="596" y="48" width="232" height="72" rx="12" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="6 4" />
    <text x="712" y="38" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#6D28D9">
      window [L .. R]
    </text>

    {/* Contiguous array cells */}
    {[
      { x: 520, idx: '0', val: '12', active: false },
      { x: 608, idx: '1', val: '24', active: true },
      { x: 696, idx: '2', val: '31', active: true },
      { x: 784, idx: '3', val: '19', active: false },
      { x: 872, idx: '4', val: '45', active: false },
      { x: 960, idx: '5', val: '52', active: false },
    ].map((cell) => (
      <g key={cell.idx}>
        <rect
          x={cell.x}
          y="60"
          width="74"
          height="48"
          rx="8"
          fill={cell.active ? '#EFF6FF' : '#FFFFFF'}
          stroke={cell.active ? '#2563EB' : '#E5E7EB'}
          strokeWidth={cell.active ? '2' : '1.5'}
        />
        <text
          x={cell.x + 37}
          y="89"
          textAnchor="middle"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="15"
          fontWeight="700"
          fill={cell.active ? '#1D4ED8' : '#22252A'}
        >
          {cell.val}
        </text>
        <text
          x={cell.x + 37}
          y="124"
          textAnchor="middle"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="10"
          fill="#6B7280"
        >
          [{cell.idx}]
        </text>
      </g>
    ))}

    {/* Linked list / queue row below */}
    {[560, 720, 880, 1040].map((nx, i) => (
      <g key={nx}>
        <rect x={nx} y="154" width="104" height="42" rx="9" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <line x1={nx + 68} y1="154" x2={nx + 68} y2="196" stroke="#E5E7EB" strokeWidth="1.5" />
        <text x={nx + 34} y="180" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#22252A">
          {['head', 'node1', 'node2', 'tail'][i]}
        </text>
        <circle cx={nx + 86} cy="175" r="4" fill={i === 3 ? '#8B5CF6' : '#2563EB'} />
        {i < 3 && (
          <>
            <line x1={nx + 104} y1="175" x2={nx + 152} y2="175" stroke="#2563EB" strokeWidth="2" />
            <polygon points={`${nx + 152},170 ${nx + 160},175 ${nx + 152},180`} fill="#2563EB" />
          </>
        )}
      </g>
    ))}
  </svg>
);
