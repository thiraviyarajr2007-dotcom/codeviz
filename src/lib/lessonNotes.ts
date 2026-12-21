import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { LEARNING_TRACKS } from '../data/learningTracks';
import printCss from '../styles/print.css?raw';

interface Term {
  term: string;
  plainDefinition: string;
  tracks: string[];
  relatedLessonIds?: string[];
}

// A glob with no matches is valid even when the glossary is not shipped.
const glossary = import.meta.glob<{ GLOSSARY?: Term[] }>('../data/glossary*.ts', { eager: true });
const entries = glossary['../data/glossary.ts']?.GLOSSARY ?? [];

export function buildLessonNotes(courseSlug: string, lessonId: string) {
  const course = COURSES.find(c => c.slug === courseSlug);
  const module = course?.modules.find(m => m.lessons.some(l => l.id === lessonId));
  const lesson = module?.lessons.find(l => l.id === lessonId);
  if (!course || !module || !lesson) throw new RangeError('Lesson not found in this course');

  const section = course.sections?.find(s => s.id === lesson.sectionId);
  const sections = [
    { title: 'Learning goal', text: lesson.objective },
    { title: 'Key idea', text: lesson.conceptOneSentence },
    { title: 'Why it matters', text: lesson.whyItMatters },
    { title: 'Explanation', text: lesson.explanation },
    { title: 'Simulation', text: lesson.simulationNote },
  ].filter((s, i, all) => s.text?.trim() && all.findIndex(other => other.text === s.text) === i);
  const text = [lesson.title, ...sections.map(s => s.text), ...(lesson.walkthroughSteps ?? [])]
    .join(' ').toLowerCase().split(/[^a-z0-9]+/).join(' ');
  const terms = entries.filter(entry => entry.tracks.includes(courseSlug) &&
    (entry.relatedLessonIds?.includes(lessonId) ||
      (' ' + text + ' ').includes(' ' + entry.term.toLowerCase() + ' ')));
  const practice = (course.codingProblems ?? []).filter(p => lesson.problemIds?.includes(p.id));
  const questions = QUIZ_QUESTIONS.filter(q => q.courseSlug === courseSlug && q.moduleId === module.id);
  const checkpoint = questions.find(q => q.id === 'checkpoint-' + lesson.id);
  const related = questions.filter(q => !q.id.startsWith('checkpoint-') && q.prompt !== checkpoint?.prompt);
  return {
    courseSlug, lessonId, title: lesson.title, module: module.title,
    track: LEARNING_TRACKS.find(t => t.courseSlug === courseSlug)?.title ?? course.title,
    level: section?.level ?? course.level, section: section?.title, sections,
    code: lesson.codeExample, language: lesson.codeLanguage,
    steps: lesson.walkthroughSteps ?? [], mistake: lesson.commonMistake,
    terms, concepts: [...new Set(practice.flatMap(p => p.concepts))],
    questions: [...(checkpoint ? [checkpoint] : []), ...related.slice(0, 2)],
  };
}

export type LessonNotes = ReturnType<typeof buildLessonNotes>;

function escapeHtml(text = '') {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderLessonNotes(notes: LessonNotes): string {
  const e = escapeHtml;
  const code = (value: string) => `<pre class="cv6-code"><code>${e(value)}</code></pre>`;
  const section = (title: string, body: string) =>
    body ? `<section><h2>${e(title)}</h2>${body}</section>` : '';
  const paragraphs = (value = '') => value.split(/\n\s*\n/).map(p => `<p>${e(p)}</p>`).join('');
  const mistake = notes.mistake;
  const definitions = notes.terms.map(t =>
    `<dt>${e(t.term)}</dt><dd>${e(t.plainDefinition)}</dd>`).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(notes.title)} | CodeViz</title>
<style>
body{max-width:46rem;margin:2rem auto;padding:0 1rem;color:#172337;font:16px/1.55 system-ui,sans-serif;overflow-wrap:anywhere}
header{border-bottom:2px solid #23548c}small,h2{color:#23548c}h1,h2,h3,dt{line-height:1.25;break-after:avoid}
h2{font-size:1.18em;margin:1.5em 0 .4em}p{white-space:pre-line;margin:.5em 0}
pre{white-space:pre-wrap;padding:1em;background:#f1f5fa;font-size:.92em}dt{font-weight:bold}dd{margin:.3em 0 1em}li{margin-bottom:.4em;break-inside:avoid}
@media print{body{margin:0;padding:0;max-width:none}p{orphans:3;widows:3}}
${printCss}</style></head>
<body><main class="cv6-container"><article class="lesson-notes">
<header><small>CodeViz &middot; ${e(notes.track)} &middot; ${e(notes.level)}</small>
<h1>${e(notes.title)}</h1><p>${e(notes.section)}<br>${e(notes.module)}</p></header>
${notes.sections.map(s => section(s.title, paragraphs(s.text))).join('')}
${notes.code ? section('Example' + (notes.language ? ' (' + notes.language + ')' : ''), code(notes.code)) : ''}
${notes.steps.length ? section('Walkthrough', '<ol>' + notes.steps.map(s => '<li>' + e(s) + '</li>').join('') + '</ol>') : ''}
${mistake ? section('Common mistake', '<h3>Incorrect</h3>' + code(mistake.wrongCode) + paragraphs(mistake.explanation) + '<h3>Corrected</h3>' + code(mistake.fixedCode)) : ''}
${section('Key terms', (definitions ? '<dl>' + definitions + '</dl>' : '') +
  (notes.concepts.length ? '<p>Practice concepts &middot; ' + e(notes.concepts.join(', ')) + '</p>' : ''))}
${section('Lesson and module review', notes.questions.map((q, i) =>
  `<h3>${i + 1}. ${e(q.prompt)}</h3>${q.codeSnippet && q.codeSnippet !== notes.code ? code(q.codeSnippet) : ''}
  <ol type="A">${q.options.map(o => '<li>' + e(o) + '</li>').join('')}</ol>`).join(''))}
${section('Answer key', notes.questions.map((q, i) =>
  `<p><strong>${i + 1}. ${String.fromCharCode(65 + q.correctIndex)}</strong> ${e(q.explanation)}</p>`).join(''))}
</article></main></body></html>`;
}

export function downloadLessonNotes(courseSlug: string, lessonId: string) {
  const html = renderLessonNotes(buildLessonNotes(courseSlug, lessonId));
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = courseSlug + '-' + lessonId + '-notes.html';
    link.click();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
