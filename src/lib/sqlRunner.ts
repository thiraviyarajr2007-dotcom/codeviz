export const SQL_EXECUTION_TIMEOUT_MS = 3000;
const SQLJS_CDN_BASE = 'https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/';
const SQLJS_SCRIPT_URL = `${SQLJS_CDN_BASE}sql-wasm.js`;

export type SqlRunStatus =
  | 'idle'
  | 'loading'
  | 'running'
  | 'success'
  | 'error'
  | 'timeout'
  | 'cancelled';

export interface SqlTableResult {
  columns: string[];
  rows: (string | number | null)[][];
}

export interface SqlRunResult {
  status: Exclude<SqlRunStatus, 'idle' | 'loading' | 'running'>;
  tables: SqlTableResult[];
  rowsAffected: number;
  durationMs: number;
  error?: string;
}

export interface SqlRunOptions {
  timeoutMs?: number;
  onStatusChange?: (status: 'loading' | 'running') => void;
}

export interface SqlTableSchema {
  name: string;
  columns: string[];
}

export const SQL_SANDBOX_SCHEMA: SqlTableSchema[] = [
  { name: 'students', columns: ['id INTEGER PK', 'name TEXT', 'track TEXT', 'score INTEGER'] },
  { name: 'enrollments', columns: ['id INTEGER PK', 'student_id INTEGER', 'course_slug TEXT', 'completed INTEGER'] },
  { name: 'accounts', columns: ['id INTEGER PK', 'owner TEXT', 'balance INTEGER'] },
  { name: 'employees', columns: ['id INTEGER PK', 'name TEXT', 'department TEXT', 'salary INTEGER', 'manager_id INTEGER'] },
  { name: 'orders', columns: ['id INTEGER PK', 'customer_name TEXT', 'category TEXT', 'amount INTEGER', 'order_date TEXT'] },
  { name: 'events', columns: ['id INTEGER PK', 'user_id INTEGER', 'event_type TEXT', 'created_at TEXT'] },
  { name: 'categories', columns: ['id INTEGER PK', 'name TEXT', 'parent_id INTEGER'] },
];

const SEED_SQL = `
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, track TEXT NOT NULL, score INTEGER NOT NULL);
INSERT INTO students VALUES
  (1, 'Asha', 'python', 92),
  (2, 'Vikram', 'dsa', 85),
  (3, 'Meera', 'sql', 96),
  (4, 'Kabir', 'c-pointers', 78),
  (5, 'Neha', 'python', 88);

CREATE TABLE enrollments (id INTEGER PRIMARY KEY, student_id INTEGER, course_slug TEXT NOT NULL, completed INTEGER NOT NULL);
INSERT INTO enrollments VALUES
  (1, 1, 'python', 1),
  (2, 1, 'dsa', 0),
  (3, 2, 'dsa', 1),
  (4, 3, 'sql-postgresql', 1),
  (5, 4, 'c-pointers', 0),
  (6, NULL, 'python', 0);

CREATE TABLE accounts (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, balance INTEGER NOT NULL);
INSERT INTO accounts VALUES
  (1, 'Alice', 500),
  (2, 'Bob', 300),
  (3, 'Charlie', 150);

CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT NOT NULL, department TEXT NOT NULL, salary INTEGER NOT NULL, manager_id INTEGER);
INSERT INTO employees VALUES
  (1, 'Priya', 'Engineering', 120000, NULL),
  (2, 'Rohan', 'Engineering', 95000, 1),
  (3, 'Ananya', 'Engineering', 88000, 1),
  (4, 'Dev', 'Data', 105000, NULL),
  (5, 'Tara', 'Data', 82000, 4);

CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_name TEXT NOT NULL, category TEXT NOT NULL, amount INTEGER NOT NULL, order_date TEXT NOT NULL);
INSERT INTO orders VALUES
  (1, 'Asha', 'Books', 45, '2026-01-10'),
  (2, 'Vikram', 'Hardware', 120, '2026-01-12'),
  (3, 'Asha', 'Courses', 80, '2026-01-15'),
  (4, 'Meera', 'Books', 60, '2026-01-18');

CREATE TABLE events (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, event_type TEXT NOT NULL, created_at TEXT NOT NULL);
INSERT INTO events VALUES
  (1, 1, 'login', '2026-02-01T09:00:00Z'),
  (2, 1, 'run_code', '2026-02-01T09:05:00Z'),
  (3, 2, 'login', '2026-02-01T10:00:00Z'),
  (4, 3, 'quiz_pass', '2026-02-01T11:30:00Z');

CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL, parent_id INTEGER);
INSERT INTO categories VALUES
  (1, 'Programming', NULL),
  (2, 'Algorithms', 1),
  (3, 'Databases', 1),
  (4, 'PostgreSQL', 3);
`;

