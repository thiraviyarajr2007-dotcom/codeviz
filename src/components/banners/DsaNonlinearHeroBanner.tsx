import React from 'react';
import type { HeroBannerProps } from './PythonHeroBanner';

/** Decorative wide hero banner for the Non-Linear DSA track (trees, AVL & graph traversal). */
export const DsaNonlinearHeroBanner: React.FC<HeroBannerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`.trim()}
    aria-hidden="true"
  >
    <rect width="1200" height="240" fill="#F9FAFB" />
    <ellipse cx="880" cy="120" rx="370" ry="130" fill="#F5F3FF" opacity="0.7" />
    <ellipse cx="1030" cy="145" rx="220" ry="95" fill="#EFF6FF" opacity="0.85" />

    {/* Depth level guides */}
    <line x1="500" y1="54" x2="1150" y2="54" stroke="#E5E7EB" strokeDasharray="4 6" />
    <line x1="500" y1="122" x2="1150" y2="122" stroke="#E5E7EB" strokeDasharray="4 6" />
    <line x1="500" y1="190" x2="1150" y2="190" stroke="#E5E7EB" strokeDasharray="4 6" />

    {/* Binary / AVL tree edges */}
    <line x1="720" y1="54" x2="610" y2="122" stroke="#2563EB" strokeWidth="2.5" />
    <line x1="720" y1="54" x2="830" y2="122" stroke="#8B5CF6" strokeWidth="2.5" />
    <line x1="610" y1="122" x2="555" y2="190" stroke="#CBD5E1" strokeWidth="2" />
    <line x1="610" y1="122" x2="665" y2="190" stroke="#2563EB" strokeWidth="2.5" />
    <line x1="830" y1="122" x2="775" y2="190" stroke="#8B5CF6" strokeWidth="2.5" />
    <line x1="830" y1="122" x2="885" y2="190" stroke="#CBD5E1" strokeWidth="2" />

    {/* Tree nodes */}
    {[
      { cx: 720, cy: 54, label: '42', fill: '#2563EB', stroke: '#1D4ED8', ink: '#FFFFFF' },
      { cx: 610, cy: 122, label: '24', fill: '#EFF6FF', stroke: '#2563EB', ink: '#1D4ED8' },
      { cx: 830, cy: 122, label: '68', fill: '#F5F3FF', stroke: '#8B5CF6', ink: '#6D28D9' },
      { cx: 555, cy: 190, label: '11', fill: '#FFFFFF', stroke: '#E5E7EB', ink: '#22252A' },
      { cx: 665, cy: 190, label: '31', fill: '#EFF6FF', stroke: '#3B82F6', ink: '#1D4ED8' },
      { cx: 775, cy: 190, label: '55', fill: '#F5F3FF', stroke: '#8B5CF6', ink: '#6D28D9' },
      { cx: 885, cy: 190, label: '90', fill: '#FFFFFF', stroke: '#E5E7EB', ink: '#22252A' },
    ].map((n) => (
      <g key={n.label}>
        <circle cx={n.cx} cy={n.cy} r="20" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
        <text x={n.cx} y={n.cy + 5} textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="13" fontWeight="700" fill={n.ink}>
          {n.label}
        </text>
      </g>
    ))}

    {/* Connected graph cluster on right */}
    <path d="M980 78 L1085 66 L1120 148 L1015 174 Z" stroke="#3B82F6" strokeWidth="2" fill="none" />
    <line x1="980" y1="78" x2="1120" y2="148" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 4" />
    {[
      { cx: 980, cy: 78, t: 'A', fill: '#FFFFFF', stroke: '#2563EB', ink: '#2563EB' },
      { cx: 1085, cy: 66, t: 'B', fill: '#EFF6FF', stroke: '#2563EB', ink: '#1D4ED8' },
      { cx: 1120, cy: 148, t: 'C', fill: '#8B5CF6', stroke: '#6D28D9', ink: '#FFFFFF' },
      { cx: 1015, cy: 174, t: 'D', fill: '#FFFFFF', stroke: '#3B82F6', ink: '#22252A' },
    ].map((gNode) => (
      <g key={gNode.t}>
        <circle cx={gNode.cx} cy={gNode.cy} r="17" fill={gNode.fill} stroke={gNode.stroke} strokeWidth="2" />
        <text x={gNode.cx} y={gNode.cy + 5} textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="700" fill={gNode.ink}>
          {gNode.t}
        </text>
      </g>
    ))}
  </svg>
);
