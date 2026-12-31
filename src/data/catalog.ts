import { C_ADDITION_PROBLEMS } from './courses/authoring/cProblems';
import { DSA_LINEAR_ADDITION_PROBLEMS } from './courses/authoring/dsaLinearProblems';
import { DSA_NONLINEAR_ADDITION_PROBLEMS } from './courses/authoring/dsaNonlinearProblems';
import { PYTHON_ADDITION_PROBLEMS } from './courses/authoring/pythonProblems';
import { SQL_ADDITION_PROBLEMS } from './courses/authoring/sqlProblems';
import { C_ADDITION_QUIZZES } from './courses/authoring/cQuizzes';
import { DSA_LINEAR_ADDITION_QUIZZES } from './courses/authoring/dsaLinearQuizzes';
import { DSA_NONLINEAR_ADDITION_QUIZZES } from './courses/authoring/dsaNonlinearQuizzes';
import { PYTHON_ADDITION_QUIZZES } from './courses/authoring/pythonQuizzes';
import { SQL_ADDITION_QUIZZES } from './courses/authoring/sqlQuizzes';
import { PYTHON_COURSE } from './courses/pythonCourse';
import { DSA_COURSE } from './courses/dsaCourse';
import { C_POINTERS_COURSE } from './courses/cPointersCourse';
import { SQL_POSTGRES_COURSE } from './courses/sqlPostgresCourse';
import { PYTHON_ADDITIONS } from './courses/authoring/pythonAdditions';
import { C_ADDITIONS } from './courses/authoring/cAdditions';
import { DSA_LINEAR_ADDITIONS } from './courses/authoring/dsaLinearAdditions';
import { DSA_NONLINEAR_ADDITIONS } from './courses/authoring/dsaNonlinearAdditions';
import { SQL_ADDITIONS } from './courses/authoring/sqlAdditions';
import { C_FOUNDATIONS } from './courses/authoring/cFoundations';
import { C_ADVANCED_MODULES } from './courses/authoring/cAdvancedTier';
import { QUIZ_QUESTIONS as BASE_QUIZ_QUESTIONS } from './quizzes';
import { CourseInfo, CourseModule, CurriculumLevel, QuizQuestion } from './curriculumTypes';

export * from './curriculumTypes';

function normalizeTable(spec: import('./curriculumTypes').LessonVisualSpec | undefined) {
  if (!spec?.headers || !spec.rows?.length) return spec;
  const width = spec.rows[0].middle === undefined ? 2 : 3;
  if (spec.headers.length <= width) return spec;
  return { ...spec, headers: [...spec.headers.slice(0, width - 1), spec.headers.slice(width - 1).join(' / ')] };
}

function withAdditions(course: CourseInfo, additions: CourseModule[]): CourseInfo {
  const nextSections = [...(course.sections ?? [])];
  const nextModules = [...course.modules];
  for (const module of additions) {
    const sectionId = module.sectionId ?? `${module.id}-section`;
    const normalizedModule: CourseModule = {
      ...module,
      courseSlug: course.slug,
      sectionId,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        visualSpec: normalizeTable(lesson.visualSpec),
        courseSlug: course.slug,
        moduleId: module.id,
        sectionId,
        route: lesson.route ?? `/workspace?course=${course.slug}&lesson=${lesson.id}`,
      })),
    };
    nextModules.push(normalizedModule);
    nextSections.push({
      id: sectionId,
      courseSlug: course.slug,
      number: nextSections.length + 1,
      title: module.title,
      summary: module.objective,
      moduleIds: [module.id],
    });
  }
  return { ...course, modules: nextModules, sections: nextSections };
}

interface ProgressionSectionPlan {
  level: CurriculumLevel;
  title: string;
  summary: string;
  /** Keep whole modules together when this explicit list is supplied. */
  moduleIds?: string[];
  /** Otherwise consume this many lessons in course order. */
  lessonCount?: number;
}

const addedProblemsByCourse: Record<string, NonNullable<CourseInfo['codingProblems']>> = {
  python: PYTHON_ADDITION_PROBLEMS,
  'c-pointers': C_ADDITION_PROBLEMS,
  dsa: DSA_LINEAR_ADDITION_PROBLEMS,
  'dsa-nonlinear': DSA_NONLINEAR_ADDITION_PROBLEMS,
  'sql-postgresql': SQL_ADDITION_PROBLEMS,
};