const WORKER_SOURCE = `
let SQL = null;
let db = null;
let loadingPromise = null;

async function ensureSqlJs(scriptUrl, cdnBase) {
  if (SQL) return SQL;
  if (!loadingPromise) {
    loadingPromise = (async () => {
      importScripts(scriptUrl);
      SQL = await initSqlJs({
        locateFile: (file) => cdnBase + file,
      });
      return SQL;
    })();
  }
  return loadingPromise;
}

function initSeededDb(sqlMod, seedSql) {
  if (db) {
    try { db.close(); } catch {}
  }
  db = new sqlMod.Database();
  db.run(seedSql);
  return db;
}

self.onmessage = async (event) => {
  const { id, action, sql, scriptUrl, cdnBase, seedSql } = event.data;
  try {
    if (!SQL) {
      self.postMessage({ id, type: 'status', status: 'loading' });
    }
    const sqlMod = await ensureSqlJs(scriptUrl, cdnBase);

    if (action === 'reset' || !db) {
      initSeededDb(sqlMod, seedSql);
      if (action === 'reset') {
        self.postMessage({ id, type: 'result', ok: true, tables: [], rowsAffected: 0, durationMs: 1 });
        return;
      }
    }

    self.postMessage({ id, type: 'status', status: 'running' });
    const startedAt = performance.now();
    const rawResults = db.exec(sql);
    const rowsAffected = typeof db.getRowsModified === 'function' ? db.getRowsModified() : 0;
    const durationMs = Math.max(1, Math.round(performance.now() - startedAt));

    const tables = rawResults.map((res) => ({
      columns: res.columns,
      rows: res.values.map((row) =>
        row.map((cell) => (cell instanceof Uint8Array ? '[BLOB]' : cell)),
      ),
    }));

    self.postMessage({
      id,
      type: 'result',
      ok: true,
      tables,
      rowsAffected,
      durationMs,
    });
  } catch (err) {
    const msg = err && err.message ? String(err.message) : String(err);
    self.postMessage({
      id,
      type: 'result',
      ok: false,
      tables: [],
      rowsAffected: 0,
      durationMs: 0,
      error: msg,
    });
  }
};
`;

let activeWorker: Worker | null = null;
let activeBlobUrl: string | null = null;
let activeResolve: ((res: SqlRunResult) => void) | null = null;
let activeTimeoutId: ReturnType<typeof setTimeout> | null = null;
let activeStartedAt = 0;
let runCounter = 0;

function terminateActiveWorker() {
  if (activeTimeoutId !== null) {
    clearTimeout(activeTimeoutId);
    activeTimeoutId = null;
  }
  if (activeWorker) {
    activeWorker.terminate();
    activeWorker = null;
  }
  if (activeBlobUrl) {
    URL.revokeObjectURL(activeBlobUrl);
    activeBlobUrl = null;
  }
}

