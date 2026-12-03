"use client";

import type { DomCheck, TestCase } from "@/lib/exercises";
import { runPython } from "@/lib/pyodide";
import { buildTestDocument } from "@/lib/sandbox";

export type TestOutcome = {
  label: string;
  ok: boolean;
  expected?: unknown;
  received?: unknown;
  message?: string;
};

export type RunResult = {
  outcomes: TestOutcome[];
  stdout: string;
  stderr: string;
  logs: string[];
  timedOut: boolean;
  error?: string;
};

const EXERCISE_CHANNEL = "codeshelf-exercise";
const RESULT_MARKER = "<<CS_RESULTS>>";
const TEST_TIMEOUT_MS = 8000;

/** Compare JSON-shaped values, treating 2 and 2.0 as the same answer. */
export function sameValue(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < 1e-9;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => sameValue(item, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const left = a as Record<string, unknown>;
    const right = b as Record<string, unknown>;
    const keys = Object.keys(left);
    if (keys.length !== Object.keys(right).length) return false;
    return keys.every((key) => sameValue(left[key], right[key]));
  }
  return a === b;
}

function outcomeFor(
  test: TestCase,
  result: { ok: boolean; value?: unknown; error?: string } | undefined,
): TestOutcome {
  if (!result) {
    return {
      label: test.label,
      ok: false,
      expected: test.expected,
      message: "The test did not produce a result.",
    };
  }
  if (!result.ok) {
    return {
      label: test.label,
      ok: false,
      expected: test.expected,
      message: result.error ?? "The function raised an error.",
    };
  }
  const ok = sameValue(result.value, test.expected);
  return {
    label: test.label,
    ok,
    expected: test.expected,
    received: result.value,
    message: ok
      ? undefined
      : `Expected ${JSON.stringify(test.expected)}, got ${JSON.stringify(
          result.value,
        )}.`,
  };
}

/* ---------------- Python: one program plus a test harness ---------------- */

function pythonHarness(functionName: string, tests: TestCase[]): string {
  const payload = tests.map((test) => ({
    label: test.label,
    args: JSON.stringify(test.args),
  }));

  return `
import json as __cs_json
__cs_payload = __cs_json.loads(${JSON.stringify(JSON.stringify(payload))})
__cs_name = ${JSON.stringify(functionName)}
__cs_fn = globals().get(__cs_name)
if not callable(__cs_fn):
    print("${RESULT_MARKER}" + __cs_json.dumps([
        {"ok": False, "error": "Define a function named " + __cs_name + "()."}
        for _ in __cs_payload
    ]))
else:
    __cs_results = []
    for __cs_case in __cs_payload:
        try:
            __cs_args = __cs_json.loads(__cs_case["args"])
            __cs_value = __cs_fn(*__cs_args)
            __cs_results.append({"ok": True, "value": __cs_value})
        except Exception as __cs_error:
            __cs_results.append({
                "ok": False,
                "error": type(__cs_error).__name__ + ": " + str(__cs_error),
            })
    print("${RESULT_MARKER}" + __cs_json.dumps(__cs_results, default=str))
`;
}

export async function runPythonExercise({
  code,
  functionName,
  tests,
}: {
  code: string;
  functionName: string;
  tests: TestCase[];
}): Promise<RunResult> {
  const result = await runPython(`${code}\n\n${pythonHarness(functionName, tests)}`);

  const stdoutLines = result.stdout.split("\n");
  const marker = stdoutLines.find((line) => line.startsWith(RESULT_MARKER));
  const stdout = stdoutLines
    .filter((line) => !line.startsWith(RESULT_MARKER))
    .join("\n")
    .trim();

  let parsed: { ok: boolean; value?: unknown; error?: string }[] = [];
  if (marker) {
    try {
      parsed = JSON.parse(marker.slice(RESULT_MARKER.length)) as typeof parsed;
    } catch {
      parsed = [];
    }
  }

  const outcomes = tests.map((test, index) =>
    marker
      ? outcomeFor(test, parsed[index])
      : {
          label: test.label,
          ok: false,
          expected: test.expected,
          message:
            result.stopped === "timeout"
              ? "Stopped after 20 seconds — check for an endless loop."
              : result.stderr.split("\n").filter(Boolean).slice(-1)[0] ??
                "The program did not finish, so the tests could not run.",
        },
  );

  return {
    outcomes,
    stdout,
    stderr: result.stderr.trim(),
    logs: [],
    timedOut: result.stopped === "timeout",
    error: result.stopped === "user" ? "Run stopped." : undefined,
  };
}

/* ---------------- JavaScript: sandboxed frame ---------------- */

type FrameReply = {
  channel: string;
  id?: string;
  results?: { ok: boolean; value?: unknown; error?: string }[];
  logs?: string[];
  loadError?: string;
};

function runInFrame(documentHtml: string, timeoutMs: number): Promise<FrameReply | "timeout"> {
  return new Promise((resolve) => {
    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.setAttribute("title", "Sandboxed test runner");
    iframe.style.cssText =
      "position:fixed;left:-9999px;top:0;width:320px;height:240px;opacity:0;pointer-events:none;border:0";
    iframe.srcdoc = documentHtml;

    let settled = false;
    const finish = (value: FrameReply | "timeout") => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      iframe.remove();
      resolve(value);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      const data = event.data as FrameReply | null;
      if (!data || data.channel !== EXERCISE_CHANNEL) return;
      finish(data);
    };
    const timer = window.setTimeout(() => finish("timeout"), timeoutMs);
    window.addEventListener("message", onMessage);
    document.body.appendChild(iframe);
  });
}

