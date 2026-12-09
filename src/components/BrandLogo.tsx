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
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-10' : 'h-8';

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 focus-visible:outline-primary rounded-lg shrink-0 ${className}`}
      aria-label="CodeViz Home"
    >
      <img
        src="/assets/code_viz_logo.png"
        alt="CodeViz"
        className={`${heightClass} w-auto object-contain mix-blend-multiply`}
      />
    </Link>
  );
};
