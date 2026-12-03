export type PlaygroundMode = "web" | "python" | "java" | "sql";

/** The three editing areas of the browser playground. */
export type WebTab = "html" | "css" | "js";

export type PlaygroundLanguage = {
  id: string;
  label: string;
  mode: PlaygroundMode;
  /** Token language passed to the highlighter. */
  editorLang: string;
  runnable: boolean;
  /** Where the code runs, shown next to the selector. */
  runtime: string;
  note: string;
};

export const playgroundLanguages: PlaygroundLanguage[] = [
  {
    id: "html",
    label: "HTML",
    mode: "web",
    editorLang: "html",
    runnable: true,
    runtime: "Sandboxed browser preview",
    note: "HTML, CSS and JavaScript are assembled into one page and rendered in a sandboxed frame.",
  },
  {
    id: "css",
    label: "CSS",
    mode: "web",
    editorLang: "css",
    runnable: true,
    runtime: "Sandboxed browser preview",
    note: "Styles apply to the HTML in the HTML tab and render in a sandboxed frame.",
  },
  {
    id: "javascript",
    label: "JavaScript",
    mode: "web",
    editorLang: "javascript",
    runnable: true,
    runtime: "Sandboxed browser preview",
    note: "The script runs inside the sandboxed frame; console output is sent back to this page.",
  },
  {
    id: "python",
    label: "Python",
    mode: "python",
    editorLang: "python",
    runnable: true,
    runtime: "Pyodide · CPython in a Web Worker",
    note: "A real Python interpreter runs in a worker in your browser. The first run downloads it once.",
  },
  {
    id: "java",
    label: "Java",
    mode: "java",
    editorLang: "java",
    runnable: false,
    runtime: "Not available",
    note: "Java needs a JVM. No secure in-browser runtime is bundled, so Java is not executed here.",
  },
  {
    id: "sql",
    label: "SQL",
    mode: "sql",
    editorLang: "sql",
    runnable: false,
    runtime: "Not available",
    note: "SQL needs a database engine. None is connected, so queries are not executed here.",
  },
];

export type WebFiles = { html: string; css: string; js: string };

export type PlaygroundExample = {
  id: string;
  title: string;
  blurb: string;
  /** Which tab opens first, for browser examples. */
  tab?: WebTab;
  web?: WebFiles;
  code?: string;
};

const BASE_CSS = `body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 24px;
  color: #16202c;
  background: #fbf9f4;
}

h1 { font-size: 26px; margin: 0 0 12px; }
p  { margin: 0 0 10px; }`;

