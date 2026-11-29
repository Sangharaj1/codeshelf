import type { Course } from "@/lib/types";

export const javascript: Course = {
  slug: "javascript",
  title: "JavaScript",
  glyph: "js",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "The language of the web. Runs in every browser and, through Node.js, on the server.",
  description:
    "JavaScript is unavoidable if you build for the web, and it is far more pleasant than its reputation when you understand its type system, closures and async model. This course covers the language itself, from values to promises, with the browser as the playground.",
  tags: ["web", "frontend", "node", "async"],
  outcomes: [
    "Read and write modern ES2023+ JavaScript confidently",
    "Explain scope, closures and the difference between let and const",
    "Transform data with map, filter and reduce",
    "Use promises and async/await for real asynchronous work",
  ],
  lessons: [
    {
      slug: "running-javascript",
      title: "Running JavaScript",
      minutes: 11,
      summary: "Three places to execute code, and what each one is good for.",
      content: `JavaScript is a dynamically typed, prototype-based language standardised as ECMAScript. It runs in browsers, on servers via Node.js, and in many other embedders.

## Three ways to run it

1. **Browser console** — open DevTools (F12) and type. Great for poking at the DOM.
2. **An HTML page** — \`<script src="app.js" type="module"></script>\`.
3. **Node.js** — \`node app.js\` in a terminal.

~~~javascript
// app.js
const numbers = [1, 2, 3];
const doubled = numbers.map((n) => n * 2);
console.log(doubled); // [2, 4, 6]
~~~

## Values and types

The primitive types are \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`undefined\`, \`null\` and \`symbol\`. Everything else — objects, arrays, functions, dates — is an object.

~~~javascript
typeof "text"; // "string"
typeof 3.14; // "number"
typeof true; // "boolean"
typeof undefined; // "undefined"
typeof null; // "object"  (a historical bug)
typeof []; // "object"
Array.isArray([]); // true
~~~

## let, const and var

Use \`const\` by default, \`let\` when the binding must be reassigned, and never \`var\` in new code. \`const\` prevents rebinding, not mutation:

~~~javascript
const user = { name: "Ada" };
user.name = "Grace"; // allowed
// user = {};        // TypeError

let count = 0;
count += 1;
~~~

\`var\` is function-scoped and hoisted, which produces confusing bugs. \`let\` and \`const\` are block-scoped.

## Equality and truthiness

Use \`===\` and \`!==\`. The loose \`==\` performs coercion: \`"0" == false\` is \`true\`, which is almost never what you want.

Falsy values are exactly: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. Everything else is truthy — including \`[]\` and \`{}\`.

## Modules

ES modules make files explicit:

~~~javascript
// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(2, 3));
~~~

Node.js supports ES modules in \`.mjs\` files, or in \`.js\` when \`package.json\` contains \`"type": "module"\`.

> Pick one execution environment and get comfortable with it first. Browser first is a good default if you want to build interfaces; Node first if you want servers and scripts.

## What to notice

- \`typeof null\` is \`"object"\` — a historical bug; test for null with \`=== null\`.
- \`const\` prevents rebinding, not mutation: \`const user = {}\` still allows \`user.name = ...\`.
- The falsy values are exactly eight (\`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`); \`[]\` and \`{}\` are truthy.

Verify the \`typeof\` and equality surprises in the console before relying on them.

## Exercise

Run the same code in all three environments and compare the results.

1. Save \`const nums = [1, 2, 3]; console.log(nums.map((n) => n * 2));\` as \`app.js\` and run \`node app.js\`.
2. Load the same file from an HTML page with \`<script src="app.js" type="module"></script>\` and check the browser console.
3. Predict \`typeof null\`, \`[] == false\` and \`[] === false\`, then verify them. Explain each result in one line — two of the three surprise most beginners.`,
    },
    {
      slug: "functions-and-scope",
      title: "Functions, scope and closures",
      minutes: 18,
      summary: "The parts of JavaScript that explain most real bugs.",
      content: `## Three ways to declare a function

~~~javascript
function greet(name) {
  return "Hello " + name;
}

const greetArrow = (name) => "Hello " + name;

const greetExpression = function (name) {
  return "Hello " + name;
};
~~~

Function declarations are hoisted, arrow functions are not. Arrow functions do not have their own \`this\`, which makes them the right choice for callbacks.

## Parameters

~~~javascript
function request(url, { method = "GET", retries = 3 } = {}) {
  return \`\${method} \${url} (\${retries})\`;
}

request("/api"); // "GET /api (3)"
request("/api", { method: "POST" });
~~~

Rest parameters collect remaining arguments:

~~~javascript
const sum = (...values) => values.reduce((a, b) => a + b, 0);
sum(1, 2, 3); // 6
~~~

## Scope and closures

Each function creates a scope. A closure is a function that keeps access to the variables of the scope where it was created, even after that scope finished running.

~~~javascript
function makeCounter() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

const next = makeCounter();
next(); // 1
next(); // 2
~~~

\`count\` is not global — each call to \`makeCounter\` creates a fresh, private counter. This is how you get data privacy without classes, and it is the mechanism behind React hooks and event handlers that remember values.

## this, briefly

In a method call, \`this\` is the object before the dot. In a plain function call it is \`undefined\` in modules (or the global object in sloppy scripts). Arrow functions inherit \`this\` lexically. When in doubt, prefer closures and explicit parameters over \`this\`.

~~~javascript
const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds += 1; // arrow keeps the outer this
    }, 1000);
  },
};
~~~

> A closure is not an advanced feature — it is what every callback already does. Understand it and callback code stops feeling like magic.

## What to notice

- Arrow functions have no own \`this\` and are not hoisted; function declarations are both.
- Rest parameters (\`...values\`) collect into a real array; \`arguments\` is only array-like.
- A closure keeps access to its defining scope's variables even after that scope returns.

Write a closure that remembers a value and call it twice.

## Exercise

Write \`once(fn)\` that returns a function which runs \`fn\` only the first time it is called, returning the cached result afterwards. Use a closure.`,
    },
    {
      slug: "arrays-and-objects",
      title: "Arrays, objects and iteration",
      minutes: 20,
      summary: "The data transformations you will write every single day.",
      content: `## Arrays

~~~javascript
const items = ["a", "b"];
items.push("c"); // add to end
items.pop(); // remove from end
items.unshift("z"); // add to front
items.slice(1, 3); // copy, does not mutate
items.splice(0, 1); // mutates
items.includes("b"); // true
items.indexOf("b"); // 1
~~~

## The three workhorses

~~~javascript
const people = [
  { name: "Ada", age: 36 },
  { name: "Grace", age: 45 },
  { name: "Linus", age: 25 },
];

const names = people.map((p) => p.name);
const adults = people.filter((p) => p.age >= 30);
const totalAge = people.reduce((sum, p) => sum + p.age, 0);
const oldest = people.reduce((a, b) => (a.age > b.age ? a : b));
const sorted = [...people].sort((a, b) => a.age - b.age);
~~~

\`map\`, \`filter\` and \`reduce\` do not mutate the original array. \`sort\` **does**, which is why the example copies first with \`[...people]\`.

Also useful: \`find\`, \`some\`, \`every\`, \`flat\`, \`flatMap\` and \`Array.from\`.

~~~javascript
people.find((p) => p.name === "Ada");
people.some((p) => p.age > 40); // true
people.every((p) => p.age > 18); // true
~~~

## Objects

~~~javascript
const config = { retries: 3, timeout: 1000 };

config.retries; // dot access
config["timeout"]; // bracket access for dynamic keys
config.debug = false;

const { retries, timeout = 500 } = config; // destructuring with default
const updated = { ...config, retries: 5 }; // shallow copy + override

Object.keys(config); // ["retries", "timeout", "debug"]
Object.entries(config); // [["retries", 3], ...]
~~~

## Optional chaining and nullish coalescing

~~~javascript
const city = user?.address?.city ?? "unknown";
~~~

\`?.\` stops and returns \`undefined\` if the left side is nullish. \`??\` falls back only for \`null\`/\`undefined\`, unlike \`||\` which also replaces \`0\` and \`""\`.

## Iteration

\`for...of\` iterates values; \`for...in\` iterates keys (and inherited ones — avoid it for arrays). To skip indexes entirely, use the methods above.

> Chaining reads left to right and describes intent: filter the data, then map it to a shape, then sort. Prefer that over a loop with three responsibilities.

## What to notice

- \`map\`, \`filter\` and \`reduce\` never mutate; \`sort\` and \`splice\` do — copy first with spread.
- \`??\` falls back only for \`null\`/\`undefined\`; \`||\` also replaces \`0\` and \`""\`.
- Destructuring defaults apply only when the value is \`undefined\`, never \`null\`.

Chain \`filter\` → \`map\` → \`reduce\` on one array and log each step.

## Exercise

Given an array of orders with \`{ customer, items: [{ price, qty }] }\`, produce an array of \`{ customer, total }\` sorted from highest to lowest, then log the grand total.`,
    },
    {
      slug: "async-javascript",
      title: "Promises and async/await",
      minutes: 22,
      summary: "How JavaScript handles waiting without blocking.",
      content: `JavaScript runs your code on a single thread. Long operations such as network requests are handed to the host, and their results arrive later through the event loop. If you block that thread with a synchronous loop, the page freezes.

## Callbacks and the problem

~~~javascript
setTimeout(() => console.log("later"), 500);
~~~

Callbacks work, but nesting them for sequential steps produces the famous pyramid. Promises flatten it.

## Promises

A promise is an object representing a future value. It is either pending, fulfilled or rejected.

~~~javascript
fetch("https://api.example.com/users")
  .then((response) => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  })
  .then((users) => console.log(users.length))
  .catch((error) => console.error("failed:", error.message))
  .finally(() => console.log("done"));
~~~

Remember to \`return\` inside \`then\` — otherwise the next step receives \`undefined\`.

## async / await

\`async\` functions always return a promise, and \`await\` pauses that function until the promise settles. The syntax is synchronous; the behaviour is not.

~~~javascript
async function loadUsers() {
  try {
    const response = await fetch("https://api.example.com/users");
    if (!response.ok) throw new Error("HTTP " + response.status);
    return await response.json();
  } catch (error) {
    console.error("failed:", error.message);
    return [];
  }
}
~~~

## Run independent work in parallel

Sequential awaits waste time when the calls do not depend on each other:

~~~javascript
// slow: waits for one, then the other
const user = await getUser(id);
const posts = await getPosts(id);

// fast: both start together
const [user2, posts2] = await Promise.all([getUser(id), getPosts(id)]);
~~~

Use \`Promise.all\` when every task must succeed, \`Promise.allSettled\` when partial success is acceptable, and \`Promise.race\` for timeouts.

## A timeout helper

~~~javascript
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), ms)
  );
  return Promise.race([promise, timeout]);
}
~~~

> Any function that waits on the network should be \`async\`, and every \`await\` should be inside a \`try/catch\` or handled by the caller. Silent failures are the most expensive bugs in async code.

## What to notice

- \`async\` always returns a promise; \`await\` pauses only that function, not the thread.
- Sequential awaits waste time when calls are independent — use \`Promise.all\`.
- Unhandled promise rejections fail silently; wrap awaits in \`try/catch\`.

Time two fetches run sequentially versus in parallel.

## Exercise

Write \`loadAll(urls)\` that fetches every URL concurrently, returns the successful results in the original order, and reports failures without throwing.`,
    },
    {
      slug: "the-dom",
      title: "The DOM and events",
      minutes: 18,
      summary: "Making a page interactive with plain JavaScript.",
      content: `The DOM is a tree of objects the browser builds from your HTML. JavaScript can read and change that tree, and the browser re-renders.

## Selecting elements

~~~javascript
const title = document.querySelector("h1");
const buttons = document.querySelectorAll(".btn"); // NodeList
const app = document.getElementById("app");
~~~

\`querySelector\` takes any CSS selector and returns the first match (or \`null\`). \`querySelectorAll\` returns a static list you can \`forEach\` over.

## Changing content

~~~javascript
title.textContent = "Updated heading";
title.classList.add("is-active");
title.style.color = "tomato";
title.setAttribute("aria-live", "polite");
~~~

Prefer \`textContent\` over \`innerHTML\` for user-provided data: \`innerHTML\` parses HTML and opens the door to cross-site scripting.

## Creating elements

~~~javascript
const li = document.createElement("li");
li.textContent = "New item";
document.querySelector("ul").append(li);
~~~

## Events

~~~javascript
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page reload
  const data = new FormData(form);
  console.log(data.get("email"));
});
~~~

Events bubble from the target up through ancestors. That enables **delegation**: attach one listener to a container and use \`event.target.closest(...)\` to find what was clicked. It keeps working for elements added later.

~~~javascript
document.querySelector("ul").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  button.closest("li").remove();
});
~~~

## A complete pattern

1. Select the elements you need.
2. Render initial state from a variable.
3. On input or click, update the variable, then re-render.
4. Never read state back out of the DOM.

That last rule is why frameworks exist: they automate step 3. Learning it by hand first makes React and Vue obvious rather than magical.

> Debug tip: \`console.log\` the element and the event, not just "clicked". Most DOM bugs are a selector returning \`null\`.

## What to notice

- \`querySelector\` returns the first match or \`null\` — guard before use.
- Prefer \`textContent\` over \`innerHTML\` for untrusted data to avoid XSS.
- Event delegation: one listener on a container handles clicks on elements added later.

Add, delete and count items using only \`createElement\` and \`append\`.

## Exercise

Build a to-do list in one HTML file: add items from an input, delete with a button, and keep a live count. Use event delegation and no \`innerHTML\`.`,
    },
  ],
};
