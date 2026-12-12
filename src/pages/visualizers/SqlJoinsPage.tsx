import React, { useMemo, useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type JoinType = 'INNER' | 'LEFT' | 'RIGHT' | 'FULL OUTER' | 'CROSS';

const STUDENTS = [
  { id: 1, name: 'Aarav' },
  { id: 2, name: 'Diya' },
  { id: 3, name: 'Kabir' },
];

const ENROLLMENTS = [
  { course: 'Python', student_id: 1 },
  { course: 'DSA', student_id: 1 },
  { course: 'SQL', student_id: 2 },
  { course: 'C Memory', student_id: 4 },
];

export const SqlJoinsPage: React.FC = () => {
  const [joinType, setJoinType] = useState<JoinType>('INNER');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const steps = useMemo(() => {
    const out: {
      activeStudentId: number | null;
      activeEnrollmentIdx: number | null;
      rows: { student: string; course: string }[];
      line: number;
      note: string;
    }[] = [
      {
        activeStudentId: null,
        activeEnrollmentIdx: null,
        rows: [],
        line: 1,
        note: `Prepare ${joinType} JOIN between students (3 rows) and enrollments (4 rows).`,
      },
    ];

    const collected: { student: string; course: string }[] = [];

    if (joinType === 'INNER' || joinType === 'LEFT' || joinType === 'FULL OUTER' || joinType === 'CROSS') {
      STUDENTS.forEach((st) => {
        const matches = ENROLLMENTS.map((e, idx) => ({ e, idx })).filter((x) => joinType === 'CROSS' || x.e.student_id === st.id);
        if (matches.length > 0) {
          matches.forEach(({ e, idx }) => {
            collected.push({ student: st.name, course: e.course });
            out.push({
              activeStudentId: st.id,
              activeEnrollmentIdx: idx,
              rows: [...collected],
              line: 3,
              note: joinType === 'CROSS' ? `CROSS JOIN pairs ${st.name} with ${e.course}, regardless of keys.` : `Match! students.id=${st.id} (${st.name}) equals enrollments.student_id=${e.student_id} (${e.course}).`,
            });
          });
        } else if (joinType === 'LEFT' || joinType === 'FULL OUTER') {
          collected.push({ student: st.name, course: 'NULL' });
          out.push({
            activeStudentId: st.id,
            activeEnrollmentIdx: null,
            rows: [...collected],
            line: 3,
            note: `No enrollment match for ${st.name} (id=${st.id}). LEFT JOIN keeps row with course = NULL.`,
          });
        } else {
          out.push({
            activeStudentId: st.id,
            activeEnrollmentIdx: null,
            rows: [...collected],
            line: 3,
            note: `No match for ${st.name} (id=${st.id}). INNER JOIN excludes unmatched rows.`,
          });
        }
      });
    } else {
      ENROLLMENTS.forEach((e, idx) => {
        const st = STUDENTS.find((s) => s.id === e.student_id);
        if (st) {
          collected.push({ student: st.name, course: e.course });
          out.push({
            activeStudentId: st.id,
            activeEnrollmentIdx: idx,
            rows: [...collected],
            line: 3,
            note: `Match! enrollments.student_id=${e.student_id} (${e.course}) matches ${st.name}.`,
          });
        } else {
          collected.push({ student: 'NULL', course: e.course });
          out.push({
            activeStudentId: null,
            activeEnrollmentIdx: idx,
            rows: [...collected],
            line: 3,
            note: `No student with id=${e.student_id}. RIGHT JOIN keeps ${e.course} with name = NULL.`,
          });
        }
      });
    }

    if (joinType === 'FULL OUTER') ENROLLMENTS.forEach((enrollment, index) => {
      if (!STUDENTS.some(student => student.id === enrollment.student_id)) {
        collected.push({ student: 'NULL', course: enrollment.course });
        out.push({ activeStudentId: null, activeEnrollmentIdx: index, rows: [...collected], line: 3, note: 'FULL OUTER JOIN also preserves unmatched right rows with NULL student columns.' });
      }
    });
    return out;
  }, [joinType]);

  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const codeLines = [
    'SELECT s.name, e.course',
    'FROM students s',
    `${joinType} JOIN enrollments e`,
    ...(joinType === 'CROSS' ? [] : ['  ON s.id = e.student_id;']),
  ];

  return (
    <VisualizerShell
      title="SQL Joins & Relational Tables"
      trackLabel="SQL"
      filename="joins_query.sql"
      stepIndex={safeIdx}
      totalSteps={steps.length}
      playing={playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
      extraControls={
        <div className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-lg">
          {(['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'] as const).map((jt) => (
            <button
              key={jt}
              type="button"
              onClick={() => {
                setPlaying(false);
                setJoinType(jt);
                setStepIndex(0);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                joinType === jt ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              {jt} JOIN
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-3 py-2 bg-surface-container-low text-xs font-semibold text-on-surface">
              students (s)
            </div>
            <table className="w-full text-xs font-mono">
              <thead className="border-b border-outline-variant text-on-surface-variant">
                <tr>
                  <th className="px-3 py-1.5 text-left">id</th>
                  <th className="px-3 py-1.5 text-left">name</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/50">
                {STUDENTS.map((s) => (
                  <tr key={s.id} className={step.activeStudentId === s.id ? 'bg-primary-fixed text-primary-ink font-bold' : ''}>
                    <td className="px-3 py-2">{s.id}</td>
                    <td className="px-3 py-2">{s.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-3 py-2 bg-surface-container-low text-xs font-semibold text-on-surface">
              enrollments (e)
            </div>
            <table className="w-full text-xs font-mono">
              <thead className="border-b border-outline-variant text-on-surface-variant">
                <tr>
                  <th className="px-3 py-1.5 text-left">student_id</th>
                  <th className="px-3 py-1.5 text-left">course</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/50">
                {ENROLLMENTS.map((e, i) => (
                  <tr key={i} className={step.activeEnrollmentIdx === i ? 'bg-secondary-fixed text-secondary-ink font-bold' : ''}>
                    <td className="px-3 py-2">{e.student_id}</td>
                    <td className="px-3 py-2">{e.course}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-3 py-2 bg-primary-fixed/40 text-xs font-semibold text-primary-ink">
            Result Set ({step.rows.length} rows)
          </div>
          <table className="w-full text-xs font-mono">
            <thead className="border-b border-outline-variant text-on-surface-variant">
              <tr>
                <th className="px-3 py-1.5 text-left">s.name</th>
                <th className="px-3 py-1.5 text-left">e.course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {step.rows.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-3 py-4 text-center text-outline">
                    Step forward to evaluate join predicates...
                  </td>
                </tr>
              ) : (
                step.rows.map((r, i) => (
                  <tr key={i}>
                    <td className={`px-3 py-2 ${r.student === 'NULL' ? 'text-outline italic' : 'text-on-surface'}`}>
                      {r.student}
                    </td>
                    <td className={`px-3 py-2 ${r.course === 'NULL' ? 'text-outline italic' : 'text-on-surface'}`}>
                      {r.course}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </VisualizerShell>
  );
};
