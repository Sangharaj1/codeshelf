/**
 * Python runs in a Web Worker so a runaway loop can be terminated without
 * freezing the page. The interpreter is Pyodide, downloaded from jsDelivr on
 * first use and then kept in memory for every later run.
 */

export const PYODIDE_DIR = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

/** Downloads on a slow connection are allowed more time than a program. */
const LOAD_TIMEOUT_MS = 120_000;
/** A single program gets this long before the worker is terminated. */
const RUN_TIMEOUT_MS = 20_000;

const WORKER_URL = "/playground/pyodide-worker.js";

export type PythonResult = {
  stdout: string;
  stderr: string;
  /** Set when the run ended before the program did. */
  stopped?: "user" | "timeout";
};

type WorkerReply = {
  id?: number;
  type?: "status" | "ready" | "done";
  text?: string;
  stdout?: string;
  stderr?: string;
};

type ActiveRun = {
  id: number;
  resolve: (result: PythonResult) => void;
  timer: ReturnType<typeof setTimeout>;
  onStatus?: (text: string) => void;
};

let worker: Worker | null = null;
let active: ActiveRun | null = null;
let nextId = 1;

function finish(result: PythonResult) {
  if (!active) return;
  const run = active;
  active = null;
  clearTimeout(run.timer);
  run.resolve(result);
}

function discardWorker() {
  if (!worker) return;
  worker.terminate();
  worker = null;
}

function armTimeout(run: ActiveRun, ms: number) {
  clearTimeout(run.timer);
  run.timer = setTimeout(() => {
    discardWorker();
    finish({ stdout: "", stderr: "", stopped: "timeout" });
  }, ms);
}

function getWorker(run: ActiveRun): Worker {
  if (worker) return worker;

  const instance = new Worker(WORKER_URL);
  instance.onmessage = (event: MessageEvent<WorkerReply>) => {
    const data = event.data ?? {};
    if (!active || data.id !== active.id) return;

    if (data.type === "status") {
      active.onStatus?.(data.text ?? "");
      return;
    }
    if (data.type === "ready") {
      // The interpreter is loaded; from here only the program is on the clock.
      armTimeout(active, RUN_TIMEOUT_MS);
      return;
    }
    if (data.type === "done") {
      finish({
        stdout: data.stdout ?? "",
        stderr: data.stderr ?? "",
      });
    }
  };
  instance.onerror = () => {
    discardWorker();
    finish({
      stdout: "",
      stderr: "The Python runtime crashed. Run the program again to reload it.",
    });
  };

  worker = instance;
  armTimeout(run, LOAD_TIMEOUT_MS);
  return instance;
}

/**
 * Run one program. Only one may run at a time: the worker owns a single
 * interpreter, and sharing stdout between two programs would mix their output.
 */
export function runPython(
  code: string,
  options: { onStatus?: (text: string) => void } = {},
): Promise<PythonResult> {
  if (active) {
    return Promise.reject(
      new Error("Python is already running. Stop it before starting again."),
    );
  }

  return new Promise<PythonResult>((resolve) => {
    const run: ActiveRun = {
      id: nextId++,
      resolve,
      timer: setTimeout(() => undefined, 0),
      onStatus: options.onStatus,
    };
    active = run;
    getWorker(run).postMessage({
      id: run.id,
      code,
      indexURL: PYODIDE_DIR,
    });
  });
}

/** Terminate the interpreter. The next run downloads a fresh worker. */
export function stopPython() {
  if (!active) return;
  discardWorker();
  finish({ stdout: "", stderr: "", stopped: "user" });
}