function withProgression(course: CourseInfo, plans: ProgressionSectionPlan[]): CourseInfo {
  const orderedLessons = course.modules.flatMap((module) => module.lessons);
  let cursor = 0;
  const claimed = new Set<string>();
  const sections = plans.map((plan, index) => {
    const lessons = plan.moduleIds
      ? course.modules.filter((module) => plan.moduleIds!.includes(module.id)).flatMap((module) => module.lessons)
      : orderedLessons.slice(cursor, cursor += plan.lessonCount ?? 0);
    if (lessons.length === 0 || lessons.some((lesson) => claimed.has(lesson.id))) {
      throw new Error(`Invalid progression section ${index + 1} for ${course.slug}`);
    }
    lessons.forEach((lesson) => claimed.add(lesson.id));
    const id = `${course.slug}-stage-${index + 1}`;
    return {
      id,
      courseSlug: course.slug,
      number: index + 1,
      level: plan.level,
      title: `Section ${index + 1} — ${plan.title}`,
      summary: plan.summary,
      moduleIds: [...new Set(lessons.map((lesson) => lesson.moduleId))],
      lessonIds: lessons.map((lesson) => lesson.id),
    };
  });
  if (claimed.size !== orderedLessons.length || orderedLessons.some((lesson) => !claimed.has(lesson.id))) {
    throw new Error(`Progression sections do not cover every ${course.slug} lesson`);
  }
  const sectionForLesson = new Map(sections.flatMap((section) => section.lessonIds.map((lessonId) => [lessonId, section.id] as const)));
  const modules = course.modules.map((module) => ({
    ...module,
    problemIds: module.problemIds ?? module.lessons.flatMap(lesson => lesson.problemIds ?? []),
    lessons: module.lessons.map((lesson) => ({ ...lesson, sectionId: sectionForLesson.get(lesson.id) })),
  }));
  const lessonForProblem = new Map<string, string>();
  for (const module of modules) {
    for (const lesson of module.lessons) {
      for (const problemId of lesson.problemIds ?? []) lessonForProblem.set(problemId, lesson.id);
    }
  }
  const firstLessonByModule = new Map(modules.map((module) => [module.id, module.lessons[0]?.id]));
  const codingProblems = [...(course.codingProblems ?? []), ...(addedProblemsByCourse[course.slug] ?? [])].map((problem) => {
    const lessonId = lessonForProblem.get(problem.id) ?? firstLessonByModule.get(problem.moduleId);
    return { ...problem, courseSlug: course.slug, sectionId: lessonId ? sectionForLesson.get(lessonId) ?? problem.sectionId : problem.sectionId };
  });
  return { ...course, modules, sections, codingProblems };
}

function splitDsaTrack(
  slug: 'dsa' | 'dsa-nonlinear',
  title: string,
  subtitle: string,
  includeModuleIds: string[],
  additions: CourseModule[],
): CourseInfo {
  const included = new Set(includeModuleIds);
  const modules = DSA_COURSE.modules
    .filter((module) => included.has(module.id))
    .map((module) => ({
      ...module,
      courseSlug: slug,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        courseSlug: slug,
        route: lesson.route?.replace('course=dsa', `course=${slug}`),
      })),
    }));
  const sections = (DSA_COURSE.sections ?? [])
    .map((section) => ({
      ...section,
      courseSlug: slug,
      moduleIds: section.moduleIds.filter((id) => included.has(id)),
    }))
    .filter((section) => section.moduleIds.length > 0)
    .map((section, index) => ({ ...section, number: index + 1 }));
  const problemModuleIds = new Set(modules.map((module) => module.id));
  const problemIds = new Set(modules.flatMap((module) => module.problemIds ?? []));
  const course: CourseInfo = {
    ...DSA_COURSE,
    slug,
    title,
    subtitle,
    visualizerRoute: slug === 'dsa' ? '/visualize/bubble-sort' : '/visualize/binary-trees-graph-traversal',
    description: slug === 'dsa'
      ? 'Build algorithmic foundations and master arrays, searching, sorting, stacks, queues, linked lists, and efficient sequence patterns through visual traces and applied practice.'
      : 'Explore trees and graphs from traversal fundamentals through balanced search trees, connectivity, range-query structures, and advanced integration projects.' ,
    learningOutcomes: slug === 'dsa'
      ? ['Analyze runtime and space growth', 'Trace linear search, binary search, and sorting', 'Choose arrays, linked lists, stacks, queues, and deques for a workload', 'Apply prefix sums, amortized analysis, and monotonic queues to practical problems']
      : ['Trace tree and graph traversals', 'Reason about height, ordering, balance, and rotations', 'Apply heaps, shortest paths, and disjoint sets', 'Design range-query and offline-connectivity solutions with explicit invariants'],
    modules,
    sections,
    codingProblems: (DSA_COURSE.codingProblems ?? [])
      .filter((problem) => problemModuleIds.has(problem.moduleId) || problemIds.has(problem.id))
      .map((problem) => ({ ...problem, courseSlug: slug })),
  };
  return withAdditions(course, additions);
}

