import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CodeEditor } from '../../components/CodeEditor';
import { SqlCodeRunnerPanel } from '../../components/SqlCodeRunnerPanel';
import { VisualizerShell } from '../../components/VisualizerShell';

type JoinType = 'INNER' | 'LEFT' | 'RIGHT' | 'FULL OUTER' | 'CROSS';
const JOIN_TYPES: readonly JoinType[] = ['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'];

const STARTER_PLAYGROUND_SQL = `SELECT s.name, s.track, e.course_slug, e.completed
FROM students s
INNER JOIN enrollments e
  ON s.id = e.student_id
ORDER BY s.name, e.course_slug;`;

const PLAYGROUND_PRESETS: { label: string; sql: string }[] = [
  { label: 'Inner Join', sql: STARTER_PLAYGROUND_SQL },
  {
    label: 'Left Join (Unmatched)',
    sql: `SELECT s.name, e.course_slug\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\nWHERE e.id IS NULL;`,
  },
  {
    label: 'Group By Enrollments',
    sql: `SELECT s.name, COUNT(e.id) AS total_courses\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\nGROUP BY s.id, s.name\nORDER BY total_courses DESC;`,
  },
];

function parseJoinParam(raw: string | null): JoinType {
  if (raw && (JOIN_TYPES as readonly string[]).includes(raw)) return raw as JoinType;
  return 'INNER';
}

interface StudentRow {
  id: number;
  name: string;
  enabled: boolean;
}

interface EnrollmentRow {
  course: string;
  student_id: number;
  enabled: boolean;
}

const DEFAULT_STUDENTS: StudentRow[] = [
  { id: 1, name: 'Aarav', enabled: true },
  { id: 2, name: 'Diya', enabled: true },
  { id: 3, name: 'Kabir', enabled: true },
];

const DEFAULT_ENROLLMENTS: EnrollmentRow[] = [
  { course: 'Python', student_id: 1, enabled: true },
  { course: 'DSA', student_id: 1, enabled: true },
  { course: 'SQL', student_id: 2, enabled: true },
  { course: 'C Memory', student_id: 4, enabled: true },
];

const MAX_SANDBOX_ROWS = 6;

