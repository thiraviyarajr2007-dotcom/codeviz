export const PYTHON_TRACE_TIMEOUT_MS = 5000;
export const MAX_TRACE_STEPS = 80;
const PYODIDE_CDN_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';

export interface LiveTraceList {
  names: string[];
  values: string[];
  cursor?: number;
}

export interface LiveTraceStep {
  activeLine: number;
  label: string;
  state: Record<string, string>;
  lists?: LiveTraceList[];
  output?: string;
  note: string;
}

/**
 * Filter Python tracer internal keys, dunder attributes, and builtins
 * so learner variable panels only display user-defined variables.
 */
export function filterTraceLocals(locals: Record<string, string>): Record<string, string> {
  const clean: Record<string, string> = {};
  for (const [key, val] of Object.entries(locals)) {
    if (key === '__builtins__' || key.startsWith('__') || key.startsWith('_cv_')) {
      continue;
    }
    clean[key] = val;
  }
  return clean;
}

export interface PythonTraceResult {
  ok: boolean;
  steps: LiveTraceStep[];
  lines: string[];
  error?: string;
  truncated?: boolean;
}

const TRACER_WORKER_SOURCE = `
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
  const { id, code, cdnUrl, maxSteps } = event.data;
  try {
    if (!pyodide) {
      self.postMessage({ id, type: 'status', status: 'loading' });
    }
    const py = await ensurePyodide(cdnUrl);
    self.postMessage({ id, type: 'status', status: 'running' });

    py.globals.set('__cv_user_code__', code);
    py.globals.set('__cv_max_steps__', maxSteps);

    const jsonResult = await py.runPythonAsync(\`
import sys, io, json

_cv_steps = []
_cv_truncated = False
_cv_stdout = io.StringIO()
_cv_lines = __cv_user_code__.splitlines()

def _cv_fmt(val):
    try:
        r = repr(val)
        return r if len(r) <= 48 else r[:45] + "..."
    except Exception:
        return "<object>"

def _cv_extract_state(locals_dict):
    state = {}
    list_groups = {}
    for k, v in locals_dict.items():
        if (
            k == "__builtins__"
            or k.startswith("__")
            or k.startswith("_cv_")
            or callable(v)
            or isinstance(v, type(sys))
        ):
            continue
        state[k] = _cv_fmt(v)
        if isinstance(v, list):
            oid = id(v)
            if oid not in list_groups:
                list_groups[oid] = {"names": [], "values": [_cv_fmt(x) for x in v[:10]]}
            list_groups[oid]["names"].append(k)
    return state, list(list_groups.values())

_cv_last_lineno = 1

def _cv_trace(frame, event, arg):
    global _cv_truncated, _cv_last_lineno
    if frame.f_code.co_filename != "<cv_user>":
        return None
    if event == "line":
        if len(_cv_steps) >= __cv_max_steps__:
            _cv_truncated = True
            raise RuntimeError("Trace step limit reached (" + str(__cv_max_steps__) + " steps).")
        lineno = frame.f_lineno
        _cv_last_lineno = lineno
        src_line = _cv_lines[lineno - 1].strip() if 1 <= lineno <= len(_cv_lines) else ""
        state, lists = _cv_extract_state(frame.f_locals)
        _cv_steps.append({
            "activeLine": lineno,
            "label": "Line " + str(lineno),
            "state": state,
            "lists": lists,
            "output": _cv_stdout.getvalue(),
            "note": "Executed line " + str(lineno) + (": " + src_line if src_line else "")
        })
    return _cv_trace

_cv_old_stdout = sys.stdout
sys.stdout = _cv_stdout
_cv_error = None
try:
    _cv_compiled = compile(__cv_user_code__, "<cv_user>", "exec")
    _cv_ns = {}
    sys.settrace(_cv_trace)
    exec(_cv_compiled, _cv_ns, _cv_ns)
except Exception as exc:
    if not _cv_truncated:
        _cv_error = type(exc).__name__ + ": " + str(exc)
else:
    sys.settrace(None)
    if hasattr(_cv_stdout, "flush"):
        _cv_stdout.flush()
    _cv_final_output = _cv_stdout.getvalue()
    _cv_final_state, _cv_final_lists = _cv_extract_state(_cv_ns)
    if _cv_steps:
        _cv_last = _cv_steps[-1]
        if _cv_last.get("output") != _cv_final_output or _cv_last.get("state") != _cv_final_state:
            _cv_steps.append({
                "activeLine": _cv_last_lineno,
                "label": "Program finished",
                "state": _cv_final_state,
                "lists": _cv_final_lists,
                "output": _cv_final_output,
                "note": "Execution finished cleanly. Final variable state and printed output captured."
            })
finally:
    sys.settrace(None)
    sys.stdout = _cv_old_stdout

json.dumps({"steps": _cv_steps, "error": _cv_error, "truncated": _cv_truncated})
\`);

    const parsed = JSON.parse(String(jsonResult));
    self.postMessage({
      id,
      type: 'result',
      ok: !parsed.error,
      steps: parsed.steps || [],
      error: parsed.error || undefined,
      truncated: Boolean(parsed.truncated),
    });
  } catch (err) {
    const msg = err && err.message ? String(err.message) : String(err);
    self.postMessage({
      id,
      type: 'result',
      ok: false,
      steps: [],
      error: msg,
      truncated: false,
    });
  }
};
`;

