import type { Chrome } from './CodeVizViews';

export const chrome: Chrome = {
  logo: '/assets/code_viz_logo_trimmed.png', home: '/',
  nav: [
    { label: 'Courses', href: '/courses' }, { label: 'Visualizers', href: '/#visualizers' },
    { label: 'Workspace', href: '/workspace' }, { label: 'Practice', href: '/practice' },
    { label: 'Internships', href: '/internships' }, { label: 'Support', href: '/support' },
  ],
  footer: [
    { label: 'Courses', href: '/courses' }, { label: 'Workspace', href: '/workspace' },
    { label: 'FAQ & Support', href: '/support' }, { label: 'Future Plans (Inactive)', href: '/pricing' },
    { label: 'Admin (staff only)', href: '/admin' },
  ],
  dashboard: { label: 'Dashboard', href: '/dashboard' },
  admin: { label: 'Admin (staff only)', href: '/admin' },
  notifications: { label: 'Notifications', href: '/notifications' },
};
