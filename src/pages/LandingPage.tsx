import React from 'react';
import { LandingView } from '../codeviz-six/CodeVizViews';
import { chrome, labs, makeCourses } from '../codeviz-six/adapters';
import { useAppState } from '../state/AppContext';

export const LandingPage: React.FC = () => {
  const { state, toggleBookmarkCourse } = useAppState();
  return <LandingView
    chrome={chrome} courses={makeCourses(state, toggleBookmarkCourse)} labs={labs}
    start={{ label: 'Start Learning Free', href: '/courses' }}
    workspace={{ label: 'Open Workspace', href: '/workspace' }}
    catalog={{ label: 'View Full Catalog', href: '/courses' }}
    quiz={{ label: 'Practice Quiz', href: '/practice' }}
    internships={{ label: 'Internships (Demo)', href: '/internships' }}
    labLabel="7 visual labs"
  />;
};
