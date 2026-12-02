import React from "react";

type LangSpec = {
  keywords: string[];
  /** Source of the line-comment pattern, e.g. `#.*$`. */
  comment: string;
};

const PYTHON = [
  "and", "as", "assert", "async", "await", "break", "class", "continue", "def",
  "del", "elif", "else", "except", "False", "finally", "for", "from", "global",
  "if", "import", "in", "is", "lambda", "None", "nonlocal", "not", "or", "pass",
  "raise", "return", "True", "try", "while", "with", "yield", "self",
];

const JAVASCRIPT = [
  "async", "await", "break", "case", "catch", "class", "const", "continue",
  "default", "delete", "do", "else", "export", "extends", "false", "finally",
  "for", "from", "function", "if", "import", "in", "instanceof", "let", "new",
  "null", "of", "return", "static", "super", "switch", "this", "throw", "true",
  "try", "typeof", "undefined", "var", "void", "while", "yield", "interface",
  "type", "enum", "implements", "readonly", "public", "private", "protected",
  "keyof", "as", "satisfies", "declare",
];

const BASH = [
  "case", "do", "done", "echo", "elif", "else", "esac", "exit", "export", "fi",
  "for", "function", "if", "in", "local", "printf", "read", "return", "set",
  "then", "until", "while",
];

const SQL = [
  "ALTER", "AND", "AS", "ASC", "BEGIN", "BETWEEN", "BY", "CASE", "COMMIT",
  "CREATE", "DELETE", "DESC", "DISTINCT", "DROP", "ELSE", "END", "EXISTS",
  "FROM", "GROUP", "HAVING", "IN", "INDEX", "INNER", "INSERT", "INTO", "IS",
  "JOIN", "LEFT", "LIKE", "LIMIT", "NOT", "NULL", "ON", "OR", "ORDER", "OUTER",
  "PRIMARY", "REFERENCES", "RIGHT", "ROLLBACK", "SELECT", "SET", "TABLE",
  "THEN", "UNION", "UNIQUE", "UPDATE", "VALUES", "WHEN", "WHERE", "WITH",
];

const CLike = [
  "abstract", "as", "async", "await", "boolean", "break", "case", "catch",
  "char", "class", "const", "continue", "default", "do", "double", "else",
  "enum", "extends", "false", "final", "finally", "float", "for", "fun", "func",
  "function", "if", "implements", "import", "in", "int", "interface", "let",
  "long", "match", "mod", "mut", "namespace", "new", "nil", "null", "package",
  "private", "protected", "pub", "public", "readonly", "return", "self", "static",
  "struct", "super", "switch", "this", "throw", "throws", "trait", "true", "try",
  "type", "typeof", "use", "var", "void", "while", "yield",
];

const SPECS: Record<string, LangSpec> = {
  python: { keywords: PYTHON, comment: "#.*$" },
  py: { keywords: PYTHON, comment: "#.*$" },
  python3: { keywords: PYTHON, comment: "#.*$" },
  javascript: { keywords: JAVASCRIPT, comment: "//.*$" },
  js: { keywords: JAVASCRIPT, comment: "//.*$" },
  jsx: { keywords: JAVASCRIPT, comment: "//.*$" },
  typescript: { keywords: JAVASCRIPT, comment: "//.*$" },
  ts: { keywords: JAVASCRIPT, comment: "//.*$" },
  tsx: { keywords: JAVASCRIPT, comment: "//.*$" },
  bash: { keywords: BASH, comment: "#.*$" },
  sh: { keywords: BASH, comment: "#.*$" },
  shell: { keywords: BASH, comment: "#.*$" },
  console: { keywords: BASH, comment: "#.*$" },
  sql: { keywords: SQL, comment: "--.*$" },
  java: { keywords: CLike, comment: "//.*$" },
  c: { keywords: CLike, comment: "//.*$" },
  cpp: { keywords: CLike, comment: "//.*$" },
  "c++": { keywords: CLike, comment: "//.*$" },
  csharp: { keywords: CLike, comment: "//.*$" },
  cs: { keywords: CLike, comment: "//.*$" },
  go: { keywords: CLike, comment: "//.*$" },
  rust: { keywords: CLike, comment: "//.*$" },
  kotlin: { keywords: CLike, comment: "//.*$" },
  swift: { keywords: CLike, comment: "//.*$" },
  php: { keywords: CLike, comment: "//.*$" },
  ruby: { keywords: CLike, comment: "#.*$" },
};

type Compiled = {
  keywords: Set<string>;
  tokens: RegExp;
};

const compiled = new Map<string, Compiled | null>();

function compile(lang: string): Compiled | null {
  if (compiled.has(lang)) return compiled.get(lang) ?? null;
  const spec = SPECS[lang];
  if (!spec) {
    compiled.set(lang, null);
    return null;
  }
  const value: Compiled = {
    keywords: new Set(spec.keywords),
    tokens: new RegExp(
      `("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|(${spec.comment})|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Za-z_][A-Za-z0-9_]*)\\b`,
      "g",
    ),
  };
  compiled.set(lang, value);
  return value;
}

/** Languages with a highlighting spec; anything else renders as plain code. */
export function isHighlighted(lang: string): boolean {
  return Boolean(compile(lang.toLowerCase()));
}

/**
 * One line of coloured code. Tokenising line by line keeps the rendered text
 * byte-for-byte identical to the snippet and handles long examples without
 * pulling in a parser.
 */
export function highlightLine(line: string, lang: string): React.ReactNode {
  const spec = compile(lang.toLowerCase());
  if (!spec) return line;
  if (!line) return "\u00a0";

  const trimmed = line.trimStart();
  if (
    (lang.toLowerCase() === "python" || lang.toLowerCase() === "py") &&
    (trimmed.startsWith('"""') || trimmed.startsWith("'''"))
  ) {
    return <span className="tok-string">{line}</span>;
  }

  const nodes: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  spec.tokens.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = spec.tokens.exec(line)) !== null) {
    if (match.index > last) {
      nodes.push(line.slice(last, match.index));
    }
    const text = match[0];
    const className = match[1]
      ? "tok-string"
      : match[2]
        ? "tok-comment"
        : match[3]
          ? "tok-number"
          : spec.keywords.has(text) || spec.keywords.has(text.toUpperCase())
            ? "tok-keyword"
            : "";
    nodes.push(
      className ? (
        <span key={key++} className={className}>
          {text}
        </span>
      ) : (
        text
      ),
    );
    last = match.index + text.length;
  }

  if (last < line.length) nodes.push(line.slice(last));
  return nodes.length ? nodes : "\u00a0";
}
