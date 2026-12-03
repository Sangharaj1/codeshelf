"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CodeEditor } from "@/components/playground/CodeEditor";
import { Rich } from "@/components/practice/Rich";
import { copyText } from "@/lib/clipboard";
import {
  runDomExercise,
  runJavaScriptExercise,
  runPythonExercise,
  type RunResult,
} from "@/lib/code-runner";
import {
  exerciseLanguageLabels,
  functionNameFor,
  isExecutable,
  languagesOf,
  runtimeFor,
  solutionFor,
  starterFor,
  type Exercise,
} from "@/lib/exercises";
import { Markdown } from "@/lib/markdown";
import {
  PRACTICE_EVENT,
  emptyPracticeState,
  exerciseAttemptsFor,
  readPractice,
  recordExerciseAttempt,
  type PracticeState,
} from "@/lib/practice-progress";
import { buildTestDocument } from "@/lib/sandbox";

const FILE_NAMES: Record<string, string> = {
  python: "solution.py",
  javascript: "solution.js",
  html: "page.html",
  css: "page.html",
  java: "Main.java",
  c: "main.c",
  cpp: "main.cpp",
  sql: "query.sql",
};

function argsLabel(args: unknown[]): string {
  return args.map((value) => JSON.stringify(value)).join(", ");
}

