/**
 * Python runs here rather than on the page, so an endless loop can be ended
 * with worker.terminate() instead of freezing the site.
 *
 * This is a classic worker: Pyodide is loaded with importScripts from jsDelivr.
 * The index URL is sent by the page so the version lives in one place
 * (lib/pyodide.ts).
 */
const DEFAULT_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

let runtime = null;

function describe(error) {
  const name = (error && (error.type || error.name)) || "Error";
  const message = (error && error.message) || String(error);
  // PythonError already carries the full traceback, which ends with the type.
  if (message.startsWith("Traceback")) return message;
  return message.startsWith(name) ? message : name + ": " + message;
}

async function boot(indexURL) {
  if (runtime) return runtime;
  self.postMessage({
    type: "status",
    text: "Downloading the Python interpreter…",
  });
  importScripts(indexURL + "pyodide.js");
  runtime = self.loadPyodide({ indexURL });
  return runtime;
}

self.onmessage = async (event) => {
  const data = event.data || {};
  const id = data.id;
  if (typeof id !== "number") return;

  const code = typeof data.code === "string" ? data.code : "";
  const indexURL = typeof data.indexURL === "string" ? data.indexURL : DEFAULT_INDEX_URL;
  let stdout = "";
  let stderr = "";

  try {
    const pyodide = await boot(indexURL);

    pyodide.setStdout({
      batched: (text) => {
        stdout += text + "\n";
      },
    });
    pyodide.setStderr({
      batched: (text) => {
        stderr += text + "\n";
      },
    });

    // numpy, pandas and friends live in Pyodide's package index rather than
    // the default interpreter, so fetch whatever the snippet imports.
    if (pyodide.loadPackagesFromImports && /(^|\n)\s*(import|from)\s/.test(code)) {
      self.postMessage({ id, type: "status", text: "Loading packages…" });
      await pyodide.loadPackagesFromImports(code).catch(() => {});
    }

    self.postMessage({ id, type: "status", text: "Running…" });
    self.postMessage({ id, type: "ready" });

    try {
      const result = await pyodide.runPythonAsync(code);
      if (result !== undefined && result !== null) {
        stdout += String(result) + "\n";
      }
    } catch (error) {
      stderr += describe(error) + "\n";
    }

    self.postMessage({ id, type: "done", stdout, stderr });
  } catch (error) {
    self.postMessage({
      id,
      type: "done",
      stdout,
      stderr:
        "Could not start the Python runtime: " +
        ((error && error.message) || String(error)),
    });
  }
};