export const SqlJoinsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewTab, setViewTab] = useState<'visual' | 'playground'>(() =>
    searchParams.get('tab') === 'playground' ? 'playground' : 'visual'
  );
  const [playgroundSql, setPlaygroundSql] = useState(STARTER_PLAYGROUND_SQL);
  const [joinType, setJoinType] = useState<JoinType>(() => parseJoinParam(searchParams.get('join')));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [showEditor, setShowEditor] = useState(false);
  const [studentRows, setStudentRows] = useState<StudentRow[]>(DEFAULT_STUDENTS);
  const [enrollmentRows, setEnrollmentRows] = useState<EnrollmentRow[]>(DEFAULT_ENROLLMENTS);
  const [newStudentId, setNewStudentId] = useState('4');
  const [newStudentName, setNewStudentName] = useState('Meera');
  const [newEnrollStudentId, setNewEnrollStudentId] = useState('3');
  const [newEnrollCourse, setNewEnrollCourse] = useState('Graph');
  const [datasetError, setDatasetError] = useState('');

  const activeStudents = useMemo(() => studentRows.filter((s) => s.enabled), [studentRows]);
  const activeEnrollments = useMemo(() => enrollmentRows.filter((e) => e.enabled), [enrollmentRows]);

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
        note: `Prepare ${joinType} JOIN between students (${activeStudents.length} rows) and enrollments (${activeEnrollments.length} rows).`,
      },
    ];

    const collected: { student: string; course: string }[] = [];

    if (joinType === 'INNER' || joinType === 'LEFT' || joinType === 'FULL OUTER' || joinType === 'CROSS') {
      activeStudents.forEach((st) => {
        const matches = activeEnrollments
          .map((e, idx) => ({ e, idx }))
          .filter((x) => joinType === 'CROSS' || x.e.student_id === st.id);
        if (matches.length > 0) {
          matches.forEach(({ e, idx }) => {
            collected.push({ student: st.name, course: e.course });
            out.push({
              activeStudentId: st.id,
              activeEnrollmentIdx: idx,
              rows: [...collected],
              line: 3,
              note:
                joinType === 'CROSS'
                  ? `CROSS JOIN pairs ${st.name} with ${e.course}, regardless of keys.`
                  : `Match! students.id=${st.id} (${st.name}) equals enrollments.student_id=${e.student_id} (${e.course}).`,
            });
          });
        } else if (joinType === 'LEFT' || joinType === 'FULL OUTER') {
          collected.push({ student: st.name, course: 'NULL' });
          out.push({
            activeStudentId: st.id,
            activeEnrollmentIdx: null,
            rows: [...collected],
            line: 3,
            note: `No enrollment match for ${st.name} (id=${st.id}). ${joinType} JOIN keeps this row with course = NULL.`,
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
      activeEnrollments.forEach((e, idx) => {
        const st = activeStudents.find((s) => s.id === e.student_id);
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

    if (joinType === 'FULL OUTER') {
      activeEnrollments.forEach((enrollment, index) => {
        if (!activeStudents.some((student) => student.id === enrollment.student_id)) {
          collected.push({ student: 'NULL', course: enrollment.course });
          out.push({
            activeStudentId: null,
            activeEnrollmentIdx: index,
            rows: [...collected],
            line: 3,
            note: 'FULL OUTER JOIN also preserves unmatched right rows with NULL student columns.',
          });
        }
      });
    }
    return out;
  }, [joinType, activeStudents, activeEnrollments]);

  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const codeLines = [
    'SELECT s.name, e.course',
    'FROM students s',
    `${joinType} JOIN enrollments e${joinType === 'CROSS' ? ';' : ''}`,
    ...(joinType === 'CROSS' ? [] : ['  ON s.id = e.student_id;']),
  ];

  const addStudentRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentRows.length >= MAX_SANDBOX_ROWS) return;
    const id = Number(newStudentId);
    const name = newStudentName.trim();
    if (!Number.isInteger(id) || id < 1 || id > 99 || !name) {
      setDatasetError('Enter a valid student ID (1-99) and non-empty name.');
      return;
    }
    if (studentRows.some((s) => s.id === id)) {
      setDatasetError(`Student ID ${id} already exists. Primary keys must be unique.`);
      return;
    }
    setDatasetError('');
    setPlaying(false);
    setStepIndex(0);
    setStudentRows((prev) => [...prev, { id, name, enabled: true }]);
    setNewStudentId(String(Math.min(99, id + 1)));
    setNewStudentName('');
  };

  const addEnrollmentRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (enrollmentRows.length >= MAX_SANDBOX_ROWS) return;
    const sid = Number(newEnrollStudentId);
    const course = newEnrollCourse.trim();
    if (!Number.isInteger(sid) || sid < 1 || sid > 99 || !course) {
      setDatasetError('Enter a valid student_id (1-99) and course name.');
      return;
    }
    if (enrollmentRows.some((row) => row.student_id === sid && row.course.toLowerCase() === course.toLowerCase())) {
      setDatasetError(`Enrollment (${sid}, ${course}) already exists.`);
      return;
    }
    setDatasetError('');
    setPlaying(false);
    setStepIndex(0);
    setEnrollmentRows((prev) => [...prev, { student_id: sid, course, enabled: true }]);
    setNewEnrollCourse('');
  };

  const resetDataset = () => {
    setPlaying(false);
    setStepIndex(0);
    setDatasetError('');
    setStudentRows(DEFAULT_STUDENTS);
    setEnrollmentRows(DEFAULT_ENROLLMENTS);
    setNewStudentId('4');
    setNewStudentName('Meera');
    setNewEnrollStudentId('3');
    setNewEnrollCourse('Graph');
  };

  const activeCodeLines =
    viewTab === 'playground'
      ? playgroundSql.split(/\r?\n/)
      : codeLines;

  const switchViewTab = (nextTab: 'visual' | 'playground') => {
    setPlaying(false);
    setViewTab(nextTab);
    const next = new URLSearchParams(searchParams);
    if (nextTab === 'visual') next.delete('tab');
    else next.set('tab', 'playground');
    setSearchParams(next, { replace: true });
  };

  return (
    <VisualizerShell
      title="SQL Joins & Relational Tables"
      trackLabel="SQL"
      filename={viewTab === 'playground' ? 'playground.sql' : 'joins_query.sql'}
      stepIndex={viewTab === 'playground' ? 0 : safeIdx}
      totalSteps={viewTab === 'playground' ? 1 : steps.length}
      playing={viewTab === 'playground' ? false : playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={activeCodeLines}
      activeLine={viewTab === 'playground' ? 1 : step.line}
      explanation={
        viewTab === 'playground'
          ? 'Write any standard SQL SELECT / JOIN / WHERE / GROUP BY query and execute it directly against the in-browser SQLite WASM sandbox.'
          : step.note
      }
      modeLabel={viewTab === 'playground' ? 'Live Browser SQL Sandbox' : 'Input-Driven Simulation'}
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg" role="group" aria-label="SQL Joins lab view mode">
            <button
              type="button"
              aria-pressed={viewTab === 'visual'}
              onClick={() => switchViewTab('visual')}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                viewTab === 'visual' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Visual Join Tracer
            </button>
            <button
              type="button"
              aria-pressed={viewTab === 'playground'}
              onClick={() => switchViewTab('playground')}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                viewTab === 'playground' ? 'bg-surface-container-lowest text-secondary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Free-Form SQL Playground
            </button>
          </div>
          {viewTab === 'visual' && (
            <>
              <div className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-lg">
                {(['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'] as const).map((jt) => (
                  <button
                    key={jt}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setJoinType(jt);
                      setStepIndex(0);
                      const next = new URLSearchParams(searchParams);
                      if (jt === 'INNER') next.delete('join');
                      else next.set('join', jt);
                      setSearchParams(next, { replace: true });
                    }}
                    className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                      joinType === jt ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
                    }`}
                  >
                    {jt} JOIN
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-expanded={showEditor}
                onClick={() => setShowEditor((v) => !v)}
                className="inline-flex items-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold hover:bg-surface-container-low"
              >
                Edit Sandbox Rows
              </button>
            </>
          )}
        </div>
      }
    >
      {viewTab === 'playground' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-on-surface">Free-Form SQL Playground (SQLite WASM)</h2>
              <p className="text-xs text-on-surface-variant">
                Experiment with real <code className="font-mono">SELECT</code>, <code className="font-mono">JOIN</code>, <code className="font-mono">WHERE</code>, and <code className="font-mono">GROUP BY</code> queries against seeded curriculum tables.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {PLAYGROUND_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPlaygroundSql(preset.sql)}
                  className="px-2.5 py-1 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-medium text-on-surface hover:bg-surface-container"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <CodeEditor
            id="sql-joins-playground-editor"
            rows={6}
            language="sql"
            ariaLabel="Free-form SQL query editor"
            value={playgroundSql}
            onChange={setPlaygroundSql}
          />

          <SqlCodeRunnerPanel sql={playgroundSql} />
        </div>
      ) : (
      <div className="space-y-5">
        {showEditor && (
          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-on-surface">
                Interactive Sandbox Dataset (max {MAX_SANDBOX_ROWS} rows per table)
              </span>
              <button
                type="button"
                onClick={resetDataset}
                className="px-2.5 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold hover:bg-surface-container"
              >
                Reset Dataset
              </button>
            </div>
            {datasetError && (
              <div role="alert" className="rounded-lg border border-error/30 bg-error-container/80 px-3 py-2 text-xs font-medium text-on-error-container">
                {datasetError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="font-semibold text-on-surface-variant">Toggle / Add students</div>
                <div className="flex flex-wrap gap-1.5">
                  {studentRows.map((s, idx) => (
                    <label key={`${s.id}-${idx}`} className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-outline-variant bg-surface-container-lowest">
                      <input
                        type="checkbox"
                        checked={s.enabled}
                        onChange={() => {
                          setPlaying(false);
                          setStepIndex(0);
                          setStudentRows((prev) => prev.map((row, i) => (i === idx ? { ...row, enabled: !row.enabled } : row)));
                        }}
                      />
                      <span className="font-mono">{s.id}:{s.name}</span>
                    </label>
                  ))}
                </div>
                <form onSubmit={addStudentRow} className="flex flex-wrap items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    aria-label="New student id"
                    value={newStudentId}
                    onChange={(e) => setNewStudentId(e.target.value)}
                    className="w-14 rounded border border-outline-variant bg-surface-container-lowest text-on-surface px-2 py-1 font-mono"
                  />
                  <input
                    type="text"
                    aria-label="New student name"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    className="w-24 rounded border border-outline-variant bg-surface-container-lowest text-on-surface px-2 py-1"
                  />
                  <button
                    type="submit"
                    disabled={studentRows.length >= MAX_SANDBOX_ROWS}
                    className="px-2.5 py-1 rounded bg-primary-container text-on-primary font-semibold disabled:opacity-40"
                  >
                    Add Student
                  </button>
                </form>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-on-surface-variant">Toggle / Add enrollments</div>
                <div className="flex flex-wrap gap-1.5">
                  {enrollmentRows.map((e, idx) => (
                    <label key={`${e.student_id}-${e.course}-${idx}`} className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-outline-variant bg-surface-container-lowest">
                      <input
                        type="checkbox"
                        checked={e.enabled}
                        onChange={() => {
                          setPlaying(false);
                          setStepIndex(0);
                          setEnrollmentRows((prev) => prev.map((row, i) => (i === idx ? { ...row, enabled: !row.enabled } : row)));
                        }}
                      />
                      <span className="font-mono">{e.student_id}:{e.course}</span>
                    </label>
                  ))}
                </div>
                <form onSubmit={addEnrollmentRow} className="flex flex-wrap items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    aria-label="New enrollment student id"
                    value={newEnrollStudentId}
                    onChange={(e) => setNewEnrollStudentId(e.target.value)}
                    className="w-14 rounded border border-outline-variant bg-surface-container-lowest text-on-surface px-2 py-1 font-mono"
                  />
                  <input
                    type="text"
                    aria-label="New enrollment course"
                    value={newEnrollCourse}
                    onChange={(e) => setNewEnrollCourse(e.target.value)}
                    className="w-24 rounded border border-outline-variant bg-surface-container-lowest text-on-surface px-2 py-1"
                  />
                  <button
                    type="submit"
                    disabled={enrollmentRows.length >= MAX_SANDBOX_ROWS}
                    className="px-2.5 py-1 rounded bg-primary-container text-on-primary font-semibold disabled:opacity-40"
                  >
                    Add Enrollment
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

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
                {activeStudents.map((s, idx) => (
                  <tr key={`${s.id}-${idx}`} className={step.activeStudentId === s.id ? 'bg-primary-fixed text-primary-ink font-bold' : ''}>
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
                {activeEnrollments.map((e, i) => (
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
            {step.rows.length === 0 && <p>Use Next Step to see which rows this {joinType} JOIN includes.</p>}
          </div>
          <table className="w-full text-xs font-mono">
            <thead className="border-b border-outline-variant text-on-surface-variant">
              <tr>
                <th className="px-3 py-1.5 text-left">s.name</th>
                <th className="px-3 py-1.5 text-left">e.course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {step.rows.map((r, i) => (
                <tr key={`${i}-${r.student}-${r.course}`} data-cv-motion="" className="cv-sql-row-enter">
                  <td className={`px-3 py-2 cv-step ${r.student === 'NULL' ? 'text-outline italic' : 'text-on-surface'}`}>
                    {r.student}
                  </td>
                  <td className={`px-3 py-2 cv-step ${r.course === 'NULL' ? 'text-outline italic' : 'text-on-surface'}`}>
                    {r.course}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}
    </VisualizerShell>
  );
};
