import React from 'react';
import type { HeroBannerProps } from './PythonHeroBanner';

/** Decorative wide hero banner for the SQL & PostgreSQL track (relational tables, FK join & window frame). */
export const SqlPostgresHeroBanner: React.FC<HeroBannerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`.trim()}
    aria-hidden="true"
  >
    <rect width="1200" height="240" fill="#F9FAFB" />
    <ellipse cx="900" cy="120" rx="360" ry="125" fill="#EFF6FF" opacity="0.75" />
    <ellipse cx="1050" cy="175" rx="200" ry="80" fill="#F5F3FF" opacity="0.7" />

    {/* Left table: users */}
    <rect x="520" y="42" width="236" height="148" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <rect x="520" y="42" width="236" height="32" rx="10" fill="#EFF6FF" />
    <text x="536" y="63" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#1D4ED8">
      users (id, name)
    </text>
    <rect x="530" y="84" width="216" height="28" rx="6" fill="#EFF6FF" stroke="#2563EB" />
    <text x="542" y="102" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#1D4ED8">
      1 | Ada Lovelace
    </text>
    <rect x="530" y="118" width="216" height="28" rx="6" fill="#F9FAFB" stroke="#E5E7EB" />
    <text x="542" y="136" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fill="#22252A">
      2 | Grace Hopper
    </text>
    <rect x="530" y="152" width="216" height="28" rx="6" fill="#F9FAFB" stroke="#E5E7EB" />
    <text x="542" y="170" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fill="#6B7280">
      3 | Alan Turing
    </text>

    {/* Join connector */}
    <path d="M756 98 C805 98, 805 98, 852 98" stroke="#2563EB" strokeWidth="2.5" />
    <polygon points="852,92 864,98 852,104" fill="#2563EB" />
    <rect x="774" y="66" width="68" height="22" rx="6" fill="#FFFFFF" stroke="#2563EB" />
    <text x="808" y="81" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="10" fontWeight="700" fill="#2563EB">
      JOIN
    </text>

    {/* Right table: orders */}
    <rect x="868" y="42" width="276" height="148" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <rect x="868" y="42" width="276" height="32" rx="10" fill="#F5F3FF" />
    <text x="884" y="63" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#6D28D9">
      orders (user_id, total)
    </text>
    <rect x="878" y="84" width="256" height="28" rx="6" fill="#F5F3FF" stroke="#8B5CF6" />
    <text x="890" y="102" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="700" fill="#6D28D9">
      u=1 | $120 | sum=$120
    </text>
    <rect x="878" y="118" width="256" height="28" rx="6" fill="#F5F3FF" stroke="#8B5CF6" strokeDasharray="4 3" />
    <text x="890" y="136" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="600" fill="#6D28D9">
      u=1 | $80  | sum=$200
    </text>
    <rect x="878" y="152" width="256" height="28" rx="6" fill="#F9FAFB" stroke="#E5E7EB" />
    <text x="890" y="170" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fill="#6B7280">
      u=2 | $95  | sum=$95
    </text>
  </svg>
);