export const webExamples: PlaygroundExample[] = [
  {
    id: "hello-world",
    title: "Hello world",
    blurb: "A page, a style and one line of JavaScript.",
    tab: "html",
    web: {
      html: `<main class="card">
  <h1>Hello, CodeShelf</h1>
  <p>Change the name and press Run.</p>
  <p class="greeting" id="greeting"></p>
</main>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #fbf9f4;
  color: #16202c;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

.card {
  padding: 32px 36px;
  border: 1px solid #e4e1d8;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 14px 34px -24px rgba(17, 22, 29, 0.5);
}

h1 { margin: 0 0 10px; font-size: 26px; }
.greeting { color: #4b45d6; font-weight: 600; }`,
      js: `const name = "learner";
document.getElementById("greeting").textContent =
  "Hello, " + name + "!";
console.log("Greeting rendered for", name);`,
    },
  },
  {
    id: "variables",
    title: "Variables",
    blurb: "let, const and how values are printed.",
    tab: "js",
    web: {
      html: `<h1>Variables</h1>
<ul id="list"></ul>`,
      css: BASE_CSS,
      js: `const course = "JavaScript";
let completed = 3;

completed = completed + 1;

const list = document.getElementById("list");
for (const item of [course, completed]) {
  const row = document.createElement("li");
  row.textContent = String(item);
  list.append(row);
}

console.log("course:", course);
console.log("completed:", completed);`,
    },
  },
  {
    id: "conditions",
    title: "Conditions",
    blurb: "Branch on a value with if, else if and else.",
    tab: "js",
    web: {
      html: `<h1>Grade checker</h1>
<p id="result"></p>`,
      css: BASE_CSS,
      js: `function grade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  return "Keep practising";
}

for (const score of [95, 84, 71, 60]) {
  console.log(score, "->", grade(score));
}

document.getElementById("result").textContent =
  "84 is a " + grade(84);`,
    },
  },
  {
    id: "loops",
    title: "Loops",
    blurb: "Repeat work with for and while.",
    tab: "js",
    web: {
      html: `<h1>Loops</h1>
<ol id="squares"></ol>`,
      css: BASE_CSS,
      js: `const squares = document.getElementById("squares");

for (let n = 1; n <= 5; n++) {
  const row = document.createElement("li");
  row.textContent = n + " squared is " + n * n;
  squares.append(row);
}

let countdown = 3;
while (countdown > 0) {
  console.log("countdown", countdown);
  countdown--;
}
console.log("liftoff");`,
    },
  },
  {
    id: "functions",
    title: "Functions",
    blurb: "Parameters, return values and default arguments.",
    tab: "js",
    web: {
      html: `<h1>Functions</h1>
<p id="total"></p>`,
      css: BASE_CSS,
      js: `function subtotal(price, quantity = 1) {
  return price * quantity;
}

function withTax(amount, rate = 0.2) {
  return amount * (1 + rate);
}

const total = withTax(subtotal(12.5, 2));
console.log("total", total.toFixed(2));

document.getElementById("total").textContent =
  "Two items with tax: " + total.toFixed(2);`,
    },
  },
  {
    id: "arrays-objects",
    title: "Arrays and objects",
    blurb: "Store records in objects, then map and filter them.",
    tab: "js",
    web: {
      html: `<h1>Course list</h1>
<ul id="courses"></ul>`,
      css: BASE_CSS,
      js: `const courses = [
  { title: "Python", lessons: 10 },
  { title: "SQL", lessons: 4 },
  { title: "React", lessons: 4 },
];

const short = courses.filter((course) => course.lessons <= 5);
const names = short.map((course) => course.title);

const list = document.getElementById("courses");
for (const name of names) {
  const row = document.createElement("li");
  row.textContent = name;
  list.append(row);
}

console.log("short courses:", names.join(", "));`,
    },
  },
  {
    id: "dom",
    title: "DOM manipulation",
    blurb: "Read input, update the page and handle an event.",
    tab: "js",
    web: {
      html: `<h1>Colour picker</h1>
<label for="colour">Pick a colour</label>
<input id="colour" type="color" value="#4b45d6" />
<p id="status">The swatch below follows the input.</p>
<div id="swatch"></div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fbf9f4;
  color: #16202c;
}
#swatch {
  margin-top: 16px;
  width: 160px;
  height: 90px;
  border-radius: 12px;
  background: #4b45d6;
  transition: background 0.2s ease;
}`,
      js: `const input = document.getElementById("colour");
const swatch = document.getElementById("swatch");
const status = document.getElementById("status");

input.addEventListener("input", () => {
  swatch.style.background = input.value;
  status.textContent = "Previewing " + input.value;
  console.log("changed to", input.value);
});

swatch.style.background = input.value;`,
    },
  },
  {
    id: "calculator",
    title: "Simple calculator",
    blurb: "A working form with buttons and live output.",
    tab: "js",
    web: {
      html: `<h1>Calculator</h1>
<form id="calc">
  <label>First number <input id="a" type="number" value="12" /></label>
  <label>Second number <input id="b" type="number" value="4" /></label>
  <label>Operation
    <select id="op">
      <option value="add">+</option>
      <option value="subtract">−</option>
      <option value="multiply">×</option>
      <option value="divide">÷</option>
    </select>
  </label>
  <button type="submit">Calculate</button>
</form>
<p class="result" id="result"></p>`,
      css: `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fbf9f4;
  color: #16202c;
}
form { display: grid; gap: 10px; max-width: 280px; }
label { display: grid; gap: 4px; font-size: 14px; }
input, select, button {
  font: inherit;
  padding: 7px 9px;
  border: 1px solid #d6d2c7;
  border-radius: 8px;
}
button { background: #11161d; color: #fff; cursor: pointer; }
.result { margin-top: 18px; font-size: 20px; font-weight: 600; }`,
      js: `const form = document.getElementById("calc");
const result = document.getElementById("result");

const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b === 0 ? "Cannot divide by zero" : a / b),
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  const op = document.getElementById("op").value;
  const value = operations[op](a, b);
  result.textContent = "= " + value;
  console.log(a, op, b, "=", value);
});`,
    },
  },
  {
    id: "css-layout",
    title: "CSS layout",
    blurb: "Grid, spacing and a responsive card row.",
    tab: "css",
    web: {
      html: `<header class="page-head">
  <p class="eyebrow">Layout</p>
  <h1>Grid and spacing</h1>
  <p>Resize the preview to see the cards reflow.</p>
</header>
<section class="cards">
  <article><h2>One</h2><p>Each card sizes itself.</p></article>
  <article><h2>Two</h2><p>Gaps come from the grid.</p></article>
  <article><h2>Three</h2><p>No media query needed.</p></article>
</section>`,
      css: `body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #fbf9f4;
  color: #16202c;
}
.page-head { max-width: 620px; margin: 0 0 22px; }
.eyebrow {
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #4b45d6;
}
h1 { margin: 0 0 8px; font-size: 28px; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
}
article {
  padding: 18px;
  border: 1px solid #e4e1d8;
  border-radius: 14px;
  background: #fff;
}
article h2 { margin: 0 0 6px; font-size: 17px; }
article p { margin: 0; color: #69737f; font-size: 14px; }`,
      js: `console.log("Layout rendered");`,
    },
  },
  {
    id: "basic-webpage",
    title: "Basic webpage",
    blurb: "A semantic page with a header, cards and a footer.",
    tab: "html",
    web: {
      html: `<header class="hero">
  <p class="eyebrow">CodeShelf</p>
  <h1>Learn to Code. Build Real Skills.</h1>
  <p>Semantic HTML first, then the CSS grid below.</p>
</header>

<main class="grid">
  <article>
    <h2>Python</h2>
    <p>Scripts, data and backend services.</p>
  </article>
  <article>
    <h2>SQL</h2>
    <p>Queries, joins and schema design.</p>
  </article>
  <article>
    <h2>Docker</h2>
    <p>Images, compose files and deploys.</p>
  </article>
</main>

<footer>Built in the CodeShelf playground.</footer>`,
      css: `body {
  margin: 0;
  padding: 0;
  font-family: system-ui, sans-serif;
  background: #fbf9f4;
  color: #16202c;
  line-height: 1.6;
}
.hero { padding: 48px 28px 24px; max-width: 760px; margin: 0 auto; }
.eyebrow {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #4b45d6;
  margin: 0 0 10px;
}
.hero h1 { font-size: 32px; margin: 0 0 12px; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 14px;
  padding: 24px 28px 48px;
  max-width: 760px;
  margin: 0 auto;
}
article {
  background: #fff;
  border: 1px solid #e4e1d8;
  border-radius: 14px;
  padding: 18px;
}
article h2 { margin: 0 0 8px; font-size: 18px; }
footer { padding: 20px 28px; border-top: 1px solid #e4e1d8; font-size: 13px; color: #69737f; }`,
      js: `console.log("Semantic page loaded");`,
    },
  },
];