const PYTHON_TRACK = withProgression(withAdditions(PYTHON_COURSE, PYTHON_ADDITIONS), [
  { level: 'Basic', title: 'First Programs and Core Values', summary: 'Run Python code, store values, and work with input and output.', moduleIds: ['py-m1', 'py-m2', 'py-m3'] },
  { level: 'Basic', title: 'Operators and Decisions', summary: 'Evaluate expressions and choose a path with Boolean logic and conditionals.', moduleIds: ['py-m4', 'py-m5', 'py-m6'] },
  { level: 'Basic', title: 'Loops and Text', summary: 'Repeat work safely, trace loops, and manipulate strings.', moduleIds: ['py-m7', 'py-m8', 'py-m9'] },
  { level: 'Basic', title: 'Collections and Structured Data', summary: 'Store, retrieve, and transform data with lists, tuples, sets, and dictionaries.', moduleIds: ['py-m10', 'py-m11', 'py-m12'] },
  { level: 'Basic', title: 'Functions and Reusable Code', summary: 'Write functions, understand scope, and organize reusable modules.', moduleIds: ['py-m13', 'py-m14', 'py-m15'] },
  { level: 'Medium', title: 'Files, Errors, and Comprehensions', summary: 'Handle files and failures safely, then express common transformations clearly.', moduleIds: ['py-m16', 'py-m17', 'py-m18'] },
  { level: 'High', title: 'Object-Oriented Programming', summary: 'Model state and behavior with classes, instances, inheritance, and encapsulation.', moduleIds: ['py-m19', 'py-m20', 'py-m21'] },
  { level: 'High', title: 'Recursion, Algorithms, and Testing', summary: 'Trace recursive calls, compare search and sort strategies, and test code.', moduleIds: ['py-m22', 'py-m23', 'py-m24', 'py-m25'] },
  { level: 'Extra High', title: 'Iterators and Generators', summary: 'Build lazy, one-pass data flows and reason about resource boundaries.', moduleIds: ['python-add-m1'] },
  { level: 'Extra High', title: 'Decorators and Cross-Cutting Behavior', summary: 'Wrap functions while preserving their contracts, metadata, and error behavior.', moduleIds: ['python-add-m2'] },
  { level: 'Extra High', title: 'JSON Event Pipeline Capstone', summary: 'Integrate validated ingestion, streaming aggregation, deterministic output, and tests.', moduleIds: ['python-add-m3'] },
]);
const C_TRACK = withProgression(withAdditions(
  {
    ...C_POINTERS_COURSE,
    title: 'C Programming: Foundations to Memory-Safe Systems',
    subtitle: 'First programs, control flow, arrays, pointers, dynamic memory, and safe binary data handling',
    level: 'Beginner',
    prerequisites: ['No prior C experience required; basic computer literacy'],
    learningOutcomes: [
      'Compile, run, and debug small C programs using clear compiler diagnostics',
      'Use scalar types, expressions, branches, loops, arrays, and functions with explicit bounds',
      'Trace addresses, pointer indirection, array decay, and pointer-based interfaces',
      'Allocate, resize, and release dynamic memory while preserving ownership and failure safety',
      'Parse binary records defensively and reason about alignment, byte order, and malformed input',
    ],
    description: 'Learn C from the first source file through control flow, arrays, functions, pointers, dynamic allocation, and defensive binary-data handling with guided memory visualizations and hands-on practice.',
    modules: [],
    sections: [],
  },
  [...C_FOUNDATIONS, ...C_POINTERS_COURSE.modules, ...C_ADDITIONS, ...C_ADVANCED_MODULES],
), [
  { level: 'Basic', title: 'Your First C Program', summary: 'Compile and run a small, well-formed C program.', lessonCount: 1 },
  { level: 'Basic', title: 'Types and Control Flow', summary: 'Trace values, expressions, decisions, and counted loops.', lessonCount: 1 },
  { level: 'Basic', title: 'Arrays and Functions', summary: 'Pass lengths explicitly and stay within valid array bounds.', lessonCount: 1 },
  { level: 'Basic', title: 'Memory Addresses', summary: 'Relate variables to storage locations and inspect addresses.', lessonCount: 1 },
  { level: 'Basic', title: 'Pointer Indirection', summary: 'Read and write through pointers using address-of and dereference.', lessonCount: 1 },
  { level: 'Medium', title: 'Pointers with Arrays and Functions', summary: 'Connect pointer parameters to arrays and function interfaces.', lessonCount: 2 },
  { level: 'High', title: 'Dynamic Memory and Safety', summary: 'Allocate and release heap memory and detect common lifetime errors.', lessonCount: 4 },
  { level: 'Extra High', title: 'Owning Growable Buffers', summary: 'Maintain buffer invariants through allocation failure and self-append cases.', lessonCount: 3 },
  { level: 'Extra High', title: 'Defensive Binary Record Parsing', summary: 'Parse and serialize untrusted bytes with explicit bounds and contracts.', lessonCount: 3 },
  { level: 'Extra High', title: 'Pointers & Indirection Mastery', summary: 'Multi-level indirection, pointer arithmetic, const safety, and callbacks.', moduleIds: ['c-adv-m6'] },
  { level: 'Extra High', title: 'Dynamic Memory & Undefined Behavior Defense', summary: 'Heap ownership, realloc atomicity, Valgrind/ASan, and UB prevention.', moduleIds: ['c-adv-m7'] },
  { level: 'Extra High', title: 'Bitwise Operations & File I/O Systems', summary: 'Bitmasks, endianness, and defensive binary file I/O.', moduleIds: ['c-adv-m8'] },
  { level: 'Extra High', title: 'Implementing Core Data Structures in C', summary: 'Arena-safe linked lists, stacks, queues, and hash tables in C.', moduleIds: ['c-adv-m9'] },
  { level: 'Extra High', title: 'Systems Architecture & Production C Patterns', summary: 'Opaque handles, state machines, error codes, and disk persistence.', moduleIds: ['c-adv-m10'] },
]);
const DSA_LINEAR_TRACK = withProgression(splitDsaTrack(
  'dsa',
  'DSA — Linear Structures & Algorithms',
  'Arrays, searching, sorting, stacks, queues, linked lists, and efficient sequence patterns',
  ['dsa-m1', 'dsa-m2'],
  DSA_LINEAR_ADDITIONS,
), [
  { level: 'Basic', title: 'Algorithm Steps and Big-O', summary: 'Compare work and memory growth before choosing an algorithm.', lessonCount: 1 },
  { level: 'Basic', title: 'Searching', summary: 'Trace linear and binary search and state their preconditions.', lessonCount: 1 },
  { level: 'Basic', title: 'Sorting', summary: 'Follow sort passes and inspect how an algorithm changes a sequence.', lessonCount: 1 },
  { level: 'Basic', title: 'Two Pointers', summary: 'Use ordered input and moving boundaries to find a valid pair.', lessonCount: 1 },
  { level: 'Basic', title: 'Sliding Windows', summary: 'Maintain a running window while processing contiguous data.', lessonCount: 1 },
  { level: 'Medium', title: 'Stacks, Queues, and Linked Lists', summary: 'Choose a linear structure by operation and workload.', lessonCount: 3 },
  { level: 'High', title: 'Prefix Sums and Amortized Arrays', summary: 'Answer repeated range queries and analyze occasional resize costs.', lessonCount: 3 },
  { level: 'Extra High', title: 'Monotonic Queues and Streaming Analytics', summary: 'Maintain a deque invariant and build a rolling-alert pipeline.', lessonCount: 3 },
]);
const DSA_NONLINEAR_TRACK = withProgression(splitDsaTrack(
  'dsa-nonlinear',
  'DSA — Non-Linear Structures & Algorithms',
  'Trees, graphs, heaps, balanced search, connectivity, and range-query structures',
  ['dsa-m3'],
  DSA_NONLINEAR_ADDITIONS.map((module) => ({
    ...module,
    courseSlug: 'dsa-nonlinear',
    lessons: module.lessons.map((lesson) => ({ ...lesson, courseSlug: 'dsa-nonlinear' })),
  })),
), [
  { level: 'Basic', title: 'Tree and Graph Traversal', summary: 'Represent nodes and edges and trace breadth-first and depth-first visits.', lessonCount: 1 },
  { level: 'Basic', title: 'Weighted Graph Shortest Paths', summary: 'Read edge weights and trace tentative distances to find a low-cost route.', lessonCount: 1 },
  { level: 'Basic', title: 'Heaps and Priority Queues', summary: 'Use priority order to select the next candidate efficiently.', lessonCount: 1 },
  { level: 'Basic', title: 'Complexity Checkpoint', summary: 'Review time and space reasoning before moving into ordered trees.', lessonCount: 1 },
  { level: 'Basic', title: 'BST Ordering and Tree Height', summary: 'Use the search-tree ordering rule and see why height affects operation cost.', lessonCount: 1 },
  { level: 'Medium', title: 'Balanced Search Trees', summary: 'Measure tree height and restore balance with AVL rotations.', lessonCount: 2 },
  { level: 'High', title: 'Connectivity and Range Queries', summary: 'Combine disjoint sets and segment trees around explicit invariants.', lessonCount: 2 },
  { level: 'Extra High', title: 'Offline Connectivity Capstone', summary: 'Answer time-window connectivity queries by integrating the structures.', lessonCount: 1 },
]);
const SQL_TRACK = withProgression(withAdditions(SQL_POSTGRES_COURSE, SQL_ADDITIONS), [
  { level: 'Basic', title: 'Tables and Relationships', summary: 'Read relational tables and identify primary and foreign keys.', lessonCount: 1 },
  { level: 'Basic', title: 'SELECT and Filtering', summary: 'Retrieve only the rows and columns a task requires.', lessonCount: 1 },
  { level: 'Basic', title: 'Relational Joins', summary: 'Combine related rows and distinguish join behavior.', lessonCount: 1 },
  { level: 'Basic', title: 'Transactions', summary: 'Group changes and reason about commit and rollback.', lessonCount: 1 },
  { level: 'Basic', title: 'Database Consistency and MVCC', summary: 'Connect isolation and concurrent reads to correct query results.', lessonCount: 1 },
  { level: 'Medium', title: 'Indexes and Grouped Analysis', summary: 'Read query plans and aggregate records with grouping and filters.', lessonCount: 3 },
  { level: 'High', title: 'Windowed Analytics', summary: 'Rank rows and compute running totals without collapsing detail.', lessonCount: 3 },
  { level: 'Extra High', title: 'Reliable Reporting Pipeline', summary: 'Build idempotent ingestion, safe recursion, and reproducible reports.', lessonCount: 3 },
]);