const JS_BRIDGE = `(function () {
  window.__csLogs = [];
  window.__csLoadError = null;
  var levels = ["log", "info", "warn", "error"];
  levels.forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      try {
        window.__csLogs.push(
          "[" + level + "] " +
            Array.prototype.slice
              .call(arguments)
              .map(function (value) {
                if (typeof value === "string") return value;
                try { return JSON.stringify(value); } catch (error) { return String(value); }
              })
              .join(" ")
        );
      } catch (error) {}
      if (original) original.apply(console, arguments);
    };
  });
  window.addEventListener("error", function (event) {
    window.__csLoadError = event.message || "Script error";
  });
})();`;

function jsHarness(functionName: string, tests: TestCase[]): string {
  const payload = tests.map((test) => ({ label: test.label, args: test.args }));
  return `(function () {
  var channel = ${JSON.stringify(EXERCISE_CHANNEL)};
  var id = ${JSON.stringify("__RUN_ID__")};
  var tests = ${JSON.stringify(payload)};
  var name = ${JSON.stringify(functionName)};
  function plain(value) {
    if (typeof value === "undefined") return null;
    try { return JSON.parse(JSON.stringify(value)); } catch (error) { return String(value); }
  }
  function post(results) {
    try {
      parent.postMessage({
        channel: channel,
        id: id,
        results: results,
        logs: window.__csLogs || [],
        loadError: window.__csLoadError || null
      }, "*");
    } catch (error) {}
  }
  if (!tests.length) {
    post([]);
    return;
  }
  var fn = null;
  try { fn = eval(name); } catch (error) { fn = null; }
  if (typeof fn !== "function") {
    post(tests.map(function () {
      return { ok: false, error: "Define a function named " + name + "()." };
    }));
    return;
  }
  var results = [];
  for (var i = 0; i < tests.length; i++) {
    try {
      var value = fn.apply(null, tests[i].args);
      results.push({ ok: true, value: plain(value) });
    } catch (error) {
      results.push({
        ok: false,
        error: (error && error.name ? error.name + ": " + error.message : String(error))
      });
    }
  }
  post(results);
})();`;
}

function escapeScript(code: string): string {
  return code.replace(/<\/script/gi, "<\\/script");
}

export async function runJavaScriptExercise({
  code,
  functionName,
  tests,
}: {
  code: string;
  functionName: string;
  tests: TestCase[];
}): Promise<RunResult> {
  const runId = `cs-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const harness = jsHarness(functionName, tests).replace(
    /"__RUN_ID__"/g,
    JSON.stringify(runId),
  );
  const documentHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /></head>
<body>
<script>${JS_BRIDGE}</script>
<script>${escapeScript(code)}</script>
<script>${escapeScript(harness)}</script>
</body></html>`;

  const reply = await runInFrame(documentHtml, TEST_TIMEOUT_MS);

  if (reply === "timeout") {
    return {
      outcomes: tests.map((test) => ({
        label: test.label,
        ok: false,
        expected: test.expected,
        message: "Timed out after 8 seconds — check for an endless loop.",
      })),
      stdout: "",
      stderr: "",
      logs: [],
      timedOut: true,
    };
  }

  const logs = reply.logs ?? [];
  return {
    outcomes: tests.map((test, index) => outcomeFor(test, reply.results?.[index])),
    stdout: logs.filter((line) => line.startsWith("[log]") || line.startsWith("[info]")).join("\n"),
    stderr: logs.filter((line) => line.startsWith("[error]") || line.startsWith("[warn]")).join("\n"),
    logs,
    timedOut: false,
    error: reply.loadError ?? undefined,
  };
}

/* ---------------- HTML / CSS: DOM and computed-style checks ---------------- */

export async function runDomExercise({
  html,
  checks,
}: {
  html: string;
  checks: DomCheck[];
}): Promise<RunResult> {
  const runId = `cs-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const harness = `(function () {
  var channel = ${JSON.stringify(EXERCISE_CHANNEL)};
  var id = ${JSON.stringify("__RUN_ID__")};
  var checks = ${JSON.stringify(checks.map((check) => check.expression))};
  function runChecks() {
    var results = checks.map(function (expression) {
      try {
        var value = new Function("return (" + expression + ");")();
        return { ok: Boolean(value), value: String(value) };
      } catch (error) {
        return { ok: false, error: (error && error.message) || String(error) };
      }
    });
    try {
      parent.postMessage({ channel: channel, id: id, results: results, logs: [] }, "*");
    } catch (error) {}
  }
  // Geometry checks need a laid-out viewport, so wait for load. A timer is
  // used instead of requestAnimationFrame because off-screen frames throttle it.
  function schedule() {
    setTimeout(runChecks, 50);
  }
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule);
})();`.replace(/"__RUN_ID__"/g, JSON.stringify(runId));

  const documentHtml = buildTestDocument({ html, script: harness });
  const reply = await runInFrame(documentHtml, 5000);

  if (reply === "timeout") {
    return {
      outcomes: checks.map((check) => ({
        label: check.label,
        ok: false,
        message: "The preview did not report back in time.",
      })),
      stdout: "",
      stderr: "",
      logs: [],
      timedOut: true,
    };
  }

  return {
    outcomes: checks.map((check, index) => {
      const result = reply.results?.[index];
      return {
        label: check.label,
        ok: Boolean(result?.ok),
        expected: check.expectation,
        message: result?.ok
          ? undefined
          : result?.error ?? `Expected: ${check.expectation}`,
      };
    }),
    stdout: "",
    stderr: "",
    logs: [],
    timedOut: false,
  };
}
