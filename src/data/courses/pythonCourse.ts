import { CourseInfo } from '../curriculumTypes';
import { PYTHON_SECTIONS_1_TO_4, PYTHON_MODULES_1_TO_4 } from './python/sections1to4';
import { PYTHON_SECTIONS_5_TO_8, PYTHON_MODULES_5_TO_8 } from './python/sections5to8';
import { PYTHON_PROBLEMS } from './python/pythonProblems';

export const PYTHON_COURSE: CourseInfo = {
  slug: 'python',
  title: 'Python Programming',
  subtitle: '11-Section Visual Path: Fundamentals to OOP, Generators & Capstone',
  category: 'Python',
  level: 'Beginner',
  prerequisites: ['No prior programming required', 'Basic comfort reading arithmetic expressions'],
  learningOutcomes: [
    'Trace Python execution, variable bindings, operators, conditionals, and loops visually',
    'Manipulate lists, tuples, sets, dictionaries, and comprehensions accurately',
    'Write modular functions, handle exceptions, and understand classes, objects, and inheritance',
    'Apply recursion, sorting, generators, decorators, and project structuring',
  ],
  visualizerRoute: '/visualize/python-tracing',
  accentColor: 'primary',
  icon: 'terminal',
  description:
    'A complete 11-section, 28-module visual Python curriculum with hands-on coding problems. Step through execution traces, memory bindings, loops, and object state.',
  sections: [
    ...PYTHON_SECTIONS_1_TO_4,
    ...PYTHON_SECTIONS_5_TO_8,
  ],
  modules: [
    ...PYTHON_MODULES_1_TO_4,
    ...PYTHON_MODULES_5_TO_8,
  ],
  codingProblems: PYTHON_PROBLEMS,
};
