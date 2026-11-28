"use client";

import { useState } from "react";

const PYODIDE_DIR = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

type Pyodide = {
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackagesFromImports?: (code: string) => Promise<void>;
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
};

let runtime: Promise<Pyodide> | null = null;

function loadPyodide(): Promise<Pyodide> {
  if (runtime) return runtime;
  runtime = (async () => {
    const globalScope = window as unknown as {
      loadPyodide?: (options: { indexURL: string }) => Promise<Pyodide>;
    };
    if (!globalScope.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `${PYODIDE_DIR}pyodide.js`;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("Could not download the Python runtime."));
        document.head.appendChild(script);
      });
    }
    if (!globalScope.loadPyodide) {
      throw new Error("The Python runtime did not initialise.");
    }
    return globalScope.loadPyodide({ indexURL: PYODIDE_DIR });
  })();
  return runtime;
}

export function RunCode({ code, lang }: { code: string; lang: string }) {
  const [output, setOutput] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isPython = lang === "python" || lang === "py" || lang === "python3";

  const run = async () => {
    setBusy(true);
    setOutput(null);
    try {
      if (isPython) {
        setOutput("Starting Python… the first run downloads the interpreter.");
        const pyodide = await loadPyodide();
        let printed = "";
        pyodide.setStdout({ batched: (text) => (printed += `${text}\n`) });
        pyodide.setStderr({ batched: (text) => (printed += `${text}\n`) });
        let result: unknown;
        try {
          // numpy, pandas and friends live in Pyodide's package index, not in
          // the default interpreter, so fetch whatever the snippet imports.
          if (pyodide.loadPackagesFromImports) {
            setOutput(printed + "Loading packages for this example…");
            await pyodide.loadPackagesFromImports(code);
          }
          result = await pyodide.runPythonAsync(code);
        } catch (error) {
          printed +=
            error instanceof Error ? `${error.name}: ${error.message}` : String(error);
        }
        if (result !== undefined && result !== null) {
          printed += `${String(result)}\n`;
        }
        setOutput(printed.trimEnd() || "(no output)");
      } else {
        const logs: string[] = [];
        const original = console.log;
        console.log = (...args: unknown[]) => {
          logs.push(
            args
              .map((arg) =>
                typeof arg === "string" ? arg : JSON.stringify(arg) ?? String(arg),
              )
              .join(" "),
          );
        };
        try {
          const value = new Function(code)();
          if (value !== undefined) logs.push(String(value));
        } catch (error) {
          logs.push(
            error instanceof Error ? `${error.name}: ${error.message}` : String(error),
          );
        } finally {
          console.log = original;
        }
        setOutput(logs.join("\n") || "(no output)");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="run-code">
      <button
        type="button"
        className="run-btn"
        onClick={() => void run()}
        disabled={busy}
        aria-label={isPython ? "Run this Python example" : "Run this JavaScript example"}
      >
        {busy ? "Running…" : "▶ Run"}
      </button>
      {output !== null && (
        <pre className="run-output" aria-live="polite">
          {output}
        </pre>
      )}
    </div>
  );
}
