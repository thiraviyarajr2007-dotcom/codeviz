export type LessonAvailability = 'available' | 'simulation' | 'planned';

export type LessonType = 'Reading' | 'Simulation' | 'Guided Practice' | 'Practice Quiz';

export type CurriculumLevel = 'Basic' | 'Medium' | 'High' | 'Extra High';

export type VisualMode = 'static' | 'simulation';

export interface VisualTraceStep {
  label: string;
  activeLine?: number;
  state: Record<string, string>;
  output?: string;
  note: string;
}

export interface LessonVisualSpec {
  mode: VisualMode;
  title: string;
  caption: string;
  /** Used for static diagrams/tables */
  rows?: { left: string; middle?: string; right: string }[];
  headers?: string[];
  /** Used for curated interactive simulations */
  steps?: VisualTraceStep[];
}

export interface LessonCommonMistake {
  wrongCode: string;
  fixedCode: string;
  explanation: string;
}

export interface LessonQuickCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  courseSlug: string;
  moduleId: string;
  sectionId?: string;
  title: string;
  durationMinutes: number;
  duration: string;
  type: LessonType;
  availability: LessonAvailability;
  objective: string;
  explanation: string;
  conceptOneSentence?: string;
  whyItMatters?: string;
  walkthroughSteps?: string[];
  visualSpec?: LessonVisualSpec;
  commonMistake?: LessonCommonMistake;
  quickCheck?: LessonQuickCheck;
  problemIds?: string[];
  codeExample?: string;
  codeLanguage?: 'python' | 'c' | 'sql' | 'text';
  simulationNote?: string;
  /** Route for opening this lesson (empty/undefined when planned). */
  route?: string;
  /** Optional relevant visualizer route when an actual visualizer matches this lesson. */
  visualizerRoute?: string;
}

export interface CodingProblemSample {
  input: string;
  output: string;
  explanation: string;
}

export interface CodingProblem {
  id: string;
  courseSlug: string;
  sectionId: string;
  moduleId: string;
  title: string;
  difficulty: 'Beginner' | 'Easy' | 'Medium';
  concepts: string[];
  statement: string;
  inputDescription: string;
  outputDescription: string;
  constraints: string[];
  samples: CodingProblemSample[];
  starterCode: string;
  hints: string[];
  expectedSteps: string[];
  visualWalkthrough: string[];
  referenceSolution: string;
  edgeCases: string[];
  completionCriteria: string;
}

export interface CourseModule {
  id: string;
  courseSlug: string;
  sectionId?: string;
  title: string;
  objective: string;
  lessons: LessonItem[];
  problemIds?: string[];
}

export interface CourseSection {
  id: string;
  courseSlug: string;
  number: number;
  level?: CurriculumLevel;
  title: string;
  summary: string;
  moduleIds: string[];
  /** Exact lessons shown in this section; allows a topic module to progress across stages. */
  lessonIds?: string[];
}

export interface CourseInfo {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Python' | 'DSA' | 'C / Systems' | 'SQL & Databases';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  learningOutcomes: string[];
  visualizerRoute: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  icon: string;
  description: string;
  sections?: CourseSection[];
  modules: CourseModule[];
  codingProblems?: CodingProblem[];
}

export interface QuizQuestion {
  id: string;
  courseSlug: string;
  moduleId: string;
  topic: string;
  prompt: string;
  codeSnippet: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseStats {
  sectionCount: number;
  moduleCount: number;
  totalLessons: number;
  completableLessons: number;
  plannedLessons: number;
  simulationLessons: number;
  completedCount: number;
  progressPct: number;
  totalMinutes: number;
  formattedDuration: string;
  problemCount: number;
}

export function formatMinutes(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

export function getOrderedCourseLessons(course: CourseInfo): LessonItem[] {
  return course.modules.flatMap((m) => m.lessons);
}

export function getCourseStats(course: CourseInfo, completedLessons: string[] = []): CourseStats {
  const all = getOrderedCourseLessons(course);
  const completable = all.filter((l) => l.availability !== 'planned');
  const planned = all.filter((l) => l.availability === 'planned');
  const simulations = all.filter((l) => l.availability === 'simulation');
  const completedCount = completable.filter((l) => completedLessons.includes(l.id)).length;
  const totalMinutes = all.reduce((sum, l) => sum + l.durationMinutes, 0);

  return {
    sectionCount: course.sections?.length ?? 0,
    moduleCount: course.modules.length,
    totalLessons: all.length,
    completableLessons: completable.length,
    plannedLessons: planned.length,
    simulationLessons: simulations.length,
    completedCount,
    progressPct: completable.length > 0 ? Math.round((completedCount / completable.length) * 100) : 0,
    totalMinutes,
    formattedDuration: formatMinutes(totalMinutes),
    problemCount: course.codingProblems?.length ?? 0,
  };
}

export function getContinueLesson(course: CourseInfo, completedLessons: string[]): LessonItem | undefined {
  const completable = getOrderedCourseLessons(course).filter((l) => l.availability !== 'planned');
  return completable.find((l) => !completedLessons.includes(l.id)) ?? completable[0];
}