const pythonExamples: PlaygroundExample[] = [
  {
    id: "py-hello",
    title: "Hello world",
    blurb: "Print text and read a value back.",
    code: `name = "learner"
print(f"Hello, {name}!")

for step in range(1, 4):
    print("step", step)`,
  },
  {
    id: "py-variables",
    title: "Variables and types",
    blurb: "Numbers, strings, lists and f-strings.",
    code: `course = "Python"
lessons = 10
hours = 3.5

print(type(course).__name__, course)
print(type(lessons).__name__, lessons)
print(type(hours).__name__, hours)

topics = ["syntax", "collections", "files"]
print("topics:", ", ".join(topics))
print(f"{lessons} lessons take about {hours} hours")`,
  },
  {
    id: "py-conditions",
    title: "Conditions",
    blurb: "if, elif and else with comparisons.",
    code: `def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    return "Keep practising"

for score in [95, 84, 71]:
    print(score, "->", grade(score))

if "Python" in ["Python", "SQL"]:
    print("Python is on the shelf")`,
  },
  {
    id: "py-loops",
    title: "Loops",
    blurb: "for over a range and while with a condition.",
    code: `squares = []
for n in range(1, 6):
    squares.append(n * n)
print("squares:", squares)

total = 0
number = 1
while number <= 5:
    total += number
    number += 1
print("sum 1..5 =", total)`,
  },
  {
    id: "py-functions",
    title: "Functions",
    blurb: "Parameters, defaults and return values.",
    code: `def subtotal(price, quantity=1):
    return price * quantity

def with_tax(amount, rate=0.2):
    return amount * (1 + rate)

print(subtotal(12.5, 2))
print(round(with_tax(subtotal(12.5, 2)), 2))

def describe(*items, label="items"):
    print(f"{label}: {len(items)}")

describe("a", "b", "c")`,
  },
  {
    id: "py-collections",
    title: "Lists and dictionaries",
    blurb: "Store records, filter them and look values up.",
    code: `courses = [
    {"title": "Python", "lessons": 10},
    {"title": "SQL", "lessons": 4},
    {"title": "React", "lessons": 4},
]

short = [course["title"] for course in courses if course["lessons"] <= 5]
print("short:", short)

counts = {}
for course in courses:
    counts[course["title"]] = course["lessons"]
print(counts)`,
  },
  {
    id: "py-calculator",
    title: "Simple calculator",
    blurb: "A function per operation and a result table.",
    code: `def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        return "Cannot divide by zero"
    return a / b

operations = {"add": add, "divide": divide}

for name, fn in operations.items():
    print(name, "->", fn(12, 4))

print("divide by zero ->", divide(5, 0))`,
  },
  {
    id: "py-classes",
    title: "Classes",
    blurb: "A small class with state and behaviour.",
    code: `class Progress:
    def __init__(self, total):
        self.total = total
        self.done = 0

    def complete(self):
        if self.done < self.total:
            self.done += 1
        return self.percent()

    def percent(self):
        return round(self.done / self.total * 100)

tracker = Progress(4)
print(tracker.percent())
print(tracker.complete())
print(tracker.complete())`,
  },
];

