"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CodeEditor } from "@/components/playground/CodeEditor";
import {
  ConsolePanel,
  type ConsoleMessage,
} from "@/components/playground/ConsolePanel";
import { copyText } from "@/lib/clipboard";
import { runPython, stopPython } from "@/lib/pyodide";
import {
  buildSandboxDocument,
  isSandboxMessage,
} from "@/lib/sandbox";
import {
  defaultDraft,
  draftForExample,
  draftFromSnippet,
  examplesFor,
  fileNames,
  findLanguage,
  playgroundLanguages,
  tabLanguages,
  type Draft,
  type WebTab,
} from "@/lib/playground";

const WEB_TABS: WebTab[] = ["html", "css", "js"];

const FILE_LABELS: Record<WebTab, string> = {
  html: "HTML",
  css: "CSS",
  js: "JavaScript",
};

const CODE_FILES: Record<string, string> = {
  python: "main.py",
  java: "Main.java",
  sql: "query.sql",
};

function backLabel(path: string) {
  if (path.endsWith("/cheatsheet")) return "← Back to the cheat sheet";
  if (path.endsWith("/test")) return "← Back to the test";
  return "← Back to the lesson";
}

const EMPTY_TEXT: Record<string, string> = {
  web: "Press Run to load the page. Console output appears here.",
  python:
    "Run the program to see its output. The first run downloads the interpreter once.",
  java: "Java is not executed in this playground.",
  sql: "SQL is not executed in this playground.",
};

