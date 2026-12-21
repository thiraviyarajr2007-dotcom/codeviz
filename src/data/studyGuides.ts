import { C_POINTERS_STUDY_GUIDE } from './studyGuides/cPointers';
import { DSA_STUDY_GUIDE } from './studyGuides/dsa';
import { DSA_NONLINEAR_STUDY_GUIDE } from './studyGuides/dsaNonlinear';
import { PYTHON_STUDY_GUIDE } from './studyGuides/python';
import { SQL_POSTGRESQL_STUDY_GUIDE } from './studyGuides/sqlPostgresql';
import type { StudyGuide, StudyGuideSection, StudyGuideTrackSlug } from './studyGuides/types';

export type { StudyGuide, StudyGuideSection, StudyGuideTrackSlug };

export const STUDY_GUIDES: StudyGuide[] = [
  PYTHON_STUDY_GUIDE,
  DSA_STUDY_GUIDE,
  DSA_NONLINEAR_STUDY_GUIDE,
  C_POINTERS_STUDY_GUIDE,
  SQL_POSTGRESQL_STUDY_GUIDE,
];

export const STUDY_GUIDES_BY_SLUG: Record<StudyGuideTrackSlug, StudyGuide> = {
  python: PYTHON_STUDY_GUIDE,
  dsa: DSA_STUDY_GUIDE,
  'dsa-nonlinear': DSA_NONLINEAR_STUDY_GUIDE,
  'c-pointers': C_POINTERS_STUDY_GUIDE,
  'sql-postgresql': SQL_POSTGRESQL_STUDY_GUIDE,
};

export function getStudyGuide(slug: string): StudyGuide | undefined {
  return STUDY_GUIDES.find((guide) => guide.trackSlug === slug);
}

export {
  PYTHON_STUDY_GUIDE,
  DSA_STUDY_GUIDE,
  DSA_NONLINEAR_STUDY_GUIDE,
  C_POINTERS_STUDY_GUIDE,
  SQL_POSTGRESQL_STUDY_GUIDE,
};
