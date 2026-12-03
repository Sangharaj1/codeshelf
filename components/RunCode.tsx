"use client";

import { useEffect, useRef, useState } from "react";
import { runPython } from "@/lib/pyodide";
import { buildSandboxDocument, isSandboxMessage } from "@/lib/sandbox";

/**
 * The inline runner on lesson code blocks. JavaScript goes through the same
 * sandboxed document as the playground instead of `new Function` on this page,
 * and Python runs in the Pyodide worker so a loop cannot freeze the lesson.
 */
export function RunCode({ code, lang }: { code: string; lang: string }) {
  const isPython = lang === "python" || lang === "py" || lang === "python3";
  const [output, setOutput] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [doc, setDoc] = useState<string | null>(null);
  const [runId, setRunId] = useState(0);

  const frameRef = useRef<HTMLIFrameElement>(null);
  const linesRef = useRef<string[]>([]);
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      if (!isSandboxMessage(event.data)) return;
      const mark =
        event.data.level === "error"
          ? "✕ "
          : event.data.level === "warn"
            ? "! "
            : "";
      linesRef.current.push(mark + event.data.text);
      setOutput(linesRef.current.join("\n"));
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      if (finishTimer.current) clearTimeout(finishTimer.current);
    };
  }, []);

  const finishJavaScript = () => {
    if (finishTimer.current) clearTimeout(finishTimer.current);
    // Console output arrives just after the document loads.
    finishTimer.current = setTimeout(() => {
      setBusy(false);
      if (linesRef.current.length === 0) setOutput("(no output)");
    }, 400);
  };

  const run = async () => {
    setBusy(true);
    linesRef.current = [];
    setOutput(null);

    if (isPython) {
      setOutput("Starting Python… the first run downloads the interpreter.");
      try {
        const result = await runPython(code, {
          onStatus: (text) => setOutput(text),
        });
        const text = [
          result.stdout.trimEnd(),
          result.stderr.trimEnd(),
          result.stopped === "timeout"
            ? "Stopped after 20 seconds. Check for an endless loop."
            : result.stopped === "user"
              ? "Stopped."
              : "",
        ]
          .filter(Boolean)
          .join("\n");
        setOutput(text || "(no output)");
      } catch (error) {
        setOutput(error instanceof Error ? error.message : String(error));
      } finally {
        setBusy(false);
      }
      return;
    }

    setDoc(buildSandboxDocument({ html: "", css: "", js: code }));
    setRunId((value) => value + 1);
  };

  return (
    <div className="run-code">
      <button
        type="button"
        className="run-btn"
        onClick={() => void run()}
        disabled={busy}
        aria-label={
          isPython ? "Run this Python example" : "Run this JavaScript example"
        }
      >
        {busy ? "Running…" : "▶ Run"}
      </button>

      {doc && (
        <iframe
          key={runId}
          ref={frameRef}
          className="run-frame"
          title="Sandboxed code output"
          sandbox="allow-scripts allow-modals"
          srcDoc={doc}
          onLoad={finishJavaScript}
        />
      )}

      {output !== null && (
        <pre className="run-output" aria-live="polite">
          {output}
        </pre>
      )}
    </div>
  );
}