let activeWorker: Worker | null = null;
let activeBlobUrl: string | null = null;
let activeTimeoutId: ReturnType<typeof setTimeout> | null = null;
let traceCounter = 0;

function terminateTracerWorker() {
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

/**
 * Execute learner Python code inside a sandboxed Pyodide Web Worker using sys.settrace
 * and return line-by-line visualization steps (capped at 80 steps, 5s timeout).
 */
export function tracePythonCode(
  code: string,
  onStatusChange?: (status: 'loading' | 'running') => void,
): Promise<PythonTraceResult> {
  const lines = code.split(/\r?\n/);
  if (!code.trim()) {
    return Promise.resolve({
      ok: false,
      steps: [],
      lines,
      error: 'Enter at least one line of Python code before generating a trace.',
    });
  }

  return new Promise<PythonTraceResult>((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({ ok: false, steps: [], lines, error: 'Web Workers are not supported in this environment.' });
      return;
    }

    if (!activeWorker) {
      const blob = new Blob([TRACER_WORKER_SOURCE], { type: 'application/javascript' });
      activeBlobUrl = URL.createObjectURL(blob);
      activeWorker = new Worker(activeBlobUrl);
    }

    const worker = activeWorker;
    const id = ++traceCounter;
    let settled = false;

    const cleanup = () => {
      if (activeTimeoutId !== null) {
        clearTimeout(activeTimeoutId);
        activeTimeoutId = null;
      }
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.id !== id) return;
      if (data.type === 'status') {
        onStatusChange?.(data.status);
        if (data.status === 'running') {
          if (activeTimeoutId !== null) clearTimeout(activeTimeoutId);
          activeTimeoutId = setTimeout(() => {
            if (settled) return;
            settled = true;
            cleanup();
            terminateTracerWorker();
            resolve({
              ok: false,
              steps: [],
              lines,
              error: 'Live trace timed out after 5s. Check for infinite loops.',
            });
          }, PYTHON_TRACE_TIMEOUT_MS);
        }
        return;
      }
      if (data.type === 'result' && !settled) {
        settled = true;
        cleanup();
        const rawError = typeof data.error === 'string'
          ? data.error.replace(/<cv_user>/g, 'custom_trace.py')
          : undefined;
        resolve({
          ok: Boolean(data.ok),
          steps: data.steps ?? [],
          lines,
          error: rawError,
          truncated: Boolean(data.truncated),
        });
      }
    };

    const onError = (err: ErrorEvent) => {
      if (settled) return;
      settled = true;
      cleanup();
      terminateTracerWorker();
      resolve({
        ok: false,
        steps: [],
        lines,
        error: err.message || 'Failed to load Python tracer runtime.',
      });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({
      id,
      code,
      cdnUrl: PYODIDE_CDN_URL,
      maxSteps: MAX_TRACE_STEPS,
    });
  });
}