export function Playground() {
  const [languageId, setLanguageId] = useState("html");
  const [drafts, setDrafts] = useState<Record<string, Draft>>(() => ({
    html: defaultDraft("html"),
  }));
  const [messages, setMessages] = useState<ConsoleMessage[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [runId, setRunId] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const [origin, setOrigin] = useState<string | null>(null);

  const language = findLanguage(languageId) ?? playgroundLanguages[0];
  const draft = drafts[languageId] ?? defaultDraft(languageId);
  const isWeb = language.mode === "web";
  const frameRef = useRef<HTMLIFrameElement>(null);
  const messageId = useRef(0);

  const activeTab: WebTab = isWeb ? draft.tab : "html";
  const activeValue = isWeb ? draft.web[activeTab] : draft.code;
  const activeLanguage = isWeb ? tabLanguages[activeTab] : language.editorLang;
  const activeLabel = isWeb ? FILE_LABELS[activeTab] : (CODE_FILES[language.id] ?? "main");

  const nextMessage = useCallback(
    (level: ConsoleMessage["level"], text: string): ConsoleMessage => ({
      id: (messageId.current += 1),
      level,
      text,
    }),
    [],
  );

  const updateDraft = (patch: Partial<Draft>) => {
    setDrafts((current) => ({
      ...current,
      [languageId]: {
        ...(current[languageId] ?? defaultDraft(languageId)),
        ...patch,
      },
    }));
  };

  const renderPreview = useCallback((web: Draft["web"]) => {
    setPreview(buildSandboxDocument(web));
    setRunId((value) => value + 1);
  }, []);

  /** Language parameters in the URL open a lesson snippet or a named example. */
  useEffect(() => {
    const params = new URLSearchParams(
      window.location.hash.replace(/^#/, ""),
    );
    const from = params.get("from");
    if (from && from.startsWith("/courses/")) setOrigin(from);
    const requested = findLanguage(params.get("lang"));
    if (!requested) return;
    const code = params.get("code");
    const opened = code
      ? draftFromSnippet(requested.id, code)
      : defaultDraft(requested.id);
    setLanguageId(requested.id);
    setDrafts((current) => ({ ...current, [requested.id]: opened }));
    setMessages([]);
    if (requested.mode === "web") renderPreview(opened.web);
    else setPreview(null);
  }, [renderPreview]);

  // A new example or language shows its result straight away; edits wait for Run.
  useEffect(() => {
    if (!isWeb) {
      setPreview(null);
      return;
    }
    renderPreview(draft.web);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- edits must not reload the frame
  }, [languageId, draft.exampleId, isWeb, renderPreview]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      if (!isSandboxMessage(event.data)) return;
      const { level, text } = event.data;
      setMessages((current) =>
        [...current, nextMessage(level, text)].slice(-200),
      );
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [nextMessage]);

  const chooseLanguage = (id: string) => {
    stopPython();
    setStatus(null);
    setMessages([]);
    setCopyState("idle");
    setLanguageId(id);
    setDrafts((current) =>
      current[id] ? current : { ...current, [id]: defaultDraft(id) },
    );
  };

  const chooseExample = (id: string) => {
    if (!id) return;
    const next = draftForExample(languageId, id);
    if (!next) return;
    setMessages([]);
    setDrafts((current) => ({ ...current, [languageId]: next }));
  };

  const reset = () => {
    const fresh = defaultDraft(languageId);
    setMessages([]);
    setStatus(null);
    setDrafts((current) => ({ ...current, [languageId]: fresh }));
    if (language.mode === "web") renderPreview(fresh.web);
  };

  const runPythonCode = async (source: string) => {
    setMessages([]);
    setStatus("Starting Python…");
    try {
      const result = await runPython(source, {
        onStatus: (text) => setStatus(text),
      });
      const lines: ConsoleMessage[] = [];
      const add = (level: ConsoleMessage["level"], text: string) => {
        for (const line of text.split("\n")) {
          if (line.trim() !== "") lines.push(nextMessage(level, line));
        }
      };
      add("log", result.stdout);
      add("error", result.stderr);
      if (result.stopped === "timeout") {
        lines.push(
          nextMessage(
            "system",
            "Stopped after 20 seconds. Check for an endless loop and run again.",
          ),
        );
      } else if (result.stopped === "user") {
        lines.push(nextMessage("system", "Stopped."));
      } else if (lines.length === 0) {
        lines.push(
          nextMessage("system", "The program finished without printing anything."),
        );
      }
      setMessages(lines);
    } catch (error) {
      setMessages([
        nextMessage(
          "error",
          error instanceof Error ? error.message : String(error),
        ),
      ]);
    } finally {
      setStatus(null);
    }
  };

  const run = () => {
    if (!language.runnable || status !== null) return;
    if (language.mode === "web") {
      setMessages([]);
      renderPreview(draft.web);
      return;
    }
    if (language.mode === "python") {
      void runPythonCode(draft.code);
    }
  };

  const copy = async () => {
    const copied = await copyText(activeValue);
    setCopyState(copied ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  return (
    <div className="pg-app">
      {origin && (
        <a className="pg-back" href={origin}>
          {backLabel(origin)}
        </a>
      )}

      <div className="pg-toolbar">
        <div className="pg-controls">
          <label className="pg-field">
            <span>Language</span>
            <select
              value={languageId}
              onChange={(event) => chooseLanguage(event.target.value)}
            >
              {playgroundLanguages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="pg-field">
            <span>Example</span>
            <select
              value={draft.exampleId}
              onChange={(event) => chooseExample(event.target.value)}
            >
              {draft.exampleId === "" && (
                <option value="">Custom snippet</option>
              )}
              {examplesFor(languageId).map((example) => (
                <option key={example.id} value={example.id}>
                  {example.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="pg-actions">
          <button
            type="button"
            className="pg-btn pg-run"
            onClick={run}
            disabled={!language.runnable || status !== null}
          >
            {status !== null ? "Running…" : "▶ Run"}
          </button>
          {language.id === "python" && status !== null && (
            <button
              type="button"
              className="pg-btn"
              onClick={() => stopPython()}
            >
              Stop
            </button>
          )}
          <button type="button" className="pg-btn" onClick={reset}>
            Reset
          </button>
          <button
            type="button"
            className="pg-btn"
            data-state={copyState}
            onClick={() => void copy()}
          >
            {copyState === "copied"
              ? "Copied"
              : copyState === "failed"
                ? "Copy failed"
                : "Copy"}
          </button>
        </div>
      </div>

      <p className="pg-note">
        <span className="pg-runtime">{language.runtime}</span>
        {language.note}
      </p>

      <div className="pg-grid">
        <div className="pg-pane">
          {isWeb && (
            <div className="pg-tabs" role="tablist" aria-label="Files">
              {WEB_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={draft.tab === tab}
                  className="pg-tab"
                  onClick={() => updateDraft({ tab })}
                >
                  {fileNames[tab]}
                </button>
              ))}
            </div>
          )}

          <CodeEditor
            key={`${languageId}-${activeTab}`}
            id={`pg-editor-${languageId}`}
            label={activeLabel}
            language={activeLanguage}
            value={activeValue}
            indent={activeLanguage === "python" ? 4 : 2}
            onChange={(value) => {
              if (isWeb) {
                updateDraft({ web: { ...draft.web, [activeTab]: value } });
              } else {
                updateDraft({ code: value });
              }
            }}
            onRun={run}
          />
        </div>

        <div className="pg-output" data-preview={isWeb ? "true" : "false"}>
          {isWeb && (
            <section className="pg-preview" aria-label="Live preview">
              <div className="pg-preview-head">
                <span>Preview</span>
                <span className="pg-chip">sandboxed iframe</span>
              </div>
              <iframe
                ref={frameRef}
                key={runId}
                className="pg-frame"
                title="Sandboxed browser preview"
                sandbox="allow-scripts allow-modals allow-forms"
                srcDoc={preview ?? ""}
              />
            </section>
          )}

          <ConsolePanel
            messages={messages}
            status={status}
            notice={language.runnable ? undefined : language.note}
            empty={EMPTY_TEXT[language.mode] ?? EMPTY_TEXT.web}
            onClear={() => setMessages([])}
          />
        </div>
      </div>
    </div>
  );
}
