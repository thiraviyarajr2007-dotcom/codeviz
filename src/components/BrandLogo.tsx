import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  to = '/',
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-6 sm:h-7' : size === 'lg' ? 'h-9' : 'h-7 sm:h-8';

  const ariaLabel =
    to === '/dashboard'
      ? 'CodeViz Dashboard'
      : to === '/'
      ? 'CodeViz Home'
      : 'CodeViz';

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 min-h-[40px] sm:min-h-[36px] focus-visible:outline-primary rounded-lg shrink-0 active:scale-[0.97] transition-transform duration-100 ${className}`}
      aria-label={ariaLabel}
    >
      {/* The PNG ships without an alpha channel: multiply drops its white box on light chrome,
          invert + hue-rotate + screen re-inks the mark and makes the box a no-op on dark chrome. */}
      <img
        src="/assets/code_viz_logo.png"
        alt="CodeViz"
        className={`${heightClass} w-auto object-contain mix-blend-multiply dark:mix-blend-screen dark:invert dark:hue-rotate-180`}
      />
    </Link>
  );
};
