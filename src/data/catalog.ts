export interface LessonSummary {
  id: string;
  title: string;
  duration: string;
  type: 'Visualization' | 'Interactive Lab' | 'Practice Quiz';
  route: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: LessonSummary[];
}

export interface CourseInfo {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Python' | 'DSA' | 'C / Systems' | 'SQL & Databases';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessonsCount: number;
  visualizerRoute: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  icon: string;
  description: string;
  modules: CourseModule[];
}

export const COURSES: CourseInfo[] = [
  {
    slug: 'python',
    title: 'Python Programming',
    subtitle: 'Variable Tracing, Loops & Stack Frames',
    category: 'Python',
    level: 'Beginner',
    duration: '6h 30m',
    lessonsCount: 12,
    visualizerRoute: '/visualize/python-tracing',
    accentColor: 'primary',
    icon: 'terminal',
    description:
      'Build a rock-solid mental model of Python execution. Watch variables bind to objects, trace loop iterations line-by-line, and inspect call-stack frames.',
    modules: [
      {
        id: 'py-m1',
        title: 'Module 1: Variables, References & Loop Tracing',
        lessons: [
          { id: 'py-1', title: 'Variable Assignment & Object Binding', duration: '14 min', type: 'Visualization', route: '/visualize/python-tracing' },
          { id: 'py-2', title: 'For-Loop Iteration & Accumulators', duration: '18 min', type: 'Visualization', route: '/visualize/python-tracing' },
          { id: 'py-3', title: 'List Mutation vs Rebinding', duration: '16 min', type: 'Interactive Lab', route: '/workspace' },
          { id: 'py-4', title: 'Python Tracing Checkpoints', duration: '10 min', type: 'Practice Quiz', route: '/practice' },
        ],
      },
      {
        id: 'py-m2',
        title: 'Module 2: Searching & Algorithmic Thinking',
        lessons: [
          { id: 'py-5', title: 'Array & Binary Search (Python)', duration: '22 min', type: 'Interactive Lab', route: '/workspace' },
          { id: 'py-6', title: 'Bubble Sort Pass-by-Pass', duration: '20 min', type: 'Visualization', route: '/visualize/bubble-sort' },
        ],
      },
    ],
  },
  {
    slug: 'dsa',
    title: 'Data Structures & Algorithms',
    subtitle: 'Sorting, Linear Structures, Trees & Graph Traversal',
    category: 'DSA',
    level: 'Intermediate',
    duration: '11h 15m',
    lessonsCount: 18,
    visualizerRoute: '/visualize/bubble-sort',
    accentColor: 'secondary',
    icon: 'account_tree',
    description:
      'See how data moves in memory. Step through Bubble Sort swaps, Stack/Queue/Linked-List pointer updates, and BFS/DFS tree & graph traversals.',
    modules: [
      {
        id: 'dsa-m1',
        title: 'Module 1: Sorting & Searching Foundations',
        lessons: [
          { id: 'dsa-1', title: 'Array & Binary Search', duration: '22 min', type: 'Interactive Lab', route: '/workspace' },
          { id: 'dsa-2', title: 'Bubble Sort Visualizer', duration: '18 min', type: 'Visualization', route: '/visualize/bubble-sort' },
        ],
      },
      {
        id: 'dsa-m2',
        title: 'Module 2: Linear & Hierarchical Structures',
        lessons: [
          { id: 'dsa-3', title: 'Stack, Queue & Linked-List Operations', duration: '25 min', type: 'Visualization', route: '/visualize/stack-queue-linked-list' },
          { id: 'dsa-4', title: 'Binary Trees & BFS/DFS Traversal', duration: '28 min', type: 'Visualization', route: '/visualize/binary-trees-graph-traversal' },
          { id: 'dsa-5', title: 'DSA Complexity & Trace Quiz', duration: '15 min', type: 'Practice Quiz', route: '/practice' },
        ],
      },
    ],
  },
  {
    slug: 'c-pointers',
    title: 'C Pointers & Memory Allocation',
    subtitle: 'Stack Frames, Heap Blocks & Pointer Dereferencing',
    category: 'C / Systems',
    level: 'Intermediate',
    duration: '8h 45m',
    lessonsCount: 10,
    visualizerRoute: '/visualize/c-pointers',
    accentColor: 'secondary',
    icon: 'memory',
    description:
      'Demystify C pointers, hex memory addresses, malloc/free heap allocations, and dangling pointer hazards with an interactive stack-and-heap inspector.',
    modules: [
      {
        id: 'c-m1',
        title: 'Module 1: Stack Addresses & Indirection',
        lessons: [
          { id: 'c-1', title: 'Address-of (&) and Dereference (*)', duration: '20 min', type: 'Visualization', route: '/visualize/c-pointers' },
          { id: 'c-2', title: 'Dynamic Heap Allocation with malloc()', duration: '24 min', type: 'Visualization', route: '/visualize/c-pointers' },
          { id: 'c-3', title: 'Memory Safety & Pointer Quiz', duration: '12 min', type: 'Practice Quiz', route: '/practice' },
        ],
      },
    ],
  },
  {
    slug: 'sql-postgresql',
    title: 'SQL Joins & PostgreSQL Internals',
    subtitle: 'Relational Joins, MVCC Transactions & B-Tree Indexes',
    category: 'SQL & Databases',
    level: 'Intermediate',
    duration: '7h 20m',
    lessonsCount: 11,
    visualizerRoute: '/visualize/sql-joins',
    accentColor: 'primary',
    icon: 'database',
    description:
      'Inspect how INNER, LEFT, and RIGHT joins match rows step-by-step, and explore PostgreSQL MVCC snapshots, locks, and B-Tree index lookups.',
    modules: [
      {
        id: 'sql-m1',
        title: 'Module 1: Relational Algebra & Joins',
        lessons: [
          { id: 'sql-1', title: 'SQL Joins & Relational Tables', duration: '22 min', type: 'Visualization', route: '/visualize/sql-joins' },
          { id: 'sql-2', title: 'PostgreSQL Transactions & B-Tree Indexes', duration: '26 min', type: 'Visualization', route: '/visualize/postgresql' },
        ],
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  topic: string;
  prompt: string;
  codeSnippet: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Binary Search',
    prompt: 'In binary search on sorted array [4, 9, 12, 18, 23, 31, 45] with target = 23, what is the first mid index (0-based) checked?',
    codeSnippet: 'low = 0, high = 6\nmid = (low + high) // 2',
    options: ['Index 2 (value 12)', 'Index 3 (value 18)', 'Index 4 (value 23)', 'Index 5 (value 31)'],
    correctIndex: 1,
    explanation: '(0 + 6) // 2 = 3, which holds 18. Since 23 > 18, low moves to mid + 1 = 4.',
  },
  {
    id: 'q2',
    topic: 'C Pointers',
    prompt: 'What does *ptr evaluate to after executing the snippet below?',
    codeSnippet: 'int x = 42;\nint *ptr = &x;\n*ptr = 99;',
    options: ['Memory address of x', '42', '99', 'Undefined behavior'],
    correctIndex: 2,
    explanation: 'ptr stores &x. Writing *ptr = 99 mutates the value stored at x’s address to 99.',
  },
  {
    id: 'q3',
    topic: 'Bubble Sort',
    prompt: 'After the very first complete outer pass of Bubble Sort on [5, 1, 4, 2, 8], which element is guaranteed to be in its final sorted position?',
    codeSnippet: 'for i in range(n - 1):\n  for j in range(n - 1 - i):\n    if arr[j] > arr[j + 1]: swap()',
    options: ['1 at index 0', '5 at index 3', '8 at index 4', '2 at index 1'],
    correctIndex: 2,
    explanation: 'Each pass bubbles the largest unsorted value to the end of the unsorted suffix; 8 is already at the end and remains at index 4.',
  },
  {
    id: 'q4',
    topic: 'SQL Joins',
    prompt: 'Which join returns all rows from the left table (students) even when there is no matching row in enrollments?',
    codeSnippet: 'SELECT s.name, e.course_id\nFROM students s\n____ JOIN enrollments e ON s.id = e.student_id;',
    options: ['INNER', 'LEFT', 'RIGHT', 'CROSS'],
    correctIndex: 1,
    explanation: 'LEFT JOIN preserves every row from the left table and fills unmatched right-side columns with NULL.',
  },
  {
    id: 'q5',
    topic: 'Python Tracing',
    prompt: 'What is the final value of total after the loop completes?',
    codeSnippet: 'total = 0\nfor n in [2, 4, 6]:\n    total += n * 2',
    options: ['12', '24', '14', '6'],
    correctIndex: 1,
    explanation: 'Each element is doubled before adding: (2*2) + (4*2) + (6*2) = 4 + 8 + 12 = 24.',
  },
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
  { title: 'Array & Binary Search', path: '/workspace', category: 'Workspace', icon: 'view_sidebar' },
  { title: 'Bubble Sort', path: '/visualize/bubble-sort', category: 'Algorithms', icon: 'bar_chart' },
  { title: 'Stack, Queue & Linked List', path: '/visualize/stack-queue-linked-list', category: 'Data Structures', icon: 'layers' },
  { title: 'Binary Trees & Graph Traversal', path: '/visualize/binary-trees-graph-traversal', category: 'Trees & Graphs', icon: 'account_tree' },
  { title: 'Python Variable Tracing & Loops', path: '/visualize/python-tracing', category: 'Python', icon: 'terminal' },
  { title: 'C Pointers & Memory Allocation', path: '/visualize/c-pointers', category: 'C / Systems', icon: 'memory' },
  { title: 'SQL Joins & Relational Tables', path: '/visualize/sql-joins', category: 'SQL', icon: 'table_chart' },
  { title: 'PostgreSQL Transactions & Indexes', path: '/visualize/postgresql', category: 'PostgreSQL', icon: 'database' },
];
