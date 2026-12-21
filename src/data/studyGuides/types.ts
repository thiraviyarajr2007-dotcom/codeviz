export type StudyGuideTrackSlug =
  | 'python'
  | 'dsa'
  | 'dsa-nonlinear'
  | 'c-pointers'
  | 'sql-postgresql';

export interface StudyGuideSection {
  heading: string;
  bullets?: string[];
  steps?: string[];
  codeSnippet?: string;
  codeLanguage?: 'python' | 'c' | 'sql' | 'text';
  relatedLessonIds?: string[];
}

export interface StudyGuide {
  trackSlug: StudyGuideTrackSlug;
  title: string;
  summary: string;
  sections: StudyGuideSection[];
}
