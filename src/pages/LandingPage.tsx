import React, { Suspense, lazy, useEffect, useState } from 'react';
import { LandingView } from '../codeviz-six/LandingShared';
import { chrome } from '../codeviz-six/chrome';
import { LANDING_FREE_COURSE_COUNT, LANDING_LAB_LABEL } from '../codeviz-six/landingMeta';

const LandingBelowFold = lazy(() =>
  import('../codeviz-six/LandingBelowFold').then((module) => ({ default: module.LandingBelowFold }))
);

const DeferredLandingBelowFold: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <LandingBelowFold />
    </Suspense>
  );
};

export const LandingPage: React.FC = () => (
  <LandingView
    chrome={chrome}
    freeCourseCount={LANDING_FREE_COURSE_COUNT}
    labLabel={LANDING_LAB_LABEL}
    start={{ label: 'Start Learning Free', href: '/courses' }}
    workspace={{ label: 'Open Workspace', href: '/workspace' }}
    belowFold={<DeferredLandingBelowFold />}
  />
);
