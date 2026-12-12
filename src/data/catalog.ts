import { PYTHON_COURSE } from './courses/pythonCourse';
import { DSA_COURSE } from './courses/dsaCourse';
import { C_POINTERS_COURSE } from './courses/cPointersCourse';
import { SQL_POSTGRES_COURSE } from './courses/sqlPostgresCourse';
import { QUIZ_QUESTIONS } from './quizzes';
import { CourseInfo } from './curriculumTypes';

export * from './curriculumTypes';
export { QUIZ_QUESTIONS };

export const COURSES: CourseInfo[] = [
  PYTHON_COURSE,
  DSA_COURSE,
  C_POINTERS_COURSE,
  SQL_POSTGRES_COURSE,
];

export interface InternshipListing {
  id: string;
  company: string;
  role: string;
  location: string;
  stipend: string;
  duration: string;
  track: string;
  skills: string[];
  deadline: string;
}

export const INTERNSHIP_LISTINGS: InternshipListing[] = [
  {
    id: 'int-1',
    company: 'NexaCloud Systems',
    role: 'Systems & C/C++ Engineering Intern',
    location: 'Bengaluru (Hybrid)',
    stipend: 'Demo Track',
    duration: '12 Weeks',
    track: 'C Pointers & Memory',
    skills: ['C', 'Memory Management', 'Linux', 'GDB'],
    deadline: 'Jan 15, 2027',
  },
  {
    id: 'int-2',
    company: 'DataForge Labs',
    role: 'Database & SQL Intern',
    location: 'Remote',
    stipend: 'Demo Track',
    duration: '10 Weeks',
    track: 'PostgreSQL & Relational Modeling',
    skills: ['PostgreSQL', 'SQL Joins', 'B-Tree Indexing', 'MVCC'],
    deadline: 'Jan 22, 2027',
  },
  {
    id: 'int-3',
    company: 'AlgoPulse AI',
    role: 'Python & DSA Teaching Fellow',
    location: 'Hyderabad',
    stipend: 'Demo Track',
    duration: '8 Weeks',
    track: 'DSA & Python Tracing',
    skills: ['Python', 'Trees & Graphs', 'Sorting', 'Technical Writing'],
    deadline: 'Feb 02, 2027',
  },
  {
    id: 'int-4',
    company: 'Vertex Compiler Studio',
    role: 'Developer Tools Frontend Intern',
    location: 'Remote',
    stipend: 'Demo Track',
    duration: '12 Weeks',
    track: 'Visualization Tooling',
    skills: ['TypeScript', 'React', 'SVG/Canvas', 'State Machines'],
    deadline: 'Feb 10, 2027',
  },
];

export const VISUALIZER_LINKS = [
  { title: 'Array & Binary Search', path: '/workspace?course=dsa&lesson=dsa-1', category: 'Workspace', icon: 'view_sidebar' },
  { title: 'Bubble Sort', path: '/visualize/bubble-sort', category: 'Algorithms', icon: 'bar_chart' },
  { title: 'Stack, Queue & Linked List', path: '/visualize/stack-queue-linked-list', category: 'Data Structures', icon: 'layers' },
  { title: 'Binary Trees & Graph Traversal', path: '/visualize/binary-trees-graph-traversal', category: 'Trees & Graphs', icon: 'account_tree' },
  { title: 'Python Variable Tracing & Loops', path: '/visualize/python-tracing', category: 'Python', icon: 'terminal' },
  { title: 'C Pointers & Memory Allocation', path: '/visualize/c-pointers', category: 'C / Systems', icon: 'memory' },
  { title: 'SQL Joins & Relational Tables', path: '/visualize/sql-joins', category: 'SQL', icon: 'table_chart' },
  { title: 'PostgreSQL Transactions & Indexes', path: '/visualize/postgresql', category: 'PostgreSQL', icon: 'database' },
];
