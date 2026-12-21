import React from 'react';

export interface HeroBannerProps {
  className?: string;
}

/** Decorative wide hero banner for the Python Programming track (loop & object-reference motif). */
export const PythonHeroBanner: React.FC<HeroBannerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full object-cover ${className}`.trim()}
    aria-hidden="true"
  >
    <rect width="1200" height="240" fill="#F9FAFB" />
    {/* Subtle ambient wash on right */}
    <ellipse cx="960" cy="120" rx="340" ry="130" fill="#EFF6FF" opacity="0.85" />
    <ellipse cx="780" cy="185" rx="220" ry="80" fill="#F5F3FF" opacity="0.8" />

    {/* Flowing snake / loop curve */}
    <path
      d="M470 164 C540 164, 540 68, 620 68 L840 68 C905 68, 905 168, 840 168 L675 168"
      stroke="#2563EB"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeDasharray="8 6"
    />
    <polygon points="675,161 661,168 675,175" fill="#2563EB" />

    {/* Secondary return loop */}
    <path
      d="M910 118 C980 118, 995 54, 1075 54 C1135 54, 1145 120, 1095 152"
      stroke="#8B5CF6"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="1095" cy="152" r="5" fill="#8B5CF6" />

    {/* Variable binding card */}
    <rect x="520" y="42" width="124" height="50" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <text x="540" y="63" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="600" fill="#6B7280">
      nums
    </text>
    <text x="540" y="81" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#22252A">
      [2, 4, 6, 8]
    </text>

    {/* Loop iteration pill */}
    <rect x="708" y="42" width="168" height="50" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
    <text x="792" y="63" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="600" fill="#1D4ED8">
      for x in nums:
    </text>
    <text x="792" y="81" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="700" fill="#2563EB">
      total += x
    </text>

    {/* Output accumulator card */}
    <rect x="572" y="142" width="144" height="52" rx="10" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="1.5" />
    <text x="644" y="164" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" fontWeight="600" fill="#6D28D9">
      accumulator
    </text>
    <text x="644" y="183" textAnchor="middle" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="14" fontWeight="700" fill="#22252A">
      total = 20
    </text>

    {/* Generator / yield badge */}
    <rect x="944" y="132" width="184" height="54" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
    <circle cx="968" cy="159" r="9" fill="#3B82F6" opacity="0.18" />
    <circle cx="968" cy="159" r="4" fill="#3B82F6" />
    <text x="986" y="155" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="600" fill="#6B7280">
      Step trace
    </text>
    <text x="986" y="173" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="12" fontWeight="700" fill="#22252A">
      yield x * 2
    </text>
  </svg>
);
