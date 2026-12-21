import React from 'react';
import { PythonHeroBanner } from './PythonHeroBanner';
import { DsaLinearHeroBanner } from './DsaLinearHeroBanner';
import { DsaNonlinearHeroBanner } from './DsaNonlinearHeroBanner';
import { CPointersHeroBanner } from './CPointersHeroBanner';
import { SqlPostgresHeroBanner } from './SqlPostgresHeroBanner';

export interface TrackHeroBannerProps {
  slug: string;
  className?: string;
}

/** Renders the matching wide decorative hero banner SVG for any of the 5 CodeViz learning tracks. */
export const TrackHeroBanner: React.FC<TrackHeroBannerProps> = ({ slug, className = '' }) => {
  switch (slug) {
    case 'python':
      return <PythonHeroBanner className={className} />;
    case 'dsa':
      return <DsaLinearHeroBanner className={className} />;
    case 'dsa-nonlinear':
      return <DsaNonlinearHeroBanner className={className} />;
    case 'c-pointers':
      return <CPointersHeroBanner className={className} />;
    case 'sql-postgresql':
      return <SqlPostgresHeroBanner className={className} />;
    default:
      return <PythonHeroBanner className={className} />;
  }
};

export {
  PythonHeroBanner,
  DsaLinearHeroBanner,
  DsaNonlinearHeroBanner,
  CPointersHeroBanner,
  SqlPostgresHeroBanner,
};