function getOrCreateWorker(): Worker {
  if (activeWorker) return activeWorker;
  if (typeof Worker === 'undefined') {
    throw new Error('Web Workers are not supported in this environment.');
  }
  const blob = new Blob([WORKER_SOURCE], { type: 'application/javascript' });
  activeBlobUrl = URL.createObjectURL(blob);
  activeWorker = new Worker(activeBlobUrl);
  return activeWorker;
}

/** Cancel the currently running SQL query and reset the sandbox worker. */
export function cancelSqlRun(): void {
  const resolvePending = activeResolve;
  activeResolve = null;
  const elapsed = activeStartedAt > 0 ? Math.max(1, Math.round(performance.now() - activeStartedAt)) : 0;
  terminateActiveWorker();
  if (resolvePending) {
    resolvePending({
      status: 'cancelled',
      tables: [],
      rowsAffected: 0,
      durationMs: elapsed,
      error: 'Query stopped by user.',
    });
  }
}

function dispatchWorkerAction(
  action: 'exec' | 'reset',
  sql: string,
  options: SqlRunOptions = {},
): Promise<SqlRunResult> {
  const { timeoutMs = SQL_EXECUTION_TIMEOUT_MS, onStatusChange } = options;

  if (activeResolve) {
    cancelSqlRun();
  }

  return new Promise<SqlRunResult>((resolve) => {
    let worker: Worker;
    try {
      worker = getOrCreateWorker();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to initialize SQL sandbox.';
      resolve({ status: 'error', tables: [], rowsAffected: 0, durationMs: 0, error: msg });
      return;
    }

    const runId = ++runCounter;
    activeResolve = resolve;
    activeStartedAt = performance.now();

    const startTimeout = () => {
      if (activeTimeoutId !== null) clearTimeout(activeTimeoutId);
      activeTimeoutId = setTimeout(() => {
        if (activeResolve !== resolve) return;
        activeResolve = null;
        terminateActiveWorker();
        resolve({
          status: 'timeout',
          tables: [],
          rowsAffected: 0,
          durationMs: timeoutMs,
          error: `Query timed out after ${Math.round(timeoutMs / 1000)}s.`,
        });
      }, timeoutMs);
    };

    const cleanupListeners = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.id !== runId) return;

      if (data.type === 'status') {
        onStatusChange?.(data.status);
        if (data.status === 'running') {
          activeStartedAt = performance.now();
          startTimeout();
        }
        return;
      }

      if (data.type === 'result') {
        if (activeTimeoutId !== null) {
          clearTimeout(activeTimeoutId);
          activeTimeoutId = null;
        }
        cleanupListeners();
        if (activeResolve !== resolve) return;
        activeResolve = null;
        resolve({
          status: data.ok ? 'success' : 'error',
          tables: data.tables ?? [],
          rowsAffected: data.rowsAffected ?? 0,
          durationMs: data.durationMs ?? 0,
          error: data.error,
        });
      }
    };

    const onError = (err: ErrorEvent) => {
      if (activeTimeoutId !== null) {
        clearTimeout(activeTimeoutId);
        activeTimeoutId = null;
      }
      cleanupListeners();
      terminateActiveWorker();
      if (activeResolve !== resolve) return;
      activeResolve = null;
      const msg = err.message || 'Failed to load SQLite WASM engine (check your network connection).';
      resolve({ status: 'error', tables: [], rowsAffected: 0, durationMs: 0, error: msg });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({
      id: runId,
      action,
      sql,
      scriptUrl: SQLJS_SCRIPT_URL,
      cdnBase: SQLJS_CDN_BASE,
      seedSql: SEED_SQL,
    });
  });
}

/** Execute a SQL query against the in-memory seeded SQLite WASM database. */
export function runSqlQuery(sql: string, options: SqlRunOptions = {}): Promise<SqlRunResult> {
  return dispatchWorkerAction('exec', sql, options);
}

/** Reset the in-memory SQLite WASM database back to its initial seeded tables. */
export function resetSqlDatabase(options: SqlRunOptions = {}): Promise<SqlRunResult> {
  return dispatchWorkerAction('reset', '', options);
}
