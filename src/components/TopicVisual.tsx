import React from 'react';

interface TopicVisualProps {
  slug: string;
  className?: string;
}

export const TopicVisual: React.FC<TopicVisualProps> = ({ slug, className = '' }) => {
  if (slug === 'python') {
    return (
      <svg
        viewBox="0 0 280 96"
        className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`}
        aria-hidden="true"
      >
        {/* Variable names -> Object boxes */}
        <rect x="14" y="16" width="76" height="26" rx="6" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" />
        <text x="52" y="33" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-ink)">
          nums
        </text>
        <line x1="90" y1="29" x2="124" y2="29" stroke="var(--cv-color-primary)" strokeWidth="2" />
        <polygon points="124,25 132,29 124,33" fill="var(--cv-color-primary)" />
        <rect x="134" y="14" width="132" height="30" rx="7" fill="var(--cv-color-primary-fixed)" stroke="var(--cv-color-primary)" />
        <text x="200" y="33" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-primary-ink)">
          [2, 4, 6, 8]
        </text>

        <rect x="14" y="54" width="76" height="26" rx="6" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" />
        <text x="52" y="71" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-ink)">
          total
        </text>
        <line x1="90" y1="67" x2="124" y2="67" stroke="var(--cv-color-secondary-ink)" strokeWidth="2" />
        <polygon points="124,63 132,67 124,71" fill="var(--cv-color-secondary-ink)" />
        <rect x="134" y="52" width="66" height="30" rx="7" fill="var(--cv-color-secondary-fixed)" stroke="var(--cv-color-secondary-ink)" />
        <text x="167" y="71" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-secondary-ink)">
          20
        </text>
        <text x="236" y="71" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600" fill="var(--cv-color-muted)">
          4 steps
        </text>
      </svg>
    );
  }

  if (slug === 'dsa') {
    return (
      <svg viewBox="0 0 280 96" className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`} aria-hidden="true">
        <text x="18" y="20" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700" fill="var(--cv-color-muted)">ARRAY / WINDOW</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={18 + i * 47} y="29" width="40" height="30" rx="5" fill={i === 2 ? 'var(--cv-color-primary-fixed)' : 'var(--cv-color-surface)'} stroke={i === 2 ? 'var(--cv-color-primary)' : 'var(--cv-color-line)'} />
            <text x={38 + i * 47} y="48" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-ink)">{[2, 1, 3, 2][i]}</text>
          </g>
        ))}
        <line x1="19" y1="67" x2="154" y2="67" stroke="var(--cv-color-primary)" strokeWidth="3" />
        <text x="18" y="84" fontSize="9" fontFamily="Inter, sans-serif" fill="var(--cv-color-muted)">sliding window → deque frontier → O(n)</text>
        <rect x="184" y="23" width="78" height="54" rx="7" fill="var(--cv-color-secondary-fixed)" stroke="var(--cv-color-secondary-ink)" />
        <text x="223" y="41" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" fill="var(--cv-color-secondary-ink)">MAX PER WINDOW</text>
        <text x="223" y="62" textAnchor="middle" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-secondary-ink)">[3, 3]</text>
      </svg>
    );
  }

  if (slug === 'dsa-nonlinear') {
    return (
      <svg
        viewBox="0 0 280 96"
        className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`}
        aria-hidden="true"
      >
        {/* Mini Binary Tree */}
        <line x1="70" y1="24" x2="40" y2="60" stroke="var(--cv-color-line)" strokeWidth="2" />
        <line x1="70" y1="24" x2="100" y2="60" stroke="var(--cv-color-secondary-ink)" strokeWidth="2" />
        <circle cx="70" cy="24" r="13" fill="var(--cv-color-primary)" />
        <text x="70" y="28" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-surface)">
          10
        </text>
        <circle cx="40" cy="64" r="12" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" strokeWidth="1.5" />
        <text x="40" y="68" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-ink)">
          5
        </text>
        <circle cx="100" cy="64" r="12" fill="var(--cv-color-secondary-fixed)" stroke="var(--cv-color-secondary-ink)" strokeWidth="1.5" />
        <text x="100" y="68" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-secondary-ink)">
          15
        </text>

        {/* Mini Sorting Bars */}
        <rect x="148" y="54" width="18" height="26" rx="4" fill="var(--cv-color-line)" />
        <rect x="172" y="34" width="18" height="46" rx="4" fill="var(--cv-color-primary)" />
        <rect x="196" y="42" width="18" height="38" rx="4" fill="var(--cv-color-secondary-ink)" />
        <rect x="220" y="22" width="18" height="58" rx="4" fill="var(--cv-color-success)" />
        <rect x="244" y="14" width="18" height="66" rx="4" fill="var(--cv-color-success)" />
      </svg>
    );
  }

  if (slug === 'c-pointers') {
    return (
      <svg
        viewBox="0 0 280 96"
        className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`}
        aria-hidden="true"
      >
        {/* Stack slot */}
        <rect x="14" y="18" width="96" height="60" rx="8" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" />
        <text x="24" y="35" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-muted)">
          int *arr
        </text>
        <rect x="22" y="42" width="80" height="24" rx="5" fill="var(--cv-color-secondary-fixed)" stroke="var(--cv-color-secondary-ink)" />
        <text x="62" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-secondary-ink)">
          0x6000A0
        </text>

        {/* Pointer Curve */}
        <path d="M 110 54 C 128 54, 130 48, 148 48" fill="none" stroke="var(--cv-color-secondary-ink)" strokeWidth="2" />
        <polygon points="146,44 154,48 146,52" fill="var(--cv-color-secondary-ink)" />

        {/* Heap Block */}
        <rect x="156" y="18" width="110" height="60" rx="8" fill="var(--cv-color-primary-fixed)" stroke="var(--cv-color-primary)" />
        <text x="166" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="var(--cv-color-primary-ink)">
          Heap 0x6000A0
        </text>
        <rect x="164" y="42" width="28" height="24" rx="4" fill="var(--cv-color-surface)" stroke="var(--cv-color-primary)" />
        <text x="178" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-ink)">
          7
        </text>
        <rect x="197" y="42" width="28" height="24" rx="4" fill="var(--cv-color-surface)" stroke="var(--cv-color-primary)" />
        <text x="211" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-ink)">
          14
        </text>
        <rect x="230" y="42" width="28" height="24" rx="4" fill="var(--cv-color-surface)" stroke="var(--cv-color-primary)" />
        <text x="244" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-ink)">
          21
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 96"
      className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`}
      aria-hidden="true"
    >
      {/* Left Table */}
      <rect x="14" y="16" width="96" height="64" rx="7" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" />
      <rect x="14" y="16" width="96" height="20" rx="7" fill="var(--cv-color-primary-fixed)" />
      <text x="62" y="30" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-primary-ink)">
        students
      </text>
      <text x="24" y="52" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--cv-color-ink)">
        1 | Aarav
      </text>
      <text x="24" y="68" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--cv-color-muted)">
        2 | Diya
      </text>

      {/* Join Link */}
      <line x1="110" y1="48" x2="152" y2="48" stroke="var(--cv-color-primary)" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="131" cy="48" r="10" fill="var(--cv-color-secondary-fixed)" stroke="var(--cv-color-secondary-ink)" />
      <text x="131" y="52" textAnchor="middle" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="700" fill="var(--cv-color-secondary-ink)">
        ON
      </text>

      {/* Right Table */}
      <rect x="154" y="16" width="112" height="64" rx="7" fill="var(--cv-color-surface)" stroke="var(--cv-color-line)" />
      <rect x="154" y="16" width="112" height="20" rx="7" fill="var(--cv-color-secondary-fixed)" />
      <text x="210" y="30" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="var(--cv-color-secondary-ink)">
        enrollments
      </text>
      <text x="164" y="52" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--cv-color-ink)">
        1 | Python
      </text>
      <text x="164" y="68" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--cv-color-muted)">
        2 | SQL
      </text>
    </svg>
  );
};
