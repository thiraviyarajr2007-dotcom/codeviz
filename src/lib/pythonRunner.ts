export const PYTHON_EXECUTION_TIMEOUT_MS = 5000;
const PYODIDE_CDN_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
const MAX_OUTPUT_CHARS = 65536;

export type PythonRunStatus =
  | 'idle'
  | 'loading'
  | 'running'
  | 'success'
  | 'error'
  | 'timeout'
  | 'cancelled';

export interface PythonRunResult {
  status: Exclude<PythonRunStatus, 'idle' | 'loading' | 'running'>;
  stdout: string;
  stderr: string;
  durationMs: number;
  error?: string;
  truncated?: boolean;
}

export interface PythonRunOptions {
  stdin?: string;
  timeoutMs?: number;
  onStatusChange?: (status: 'loading' | 'running') => void;
}

const WORKER_SOURCE = `
let pyodide = null;
let loadingPromise = null;

async function ensurePyodide(cdnUrl) {
  if (pyodide) return pyodide;
  if (!loadingPromise) {
    loadingPromise = (async () => {
      importScripts(cdnUrl);
      pyodide = await loadPyodide({ indexURL: cdnUrl.replace(/pyodide\\.js$/, '') });
      return pyodide;
    })();
  }
  return loadingPromise;
}

self.onmessage = async (event) => {
  const { id, code, stdin, cdnUrl, maxOutput } = event.data;
  const stdoutChunks = [];
  const stderrChunks = [];
  let totalChars = 0;
  let truncated = false;

  const pushChunk = (target, text) => {
    const str = String(text);
    if (totalChars >= maxOutput) {
      truncated = true;
      return;
    }
    const remaining = maxOutput - totalChars;
    if (str.length > remaining) {
      target.push(str.slice(0, remaining));
      totalChars = maxOutput;
      truncated = true;
    } else {
      target.push(str);
      totalChars += str.length;
    }
  };

  try {
    if (!pyodide) {
      self.postMessage({ id, type: 'status', status: 'loading' });
    }
    const py = await ensurePyodide(cdnUrl);
    self.postMessage({ id, type: 'status', status: 'running' });

    py.setStdout({ batched: (msg) => pushChunk(stdoutChunks, msg + '\\n') });
    py.setStderr({ batched: (msg) => pushChunk(stderrChunks, msg + '\\n') });

    const stdinLines = typeof stdin === 'string' && stdin.length > 0 ? stdin.split(/\\r?\\n/) : [];
    py.globals.set('__codeviz_stdin_lines__', py.toPy(stdinLines));
    await py.runPythonAsync(\`
import builtins
_cv_stdin_iter = iter(__codeviz_stdin_lines__)
def _cv_input(prompt=""):
    if prompt:
        print(prompt, end="")
    try:
        return next(_cv_stdin_iter)
    except StopIteration:
        raise EOFError("No more sample input lines")
builtins.input = _cv_input
\`);

    const startedAt = performance.now();
    await py.runPythonAsync(code);
    const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
    self.postMessage({
      id,
      type: 'result',
      ok: true,
      stdout: stdoutChunks.join(''),
      stderr: stderrChunks.join(''),
      durationMs,
      truncated,
    });
  } catch (err) {
    const msg = err && err.message ? String(err.message) : String(err);
    self.postMessage({
      id,
      type: 'result',
      ok: false,
      stdout: stdoutChunks.join(''),
      stderr: stderrChunks.join('') || msg,
      durationMs: 0,
      error: msg,
      truncated,
    });
  }
};
`;

let activeWorker: Worker | null = null;
let activeBlobUrl: string | null = null;
let activeRejectOrResolve: ((result: PythonRunResult) => void) | null = null;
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

/** Cancel the currently running Python execution and reset the sandbox worker. */
export function cancelPythonRun(): void {
  const resolvePending = activeRejectOrResolve;
  activeRejectOrResolve = null;
  const elapsed = activeStartedAt > 0 ? Math.max(1, Math.round(performance.now() - activeStartedAt)) : 0;
  terminateActiveWorker();
  if (resolvePending) {
    resolvePending({
      status: 'cancelled',
      stdout: '',
      stderr: 'Execution stopped by user.',
      durationMs: elapsed,
      error: 'Execution stopped by user.',
    });
  }
}

/** Execute Python code inside an isolated Pyodide Web Worker with a hard timeout. */
export function runPythonCode(code: string, options: PythonRunOptions = {}): Promise<PythonRunResult> {
  const { stdin = '', timeoutMs = PYTHON_EXECUTION_TIMEOUT_MS, onStatusChange } = options;

  if (activeRejectOrResolve) {
    cancelPythonRun();
  }

  return new Promise<PythonRunResult>((resolve) => {
    let worker: Worker;
    try {
      worker = getOrCreateWorker();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to initialize Python sandbox.';
      resolve({ status: 'error', stdout: '', stderr: msg, durationMs: 0, error: msg });
      return;
    }

    const runId = ++runCounter;
    activeRejectOrResolve = resolve;
    activeStartedAt = performance.now();

    const startTimeout = () => {
      if (activeTimeoutId !== null) clearTimeout(activeTimeoutId);
      activeTimeoutId = setTimeout(() => {
        if (activeRejectOrResolve !== resolve) return;
        activeRejectOrResolve = null;
        terminateActiveWorker();
        resolve({
          status: 'timeout',
          stdout: '',
          stderr: `Execution timed out after ${Math.round(timeoutMs / 1000)}s. Check for infinite loops.`,
          durationMs: timeoutMs,
          error: 'Execution timed out.',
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
        if (activeRejectOrResolve !== resolve) return;
        activeRejectOrResolve = null;
        resolve({
          status: data.ok ? 'success' : 'error',
          stdout: data.stdout ?? '',
          stderr: data.stderr ?? '',
          durationMs: data.durationMs ?? 0,
          error: data.error,
          truncated: Boolean(data.truncated),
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
      if (activeRejectOrResolve !== resolve) return;
      activeRejectOrResolve = null;
      const msg = err.message || 'Failed to load or run Python sandbox (check your network connection).';
      resolve({ status: 'error', stdout: '', stderr: msg, durationMs: 0, error: msg });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({
      id: runId,
      code,
      stdin,
      cdnUrl: PYODIDE_CDN_URL,
      maxOutput: MAX_OUTPUT_CHARS,
    });
  });
}

/** Execute user Python code optionally followed by an inline test/verification snippet. */
export function runPythonWithSnippet(
  code: string,
  testHarness?: string,
  options: PythonRunOptions = {},
): Promise<PythonRunResult> {
  const combined = testHarness && testHarness.trim().length > 0
    ? `${code.trimEnd()}\n\n${testHarness.trim()}`
    : code;
  return runPythonCode(combined, options);
}
