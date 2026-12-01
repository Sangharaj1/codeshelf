import type { Course } from "@/lib/types";

export const react: Course = {
  slug: "react",
  title: "React",
  glyph: "react",
  category: "Web Development",
  level: "Intermediate",
  blurb:
    "Component-based UI, declarative rendering and the mental model behind modern frontend.",
  description:
    "React asks you to describe what the UI should look like for a given state, and it handles the updating. This course covers components, state, effects and data fetching, with the rules that keep renders predictable.",
  tags: ["frontend", "components", "hooks", "spa"],
  outcomes: [
    "Build component trees with props and composition",
    "Manage state without redundant or derived values",
    "Fetch data with effects and handle loading and errors",
    "Structure a small app and avoid the common hook mistakes",
  ],
  lessons: [
    {
      slug: "components-and-jsx",
      title: "Components and JSX",
      minutes: 16,
      summary: "Functions that return markup, and how props flow.",
      content: `React is a library for building interfaces out of components. A component is a function that returns JSX — an expression describing the UI for a given set of inputs.

~~~jsx
function Welcome({ name, role = "learner" }) {
  return (
    <section className="welcome">
      <h1>Welcome, {name}</h1>
      <p>You are signed in as a {role}.</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Welcome name="Ada" />
      <Welcome name="Grace" role="instructor" />
    </>
  );
}
~~~

## The rules of JSX

- Return a single root element; use a fragment \`<></>\` to group siblings.
- \`className\`, not \`class\`; \`htmlFor\`, not \`for\`.
- Embed expressions with \`{}\` — values, ternaries, \`map\`.
- Component names must be capitalised, otherwise JSX treats them as HTML tags.
- Self-close empty tags: \`<img />\`, \`<br />\`.

## Rendering lists

~~~jsx
function CourseList({ courses }) {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.slug}>
          <a href={"/courses/" + course.slug}>{course.title}</a>
        </li>
      ))}
    </ul>
  );
}
~~~

\`key\` must be stable and unique among siblings. Use an id from the data, not the array index — indexes break when items are reordered or removed.

## Conditional rendering

~~~jsx
{isLoading && <Spinner />}
{error ? <ErrorNote message={error} /> : null}
{items.length === 0 && <p>Nothing here yet.</p>}
~~~

\`&&\` renders nothing for \`false\`, but careful: \`{items.length && ...}\` renders the number \`0\`. Compare explicitly.

## Composition

Props can be anything, including other components and JSX:

~~~jsx
function Card({ title, children }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      {children}
    </article>
  );
}

<Card title="Lesson 1">
  <p>Children are just props.</p>
</Card>
~~~

That is the whole pattern behind layouts, modals and design systems — no inheritance required.

## Setup

~~~bash
npm create vite@latest app -- --template react
cd app && npm install && npm run dev
~~~

> A component should do one thing. If the return statement needs a comment to explain its sections, split it into child components.

## What to notice

- A component is a function that returns JSX, and its name must be capitalised or JSX treats it as an HTML tag.
- React uses \`className\` and \`htmlFor\` because \`class\` and \`for\` are reserved words in JavaScript.
- \`key\` must be stable and unique among siblings; an array index breaks as soon as items are reordered.
- \`{items.length && ...}\` renders the number \`0\` for an empty array, so compare explicitly instead.
- \`children\` is just another prop — that single fact is the pattern behind layouts, modals and design systems.

## Exercise

Build a \`Tag\` component that accepts \`label\` and an optional \`onRemove\` callback, and a \`TagList\` that renders an array of strings with stable keys.`,
    },
    {
      slug: "state-and-events",
      title: "State, events and forms",
      minutes: 20,
      summary: "useState, updates that depend on previous state, and controlled inputs.",
      content: `## useState

~~~jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
~~~

State is a snapshot for this render. Setting it schedules a new render with the new value. Mutating the array or object directly never triggers one.

## Updater functions

When the new value depends on the old one, pass a function:

~~~jsx
setCount((c) => c + 1);
setItems((items) => [...items, newItem]);
setUser((user) => ({ ...user, name: "Ada" }));
~~~

Three clicks of \`setCount(count + 1)\` in one handler add one, because all three read the same snapshot. The updater form reads the latest pending value.

## Objects and arrays

Treat state as immutable: copy, do not mutate.

~~~jsx
// add
setTodos((todos) => [...todos, newTodo]);

// remove
setTodos((todos) => todos.filter((t) => t.id !== id));

// update one
setTodos((todos) =>
  todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
);
~~~

## Controlled inputs

~~~jsx
function SearchForm() {
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("searching for", query);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">Search courses</label>
      <input
        id="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="python, css, go"
      />
      <button type="submit">Search</button>
    </form>
  );
}
~~~

The input's value comes from state, so the UI and data cannot disagree.

## Derived values are not state

~~~jsx
const [items, setItems] = useState([]);
const done = items.filter((i) => i.done);
const progress = items.length ? done.length / items.length : 0;
~~~

Do not store \`done\` in state — computing it during render is always correct and never stale.

## Lifting state up

When two components need the same value, move it to their closest common parent and pass it down with props (or a callback to change it). Local state per component is fine until it needs to be shared.

> If two pieces of state always change together, they are one piece of state. Combine them into an object or derive one from the other.

## What to notice

- State is a snapshot for one render: mutating the array or object in place never schedules a new one.
- Three calls to \`setCount(count + 1)\` in one handler add one, because all three read the same snapshot; \`setCount((c) => c + 1)\` adds three.
- Update state by copying — spread, \`filter\` and \`map\` — and React can tell what changed.
- A value you can compute from state, such as the done count, belongs in the render body, not in another piece of state.

## Exercise

Build a to-do list: add, toggle, delete, filter by all/active/done, and a progress bar computed from the list. Keep only the todos and the filter in state.`,
    },
    {
      slug: "effects-and-data",
      title: "Effects and data fetching",
      minutes: 20,
      summary: "useEffect, cleanup and fetching without race conditions.",
      content: `## useEffect

Effects run after render, for work outside React: subscriptions, timers, network requests, DOM APIs.

~~~jsx
import { useEffect, useState } from "react";

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);   // cleanup on unmount
  }, []);

  return <time>{now.toLocaleTimeString()}</time>;
}
~~~

The dependency array is not optional decoration:

- \`[]\` — run once after mount, clean up on unmount
- \`[a, b]\` — re-run whenever \`a\` or \`b\` changes
- omitted — run after every render (almost never what you want)

## Fetching data

~~~jsx
function CoursePage({ slug }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/courses/" + slug, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const data = await response.json();
        setState({ status: "ready", data });
      } catch (error) {
        if (error.name !== "AbortError") {
          setState({ status: "error", error });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [slug]);

  if (state.status === "loading") return <p>Loading…</p>;
  if (state.status === "error") return <p>Failed to load.</p>;
  return <h1>{state.data.title}</h1>;
}
~~~

The cleanup aborts the previous request when \`slug\` changes, which prevents an older response from overwriting a newer one.

## You might not need an effect

- Compute derived values during render instead of in an effect plus state.
- Respond to a click in the event handler, not in an effect watching state.
- Reset a component's state by giving it a \`key\`, not by syncing props into state.

Effects are for synchronising with things outside React. If no external system is involved, you probably do not need one.

## Strict mode double-invocation

In development React mounts components twice to expose missing cleanup. If your effect breaks under that, it is a real bug — usually a missing abort or a missing cleanup return. It does not happen in production builds.

> Every effect that starts something must return a function that stops it. Subscriptions, timers, listeners and requests all count.

## What to notice

- The dependency array decides when an effect re-runs: \`[]\` mounts once, \`[slug]\` re-runs when \`slug\` changes, and omitting it runs after every render.
- Cleanup runs before the next effect and on unmount, which is why an aborted fetch cannot overwrite a newer response.
- If nothing outside React is involved, you probably do not need an effect — derive the value during render instead.
- Strict mode's double mount in development exists to expose effects that start something without stopping it.

## Exercise

Build a search box that queries an API 300ms after the user stops typing, cancels the previous request, and shows loading, empty and error states without duplicate results.`,
    },
    {
      slug: "structure-and-rules",
      title: "Project structure and hook rules",
      minutes: 17,
      summary: "Where files go, how hooks actually work, and what to avoid.",
      content: `## Hooks have two rules

1. Call hooks at the **top level** of a component or custom hook — never inside conditions, loops or nested functions.
2. Only call hooks from React components or custom hooks.

React identifies each hook by call order. A conditional hook changes the order between renders and breaks state.

~~~jsx
// wrong
if (isLoggedIn) {
  const [user, setUser] = useState(null);
}

// right
const [user, setUser] = useState(null);
~~~

## Custom hooks

Extract logic that combines state and effects into a function starting with \`use\`:

~~~jsx
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
~~~

Custom hooks share behaviour, not state — each call gets its own independent state.

## A layout that scales

~~~
src/
  components/     reusable UI (Button, Card, Modal)
  features/       feature folders (courses/, auth/)
  hooks/          shared custom hooks
  lib/            api client, formatting, helpers
  App.jsx
  main.jsx
~~~

Group by feature once a project grows. A folder per feature keeps the files you change together in the same place.

## Context for cross-cutting values

Context avoids prop-drilling for things like theme, auth or a cart. It is not a general state manager, and every consumer re-renders when the value changes.

~~~jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <Layout />
    </ThemeContext.Provider>
  );
}
~~~

## Performance, in order

1. Fix unnecessary re-renders caused by state in the wrong place.
2. Keep components small so re-renders are cheap.
3. Only then reach for \`memo\`, \`useMemo\` and \`useCallback\` — with a profiler proving they help.

Premature memoisation adds complexity and can be slower.

> Learn the render model, not the optimisations. Most React performance problems are state that belongs somewhere else.

## What to notice

- Hooks are matched by call order, so a hook inside an \`if\` or a loop makes every later hook read the wrong state.
- A custom hook shares behaviour, not state: each call creates its own independent \`useState\`.
- Context removes prop-drilling but re-renders every consumer when its value changes, so keep that value small and stable.
- Reach for \`memo\`, \`useMemo\` and \`useCallback\` only after the profiler shows a real cost.

## Exercise

Extract a \`useFetch(url)\` custom hook returning \`{data, error, loading}\`, use it in two components, and confirm each has independent state and cancels on unmount.`,
    },
  ],
};
