import { describe, expect, it } from 'vitest';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';
import { buildLessonNotes, renderLessonNotes } from '../lib/lessonNotes';

describe('printable lesson notes', () => {
  it('covers every lesson and retains its own level and checkpoint', () => {
    for (const course of COURSES) {
      for (const lesson of getOrderedCourseLessons(course)) {
        const notes = buildLessonNotes(course.slug, lesson.id);
        expect(notes.title).toBe(lesson.title);
        expect(notes.level).toBe(course.sections?.find(s => s.id === lesson.sectionId)?.level ?? course.level);
        expect(notes.code).toBe(lesson.codeExample);
        if (lesson.quickCheck) expect(notes.questions[0]?.prompt).toBe(lesson.quickCheck.prompt);
        expect(notes.questions.every(q => q.moduleId === lesson.moduleId && q.courseSlug === course.slug)).toBe(true);
        expect(renderLessonNotes(notes)).toContain('@media print');
      }
    }
  });

  it('does not substitute a different course or lesson', () => {
    expect(() => buildLessonNotes('dsa', 'py-1')).toThrow(RangeError);
    expect(() => buildLessonNotes('python', 'unknown')).toThrow(RangeError);
  });

  it('renders standalone HTML with literal code and no glossary dependency', () => {
    const notes = buildLessonNotes('python', 'py-1');
    const code = '</code><script>alert(1)</script> && a < b';
    const html = renderLessonNotes({ ...notes, terms: [], title: '<img src=x>', code });
    const doc = new DOMParser().parseFromString(html, 'text/html');
    expect(doc.querySelector('script,img,link')).toBeNull();
    expect(doc.querySelector('h1')?.textContent).toBe('<img src=x>');
    expect(doc.querySelector('code')?.textContent).toBe(code);
    expect(doc.querySelector('dt')).toBeNull();
  });
});