export function ExerciseWorkspace({ exercise }: { exercise: Exercise }) {
  const languages = useMemo(() => languagesOf(exercise), [exercise]);
  const runnable = isExecutable(exercise.language);

  const [language, setLanguage] = useState<string>(exercise.language);
  const [code, setCode] = useState(() => starterFor(exercise, exercise.language));
  const [result, setResult] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [state, setState] = useState<PracticeState>(emptyPracticeState);

  useEffect(() => {
    const sync = () => setState(readPractice());
    sync();
    window.addEventListener(PRACTICE_EVENT, sync);
    return () => window.removeEventListener(PRACTICE_EVENT, sync);
  }, []);

  const history = exerciseAttemptsFor(state, exercise.slug);
  const solution = solutionFor(exercise, language);

  const chooseLanguage = (next: string) => {
    setLanguage(next);
    setCode(starterFor(exercise, next));
    setResult(null);
    setNotice(null);
    setPreview(null);
  };

  const reset = () => {
    setCode(starterFor(exercise, language));
    setResult(null);
    setNotice(null);
    setPreview(null);
  };

  const copy = async () => {
    const ok = await copyText(code);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const execute = useCallback(
    async (record: boolean) => {
      if (!runnable || busy) return;
      setBusy(true);
      setNotice(null);
      setResult(null);
      try {
        const tests = exercise.tests ?? [];
        const functionName = functionNameFor(exercise, language);
        let next: RunResult;
        if (language === "python") {
          next = await runPythonExercise({ code, functionName, tests });
        } else if (language === "javascript") {
          next = await runJavaScriptExercise({ code, functionName, tests });
        } else {
          setPreview(buildTestDocument({ html: code }));
          next = await runDomExercise({
            html: code,
            checks: exercise.domChecks ?? [],
          });
        }
        setResult(next);

        if (record && next.outcomes.length > 0) {
          const passed = next.outcomes.filter((outcome) => outcome.ok).length;
          recordExerciseAttempt({
            slug: exercise.slug,
            language,
            passed,
            total: next.outcomes.length,
          });
          setNotice(
            passed === next.outcomes.length
              ? "All tests passed. The completion is saved in this browser."
              : `${passed} of ${next.outcomes.length} tests passed. Read the failures, fix the code and submit again.`,
          );
        }
      } catch (error) {
        setResult({
          outcomes: [],
          stdout: "",
          stderr: "",
          logs: [],
          timedOut: false,
          error: error instanceof Error ? error.message : String(error),
        });
      } finally {
        setBusy(false);
      }
    },
    [busy, code, exercise, language, runnable],
  );

  const passed = result?.outcomes.filter((outcome) => outcome.ok).length ?? 0;
  const total = result?.outcomes.length ?? 0;
  const allPassed = total > 0 && passed === total;
  const consoleText = result
    ? [result.stdout, result.stderr].filter(Boolean).join("\n")
    : "";

  return (
    <div className="pr-work">
      <article className="pr-problem">
        <p className="crumb">
          <Link href="/practice">Practice</Link> /{" "}
          {exerciseLanguageLabels[exercise.language]}
        </p>
        <h1>{exercise.title}</h1>
        <div className="pr-badges">
          <span className="level-pill" data-level={exercise.difficulty}>
            {exercise.difficulty}
          </span>
          <span className="meta-tag pr-meta-dark">{exercise.topic}</span>
          {exercise.tests && (
            <span className="meta-tag pr-meta-dark">
              {exercise.tests.length} tests
            </span>
          )}
        </div>

        <div className="pr-objective">
          <span className="eyebrow">Learning objective</span>
          <p>{exercise.objective}</p>
        </div>

        <Markdown source={exercise.description} />

        {exercise.examples.length > 0 && (
          <>
            <h2>Examples</h2>
            <div className="pr-examples">
              {exercise.examples.map((example, index) => (
                <div className="pr-example" key={index}>
                  {example.input && (
                    <p>
                      <span>Input</span>
                      <code>{example.input}</code>
                    </p>
                  )}
                  {example.output && (
                    <p>
                      <span>Output</span>
                      <code>{example.output}</code>
                    </p>
                  )}
                  {example.note && <p className="pr-example-note">{example.note}</p>}
                </div>
              ))}
            </div>
          </>
        )}

        <h2>Constraints</h2>
        <ul>
          {exercise.constraints.map((constraint) => (
            <li key={constraint}>{constraint}</li>
          ))}
        </ul>

        {exercise.tests && (
          <>
            <h2>Test cases</h2>
            <ul className="pr-test-list">
              {exercise.tests.map((test) => (
                <li key={test.label}>
                  <span>{test.label}</span>
                  <code>{argsLabel(test.args)}</code>
                </li>
              ))}
            </ul>
          </>
        )}
        {exercise.domChecks && (
          <>
            <h2>Checks</h2>
            <ul className="pr-test-list">
              {exercise.domChecks.map((check) => (
                <li key={check.label}>
                  <span>{check.label}</span>
                  <code>{check.expectation}</code>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2>Hints</h2>
        <div className="pr-hints">
          {exercise.hints.map((hint, index) => (
            <details className="reveal" key={hint}>
              <summary>Hint {index + 1}</summary>
              <div className="reveal-body">
                <Rich text={hint} />
              </div>
            </details>
          ))}
        </div>

        <details className="reveal pr-solution">
          <summary>Show the worked solution</summary>
          <div className="reveal-body">
            <Markdown
              source={`${solution.explanation}\n\n\`\`\`${language}\n${solution.code}\n\`\`\``}
            />
          </div>
        </details>

        <p className="step-before pr-related">
          Related lesson:{" "}
          <Link href={`/courses/${exercise.related.course}/${exercise.related.lesson}`}>
            open the {exercise.related.lesson.replace(/-/g, " ")} lesson
          </Link>
        </p>
      </article>

      <div className="pr-editor-pane">
        <div className="pr-toolbar">
          <label className="pg-field">
            <span>Language</span>
            <select
              value={language}
              onChange={(event) => chooseLanguage(event.target.value)}
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {exerciseLanguageLabels[item]}
                </option>
              ))}
            </select>
          </label>
          <span className="pg-runtime">{runtimeFor(exercise.language)}</span>
        </div>

        {!runnable && (
          <div className="pg-notice pr-unavailable">
            <strong>Execution unavailable</strong>
            <p>
              {exerciseLanguageLabels[exercise.language]} needs a runtime this
              browser does not provide securely, so Run and Submit are disabled.
              Nothing is simulated. Work through the examples and compare your
              attempt with the reference solution.
            </p>
          </div>
        )}

        <CodeEditor
          id={`exercise-${exercise.slug}`}
          label={FILE_NAMES[language] ?? "solution.txt"}
          language={language === "java" ? "java" : language}
          value={code}
          indent={language === "python" ? 4 : 2}
          onChange={setCode}
          onRun={() => void execute(false)}
        />

        <div className="pr-actions">
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => void execute(false)}
            disabled={!runnable || busy}
          >
            {busy ? "Running…" : "▶ Run code"}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void execute(true)}
            disabled={!runnable || busy}
          >
            Submit solution
          </button>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            Reset
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => void copy()}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="pr-fineprint">
          Runs in your browser: Python through Pyodide in a worker, JavaScript
          and pages in a sandboxed frame. The code is never sent to a server.
        </p>

        {preview && (
          <section className="pr-preview" aria-label="Page preview">
            <div className="pg-preview-head">
              <span>Preview</span>
              <span className="pg-chip">sandboxed iframe</span>
            </div>
            <iframe
              title="Your page, sandboxed"
              sandbox="allow-scripts"
              srcDoc={preview}
            />
          </section>
        )}

        <section className="pr-results" aria-live="polite">
          <div className="pr-results-head">
            <span>Results</span>
            <span
              className="pr-status"
              data-state={
                busy ? "running" : result ? (allPassed ? "pass" : "fail") : "idle"
              }
            >
              {busy
                ? "Running"
                : result
                  ? allPassed
                    ? "All tests passed"
                    : "Some tests failed"
                  : "Not run"}
            </span>
          </div>

          {busy && (
            <p className="pr-hint">
              {language === "python"
                ? "Starting Python. The first run downloads the interpreter, which can take a moment."
                : "Running the tests in a sandboxed frame…"}
            </p>
          )}

          {!busy && !result && (
            <p className="pr-hint">
              {runnable
                ? "Run the code to check it against the tests. Progress is saved only when you submit and every test passes."
                : "No results are produced for this language. That is deliberate, not an error."}
            </p>
          )}

          {result?.error && <p className="pr-error">{result.error}</p>}

          {result && total > 0 && (
            <p className="pr-result-summary">
              <strong>
                {passed} / {total}
              </strong>{" "}
              tests passed
              {result.timedOut ? " · timed out" : ""}
            </p>
          )}

          {result && total > 0 && (
            <ul className="pr-test-results">
              {result.outcomes.map((outcome) => (
                <li key={outcome.label} data-ok={outcome.ok}>
                  <div className="pr-test-head">
                    <span className="pr-test-mark" aria-hidden="true">
                      {outcome.ok ? "✓" : "✕"}
                    </span>
                    <span>{outcome.label}</span>
                    <span className="pr-test-state">
                      {outcome.ok ? "passed" : "failed"}
                    </span>
                  </div>
                  {!outcome.ok && outcome.message && (
                    <p className="pr-test-message">{outcome.message}</p>
                  )}
                  {!outcome.ok && outcome.expected !== undefined && (
                    <p className="pr-test-values">
                      Expected <code>{JSON.stringify(outcome.expected)}</code>
                      {outcome.received !== undefined && (
                        <>
                          {" "}
                          · Received{" "}
                          <code>{JSON.stringify(outcome.received)}</code>
                        </>
                      )}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {consoleText && (
            <>
              <p className="pr-console-label">Program output</p>
              <pre className="pr-console">{consoleText}</pre>
            </>
          )}
          {result && total === 0 && !result.error && (
            <p className="pr-hint">The program finished with no test results.</p>
          )}

          {notice && <p className="pr-notice">{notice}</p>}
        </section>

        <section className="pr-panel pr-history">
          <h2>Submission history</h2>
          {history.length === 0 ? (
            <p className="pr-fineprint">
              No submissions yet. Every Submit is recorded with its score, in
              this browser.
            </p>
          ) : (
            <ol>
              {history.map((attempt) => (
                <li key={attempt.at}>
                  <span
                    className="pr-history-mark"
                    data-ok={attempt.ok}
                    aria-hidden="true"
                  >
                    {attempt.ok ? "✓" : "✕"}
                  </span>
                  <span>
                    {attempt.passed}/{attempt.total} tests · {attempt.language}
                  </span>
                  <small>
                    {new Date(attempt.at).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </small>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
