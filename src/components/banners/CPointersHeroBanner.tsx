import React from 'react';
import type { HeroBannerProps } from './PythonHeroBanner';

/** Decorative wide hero banner for the C Pointers & Memory track (stack frames, hex addresses & pointers). */
export const CPointersHeroBanner: React.FC<HeroBannerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`.trim()}
    aria-hidden="true"
  >
    <rect width="1200" height="240" fill="#F9FAFB" />
    <ellipse cx="920" cy="120" rx="350" ry="125" fill="#EFF6FF" opacity="0.75" />

    {/* Stack frame card */}
    <rect x="520" y="42" width="210" height="154" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <rect x="520" y="42" width="210" height="32" rx="12" fill="#EFF6FF" />
    <text x="538" y="63" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#1D4ED8">
      stack frame: main()
    </text>

    {/* int x = 42 */}
    <rect x="538" y="88" width="174" height="40" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
    <text x="550" y="112" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="600" fill="#22252A">
      int x = 42
    </text>
    <text x="698" y="112" textAnchor="end" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fill="#6B7280">
      0x104
    </text>

    {/* int *p = &x */}
    <rect x="538" y="140" width="174" height="40" rx="8" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="550" y="164" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="700" fill="#6D28D9">
      int *p = 0x104
    </text>

    {/* Curved pointer arrow */}
    <path d="M712 160 C775 160, 775 88, 836 88" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
    <polygon points="836,82 848,88 836,94" fill="#8B5CF6" />

    {/* Contiguous memory cells on right */}
    {[
      { y: 42, addr: '0x100', val: '0x00', hi: false },
      { y: 82, addr: '0x104', val: '42', hi: true },
      { y: 122, addr: '0x108', val: '0x104', hi: false },
      { y: 162, addr: '0x10C', val: 'NULL', hi: false },
    ].map((row) => (
      <g key={row.addr}>
        <rect
          x="852"
          y={row.y}
          width="284"
          height="34"
          rx="7"
          fill={row.hi ? '#EFF6FF' : '#FFFFFF'}
          stroke={row.hi ? '#2563EB' : '#E5E7EB'}
          strokeWidth={row.hi ? '2' : '1.5'}
        />
        <text x="868" y={row.y + 21} fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="600" fill="#6B7280">
          {row.addr}
        </text>
        <line x1="932" y1={row.y + 6} x2="932" y2={row.y + 28} stroke="#E5E7EB" />
        <text
          x="950"
          y={row.y + 21}
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="12"
          fontWeight="700"
          fill={row.hi ? '#1D4ED8' : '#22252A'}
        >
          {row.val}
        </text>
        {row.hi && (
          <text x="1120" y={row.y + 21} textAnchor="end" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#2563EB">
            *p deref
          </text>
        )}
      </g>
    ))}
  </svg>
);
