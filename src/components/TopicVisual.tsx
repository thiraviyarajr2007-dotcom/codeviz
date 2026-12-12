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
        <rect x="14" y="16" width="76" height="26" rx="6" fill="#ffffff" stroke="#c3c6d7" />
        <text x="52" y="33" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
          nums
        </text>
        <line x1="90" y1="29" x2="124" y2="29" stroke="#2563eb" strokeWidth="2" />
        <polygon points="124,25 132,29 124,33" fill="#2563eb" />
        <rect x="134" y="14" width="132" height="30" rx="7" fill="#dbe1ff" stroke="#2563eb" />
        <text x="200" y="33" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#00174b">
          [2, 4, 6, 8]
        </text>

        <rect x="14" y="54" width="76" height="26" rx="6" fill="#ffffff" stroke="#c3c6d7" />
        <text x="52" y="71" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
          total
        </text>
        <line x1="90" y1="67" x2="124" y2="67" stroke="#712ae2" strokeWidth="2" />
        <polygon points="124,63 132,67 124,71" fill="#712ae2" />
        <rect x="134" y="52" width="66" height="30" rx="7" fill="#eaddff" stroke="#712ae2" />
        <text x="167" y="71" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#25005a">
          20
        </text>
        <text x="236" y="71" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600" fill="#434655">
          4 steps
        </text>
      </svg>
    );
  }

  if (slug === 'dsa') {
    return (
      <svg
        viewBox="0 0 280 96"
        className={`w-full h-24 rounded-lg bg-surface-container-low border border-outline-variant/60 ${className}`}
        aria-hidden="true"
      >
        {/* Mini Binary Tree */}
        <line x1="70" y1="24" x2="40" y2="60" stroke="#c3c6d7" strokeWidth="2" />
        <line x1="70" y1="24" x2="100" y2="60" stroke="#712ae2" strokeWidth="2" />
        <circle cx="70" cy="24" r="13" fill="#2563eb" />
        <text x="70" y="28" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#ffffff">
          10
        </text>
        <circle cx="40" cy="64" r="12" fill="#ffffff" stroke="#c3c6d7" strokeWidth="1.5" />
        <text x="40" y="68" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
          5
        </text>
        <circle cx="100" cy="64" r="12" fill="#eaddff" stroke="#712ae2" strokeWidth="1.5" />
        <text x="100" y="68" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#25005a">
          15
        </text>

        {/* Mini Sorting Bars */}
        <rect x="148" y="54" width="18" height="26" rx="4" fill="#c3c6d7" />
        <rect x="172" y="34" width="18" height="46" rx="4" fill="#2563eb" />
        <rect x="196" y="42" width="18" height="38" rx="4" fill="#712ae2" />
        <rect x="220" y="22" width="18" height="58" rx="4" fill="#10b981" />
        <rect x="244" y="14" width="18" height="66" rx="4" fill="#10b981" />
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
        <rect x="14" y="18" width="96" height="60" rx="8" fill="#ffffff" stroke="#c3c6d7" />
        <text x="24" y="35" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#434655">
          int *arr
        </text>
        <rect x="22" y="42" width="80" height="24" rx="5" fill="#eaddff" stroke="#712ae2" />
        <text x="62" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#5a00c6">
          0x6000A0
        </text>

        {/* Pointer Curve */}
        <path d="M 110 54 C 128 54, 130 48, 148 48" fill="none" stroke="#712ae2" strokeWidth="2" />
        <polygon points="146,44 154,48 146,52" fill="#712ae2" />

        {/* Heap Block */}
        <rect x="156" y="18" width="110" height="60" rx="8" fill="#dbe1ff" stroke="#2563eb" />
        <text x="166" y="34" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#003ea8">
          Heap 0x6000A0
        </text>
        <rect x="164" y="42" width="28" height="24" rx="4" fill="#ffffff" stroke="#2563eb" />
        <text x="178" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#191c1d">
          7
        </text>
        <rect x="197" y="42" width="28" height="24" rx="4" fill="#ffffff" stroke="#2563eb" />
        <text x="211" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#191c1d">
          14
        </text>
        <rect x="230" y="42" width="28" height="24" rx="4" fill="#ffffff" stroke="#2563eb" />
        <text x="244" y="58" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#191c1d">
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
      <rect x="14" y="16" width="96" height="64" rx="7" fill="#ffffff" stroke="#c3c6d7" />
      <rect x="14" y="16" width="96" height="20" rx="7" fill="#dbe1ff" />
      <text x="62" y="30" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#00174b">
        students
      </text>
      <text x="24" y="52" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#191c1d">
        1 | Aarav
      </text>
      <text x="24" y="68" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#434655">
        2 | Diya
      </text>

      {/* Join Link */}
      <line x1="110" y1="48" x2="152" y2="48" stroke="#2563eb" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="131" cy="48" r="10" fill="#eaddff" stroke="#712ae2" />
      <text x="131" y="52" textAnchor="middle" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="700" fill="#5a00c6">
        ON
      </text>

      {/* Right Table */}
      <rect x="154" y="16" width="112" height="64" rx="7" fill="#ffffff" stroke="#c3c6d7" />
      <rect x="154" y="16" width="112" height="20" rx="7" fill="#eaddff" />
      <text x="210" y="30" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#25005a">
        enrollments
      </text>
      <text x="164" y="52" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#191c1d">
        1 | Python
      </text>
      <text x="164" y="68" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#434655">
        2 | SQL
      </text>
    </svg>
  );
};
