/**
 * Builds the document shown in the playground preview and used by lesson
 * "Run" buttons. The document is always rendered in an iframe without
 * `allow-same-origin`, so it gets an opaque origin: no cookies, no storage and
 * no access to the CodeShelf page that contains it.
 */

export const SANDBOX_CHANNEL = "codeshelf-sandbox";

export type SandboxLevel = "log" | "info" | "warn" | "error";

export type SandboxMessage = {
  channel: string;
  level: SandboxLevel;
  text: string;
};

/** Minimal page defaults so fragments and snippets are readable. */
const BASE_CSS = `*, *::before, *::after { box-sizing: border-box; }
html { color-scheme: light; }
body {
  margin: 0;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 1.55;
  color: #16202c;
  background: #ffffff;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; }`;

/**
 * Console bridge. It runs before the user's script, forwards console calls and
 * uncaught errors to the parent with a channel marker, and never touches the
 * parent document itself.
 */
const BRIDGE = `(function () {
  var channel = "${SANDBOX_CHANNEL}";
  function format(value) {
    if (typeof value === "string") return value;
    if (value instanceof Error) return value.name + ": " + value.message;
    if (typeof value === "undefined") return "undefined";
    if (typeof value === "function") return String(value);
    try { return JSON.stringify(value); } catch (error) { return String(value); }
  }
  function send(level, args) {
    var text = Array.prototype.slice.call(args).map(format).join(" ");
    try {
      parent.postMessage({ channel: channel, level: level, text: text }, "*");
    } catch (error) {}
  }
  ["log", "info", "warn", "error"].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      send(level, arguments);
      if (original) original.apply(console, arguments);
    };
  });
  window.addEventListener("error", function (event) {
    if (!event.message) return;
    send("error", [event.message]);
  });
  window.addEventListener("unhandledrejection", function (event) {
    send("error", ["Unhandled rejection: " + format(event.reason)]);
  });
})();`;

export function buildSandboxDocument({
  html,
  css,
  js,
}: {
  html: string;
  css: string;
  js: string;
}): string {
  // A literal closing tag inside a string would end the element early; the
  // escaped slash keeps the token intact for the parser.
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  const safeJs = js.replace(/<\/script/gi, "<\\/script");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
${BASE_CSS}
</style>
<style>
${safeCss}
</style>
</head>
<body>
${html}
<script>
${BRIDGE}
</script>
<script>
${safeJs}
</script>
</body>
</html>`;
}

/**
 * Builds a document from a complete page (an exercise starter) and optionally
 * appends a harness script to it. A fragment is wrapped in a minimal document.
 * Used for previews and for DOM assertions, never with `allow-same-origin`.
 */
export function buildTestDocument({
  html,
  script = "",
}: {
  html: string;
  script?: string;
}): string {
  const safeScript = script.replace(/<\/script/gi, "<\\/script");
  const tag = safeScript ? `<script>${safeScript}</script>` : "";
  const isDocument = /<html[\s>]/i.test(html) || /<!doctype/i.test(html);

  if (isDocument) {
    if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, `${tag}</body>`);
    return `${html}${tag}`;
  }

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body>
${html}
${tag}
</body>
</html>`;
}

export function isSandboxMessage(value: unknown): value is SandboxMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Partial<SandboxMessage>;
  return (
    message.channel === SANDBOX_CHANNEL &&
    typeof message.text === "string" &&
    (message.level === "log" ||
      message.level === "info" ||
      message.level === "warn" ||
      message.level === "error")
  );
}