export const COURSES: CourseInfo[] = [
  PYTHON_TRACK,
  DSA_LINEAR_TRACK,
  DSA_NONLINEAR_TRACK,
  C_TRACK,
  SQL_TRACK,
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUIZ_QUESTIONS.map((question) =>
    question.courseSlug === 'dsa' && question.moduleId === 'dsa-m3'
      ? { ...question, courseSlug: 'dsa-nonlinear' }
      : question,
  ),
  ...PYTHON_ADDITION_QUIZZES,
  ...C_ADDITION_QUIZZES,
  ...DSA_LINEAR_ADDITION_QUIZZES,
  ...DSA_NONLINEAR_ADDITION_QUIZZES,
  ...SQL_ADDITION_QUIZZES,
  ...COURSES.flatMap((course) => course.modules.flatMap((module) =>
    module.lessons.flatMap((lesson) => lesson.quickCheck ? [{
      id: `checkpoint-${lesson.id}`,
      courseSlug: course.slug,
      moduleId: module.id,
      topic: lesson.title,
      prompt: lesson.quickCheck.prompt,
      codeSnippet: lesson.codeExample ?? '',
      options: lesson.quickCheck.options,
      correctIndex: lesson.quickCheck.correctIndex,
      explanation: lesson.quickCheck.explanation,
    }] : []),
  )),
];

export { VISUALIZER_LINKS } from './visualizerLinks';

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
    stipend: 'Not specified (sample listing)',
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
    stipend: 'Not specified (sample listing)',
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
    stipend: 'Not specified (sample listing)',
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
    stipend: 'Not specified (sample listing)',
    duration: '12 Weeks',
    track: 'Visualization Tooling',
    skills: ['TypeScript', 'React', 'SVG/Canvas', 'State Machines'],
    deadline: 'Feb 10, 2027',
  },
];