const javaExamples: PlaygroundExample[] = [
  {
    id: "java-hello",
    title: "Hello world",
    blurb: "A class, a main method and console output.",
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, CodeShelf");
    }
}`,
  },
  {
    id: "java-variables",
    title: "Variables and types",
    blurb: "Primitive types, strings and formatted output.",
    code: `public class Main {
    public static void main(String[] args) {
        int lessons = 10;
        double hours = 3.5;
        String course = "Java";

        System.out.println(course + ": " + lessons + " lessons");
        System.out.printf("%.1f hours of material%n", hours);
    }
}`,
  },
  {
    id: "java-loops",
    title: "Loops",
    blurb: "for and while with a running total.",
    code: `public class Main {
    public static void main(String[] args) {
        for (int n = 1; n <= 5; n++) {
            System.out.println(n + " squared is " + (n * n));
        }

        int total = 0;
        int number = 1;
        while (number <= 5) {
            total += number;
            number++;
        }
        System.out.println("sum = " + total);
    }
}`,
  },
  {
    id: "java-classes",
    title: "Classes and objects",
    blurb: "Fields, a constructor and a method.",
    code: `public class Main {
    static class Progress {
        private final int total;
        private int done;

        Progress(int total) {
            this.total = total;
        }

        int complete() {
            if (done < total) done++;
            return done * 100 / total;
        }
    }

    public static void main(String[] args) {
        Progress tracker = new Progress(4);
        System.out.println(tracker.complete() + "%");
        System.out.println(tracker.complete() + "%");
    }
}`,
  },
];

const sqlExamples: PlaygroundExample[] = [
  {
    id: "sql-select",
    title: "Select rows",
    blurb: "Columns, ordering and a row limit.",
    code: `-- courses(id, slug, title, level, lessons, category)
SELECT title, level, lessons
FROM courses
ORDER BY lessons DESC
LIMIT 5;`,
  },
  {
    id: "sql-filter",
    title: "Filter and aggregate",
    blurb: "WHERE, GROUP BY and COUNT.",
    code: `-- courses(id, slug, title, level, lessons, category)
SELECT category, COUNT(*) AS course_count
FROM courses
WHERE level = 'Beginner'
GROUP BY category
ORDER BY course_count DESC;`,
  },
  {
    id: "sql-joins",
    title: "Join tables",
    blurb: "Connect a course to its lessons.",
    code: `-- courses(id, slug, title) and lessons(id, course_id, title, position)
SELECT c.title AS course, l.title AS lesson
FROM courses AS c
JOIN lessons AS l ON l.course_id = c.id
WHERE c.slug = 'python'
ORDER BY l.position;`,
  },
  {
    id: "sql-schema",
    title: "Create a table",
    blurb: "A primary key, a unique constraint and defaults.",
    code: `CREATE TABLE bookmarks (
  id INTEGER PRIMARY KEY,
  course_slug TEXT NOT NULL,
  lesson_slug TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (course_slug, lesson_slug)
);`,
  },
];

const codeExamples: Record<"python" | "java" | "sql", PlaygroundExample[]> = {
  python: pythonExamples,
  java: javaExamples,
  sql: sqlExamples,
};

export function findLanguage(id: string | null | undefined) {
  return playgroundLanguages.find((language) => language.id === id);
}

/** Examples for a language id; the three browser languages share one set. */
export function examplesFor(languageId: string): PlaygroundExample[] {
  const language = findLanguage(languageId);
  if (!language) return webExamples;
  if (language.mode === "web") return webExamples;
  return codeExamples[language.mode];
}

export function defaultExample(languageId: string): PlaygroundExample {
  const list = examplesFor(languageId);
  // The HTML tab opens on a page, the CSS tab on a stylesheet.
  if (languageId === "html" || languageId === "css") {
    return list.find((example) => example.tab === languageId) ?? list[0];
  }
  return list[0];
}

const EMPTY_WEB: WebFiles = { html: "", css: "", js: "" };

export const fileNames: Record<WebTab, string> = {
  html: "index.html",
  css: "styles.css",
  js: "script.js",
};

export const tabLanguages: Record<WebTab, string> = {
  html: "html",
  css: "css",
  js: "javascript",
};

export type Draft = {
  /** "" marks code that did not come from a named example. */
  exampleId: string;
  tab: WebTab;
  web: WebFiles;
  code: string;
};

export function draftForExample(
  languageId: string,
  exampleId: string,
): Draft | null {
  const example = examplesFor(languageId).find((item) => item.id === exampleId);
  if (!example) return null;
  return {
    exampleId: example.id,
    tab: example.tab ?? "html",
    web: example.web ?? EMPTY_WEB,
    code: example.code ?? "",
  };
}

export function defaultDraft(languageId: string): Draft {
  const example = defaultExample(languageId);
  const draft = draftForExample(languageId, example.id) ?? {
    exampleId: "",
    tab: "html" as WebTab,
    web: EMPTY_WEB,
    code: "",
  };
  // Choosing JavaScript should land in the script, not on the markup.
  if (languageId === "javascript") draft.tab = "js";
  return draft;
}

const JS_SCAFFOLD = `<h1>JavaScript</h1>
<p>Add the HTML your script expects in the HTML tab.</p>`;

const CSS_SCAFFOLD = `<main class="demo">
  <h1>Style this page</h1>
  <p>This markup is here so your CSS has something to work on.</p>
  <button type="button">A button</button>
</main>`;

/** Build a draft from a lesson snippet opened in the playground. */
export function draftFromSnippet(languageId: string, code: string): Draft {
  if (languageId === "html") {
    return {
      exampleId: "",
      tab: "html",
      web: { html: code, css: "", js: "" },
      code: "",
    };
  }
  if (languageId === "css") {
    return {
      exampleId: "",
      tab: "css",
      web: { html: CSS_SCAFFOLD, css: code, js: "" },
      code: "",
    };
  }
  if (languageId === "javascript") {
    return {
      exampleId: "",
      tab: "js",
      web: { html: JS_SCAFFOLD, css: "", js: code },
      code: "",
    };
  }
  return { exampleId: "", tab: "html", web: EMPTY_WEB, code };
}

/**
 * Lesson code fences that can be opened in the playground. Java and SQL are
 * deliberately absent: they open but cannot run, and a half-working button is
 * worse than none.
 */
const SNIPPET_LANGUAGES: Record<string, string> = {
  python: "python",
  py: "python",
  python3: "python",
  javascript: "javascript",
  js: "javascript",
  html: "html",
  css: "css",
};

export function snippetLanguage(lang: string): string | null {
  return SNIPPET_LANGUAGES[lang.toLowerCase()] ?? null;
}

/**
 * Links use the fragment, not the query string: browsers never send it to the
 * server, so a lesson snippet stays in the browser when it is opened.
 */
export function playgroundHref(languageId: string, code = ""): string {
  const params = new URLSearchParams({ lang: languageId });
  if (code) params.set("code", code);
  return `/playground#${params.toString()}`;
}
