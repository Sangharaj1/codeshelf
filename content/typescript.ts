import type { Course } from "@/lib/types";

export const typescript: Course = {
  slug: "typescript",
  title: "TypeScript",
  glyph: "ts",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "JavaScript with a type checker — the default for serious frontend and Node codebases.",
  description:
    "TypeScript does not change how JavaScript runs. It adds a compile-time layer that catches mistakes before your users do, and it turns your editor into a guide to unfamiliar code. Learn the type system from inference upward, not as syntax to memorise.",
  tags: ["types", "frontend", "node", "tooling"],
  outcomes: [
    "Configure a TypeScript project with strict mode on",
    "Model data with type aliases, interfaces and unions",
    "Use generics and narrowing instead of type assertions",
    "Type async code, React props and API responses safely",
  ],
  lessons: [
    {
      slug: "why-typescript",
      title: "Why TypeScript, and how to set it up",
      minutes: 13,
      summary: "What the compiler actually adds, and a sane tsconfig.",
      content: `JavaScript tells you a mistake happened after the page breaks. TypeScript tells you while you are typing. That is the whole pitch.

Types are erased at build time — the browser never sees them. The output is plain JavaScript, so TypeScript costs nothing at runtime.

## Setup

~~~bash
npm create vite@latest my-app -- --template react-ts
# or add it to an existing project:
npm install -D typescript @types/node
npx tsc --init
~~~

A pragmatic \`tsconfig.json\`:

~~~json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true,
    "jsx": "react-jsx"
  }
}
~~~

\`strict\` switches on a group of checks including \`strictNullChecks\` and \`noImplicitAny\`. Leaving it off defeats most of the benefit.

## Inference does the work

You rarely annotate variables — the compiler knows.

~~~typescript
const name = "Ada"; // string
const scores = [90, 85]; // number[]
const user = { id: 1, name: "Ada" }; // { id: number; name: string }
~~~

Annotate boundaries: function parameters, exported APIs, and empty containers.

~~~typescript
const cache: Record<string, string> = {};
function findUser(id: number): Promise<User | null> {
  // ...
}
~~~

## Errors are the product

~~~typescript
function greet(name: string) {
  return "Hello " + name;
}

greet(42);
// Argument of type 'number' is not assignable to parameter of type 'string'.

const user = { name: "Ada" };
user.age;
// Property 'age' does not exist on type '{ name: string; }'.
~~~

> Turn on \`strict\` from day one. Retrofitting it into a large codebase is painful, and every week you delay adds more code to fix.

## Where the types do not help

They are erased at runtime. Data from \`fetch\`, \`JSON.parse\`, \`localStorage\` or a form is untyped whatever you claim. Validate it — with Zod, Valibot or hand-written checks — before trusting it.

## What to notice

- Types are erased at build time — zero runtime cost; the output is plain JavaScript.
- \`strict: true\` enables \`strictNullChecks\` and \`noImplicitAny\`; leaving it off defeats most of the benefit.
- Inference handles local variables; annotate boundaries — parameters, exports and empty containers.

Run \`tsc --noEmit\` on a small file and read the first error.

## Exercise

Use the compiler to catch a bug before the browser does.

1. Write \`function total(items: number[]) { return items.reduce((sum, n) => sum + n, 0); }\` and call \`total(["1", "2"])\`. Run \`npx tsc --noEmit\` and read the error.
2. Fix the call so it passes numbers. Then change the parameter to \`unknown\`, narrow it with \`Array.isArray\`, and make the function reject anything that is not an array of numbers.
3. Remove \`"strict": true\` from \`tsconfig.json\`, run the compiler again, and explain which errors disappeared. That silence is the bug you would have shipped.`,
    },
    {
      slug: "types-and-interfaces",
      title: "Types, interfaces and unions",
      minutes: 18,
      summary: "Modelling domain data so invalid states cannot be represented.",
      content: `## Type aliases and interfaces

~~~typescript
type User = {
  id: number;
  name: string;
  email?: string; // optional
  readonly createdAt: Date;
};

interface Account {
  id: number;
  plan: "free" | "pro";
}
~~~

Both describe object shapes. \`interface\` can be extended and merged; \`type\` can also describe unions, tuples and primitives. Pick one style per codebase.

~~~typescript
interface Admin extends Account {
  permissions: string[];
}
~~~

## Unions describe alternatives

~~~typescript
type Status = "idle" | "loading" | "success" | "error";
type Result = { ok: true; data: User } | { ok: false; error: string };
~~~

String literal unions are the cheapest way to replace an enum. The \`Result\` shape means you cannot access \`data\` without first checking \`ok\` — the compiler enforces the check.

## Narrowing

The compiler tracks which branch you are in:

~~~typescript
function describe(value: string | number | null) {
  if (value === null) return "empty";
  if (typeof value === "number") return value.toFixed(2);
  return value.toUpperCase();
}
~~~

Useful narrowing tools: \`typeof\`, \`instanceof\`, \`in\`, \`Array.isArray\`, a discriminant property (\`result.ok\`), and user-defined type guards:

~~~typescript
function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value
  );
}
~~~

## Utility types

~~~typescript
type UserPatch = Partial<User>; // every field optional
type PublicUser = Omit<User, "email">;
type UserMap = Record<string, User>;
type Keys = keyof User; // "id" | "name" | "email" | "createdAt"
~~~

## Never use any

\`any\` disables checking for the whole expression it touches. Use \`unknown\` at boundaries and narrow it. If you must silence one line, \`// @ts-expect-error\` with a reason is honest; a blanket \`any\` is not.

> Design types around your domain: \`type OrderState = "pending" | "paid" | "shipped"\` catches typos that a string field would let through at runtime.

## What to notice

- \`interface\` can be extended and merged; \`type\` can describe unions, tuples and primitives.
- A discriminated union (\`{ ok: true; data } | { ok: false; error }\`) makes invalid states impossible to access.
- \`any\` disables checking for the whole expression it touches; prefer \`unknown\` and narrow.

Model one domain object as a union and let the compiler reject the invalid access.

## Exercise

Model a \`Payment\` union with card and bank variants that share \`amount\` and \`currency\`, then write \`label(payment)\` that returns a different string for each variant without using \`any\`.`,
    },
    {
      slug: "generics",
      title: "Generics and reusable types",
      minutes: 17,
      summary: "Write functions that keep their types through the call.",
      content: `Generics let a function or type work with many types while keeping the relationship between inputs and outputs.

~~~typescript
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]); // number | undefined
const s = first(["a"]); // string | undefined
~~~

Without the parameter, both calls would return \`any\` (or \`unknown\`) and the information would be lost.

## Constraints

~~~typescript
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const users = [{ id: 1, name: "Ada" }];
pluck(users, "name"); // string[]
pluck(users, "age"); // error: not a key of T
~~~

\`extends\` restricts what \`T\` may be.

## Generic interfaces and aliases

~~~typescript
type ApiResponse<T> =
  | { status: "ok"; data: T }
  | { status: "error"; message: string };

async function getJson<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  if (!response.ok) return { status: "error", message: response.statusText };
  return { status: "ok", data: (await response.json()) as T };
}
~~~

This is the shape most data-fetching libraries expose.

## Defaults

~~~typescript
type ListProps<T = string> = {
  items: T[];
  render: (item: T) => string;
};
~~~

## When to stop

Generics are for preserving a relationship between types. If a generic appears once in the signature, it adds nothing. Prefer a plain type, or accept \`unknown\` and narrow at the boundary.

> Read a generic signature out loud: "for any T, given T[], return T or undefined". If you cannot say the sentence, simplify.

## What to notice

- Generics preserve a relationship between input and output types; a generic used once adds nothing.
- \`extends\` constrains a type parameter, e.g. \`K extends keyof T\`.
- Read a generic signature out loud; if you cannot, simplify it.

Write one generic function and check the inferred return type at the call site.

## Exercise

Write \`groupBy<T, K extends string>(items: T[], key: (item: T) => K): Record<K, T[]>\`, then use it to group orders by status with inferred key types.`,
    },
    {
      slug: "typescript-in-practice",
      title: "TypeScript in practice",
      minutes: 18,
      summary: "Strict mode, async code, React props and keeping types honest.",
      content: `## Async code

An \`async\` function returns a promise, so annotate the resolved value:

~~~typescript
async function getUser(id: string): Promise<User> {
  const response = await fetch("/api/users/" + id);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return (await response.json()) as User;
}
~~~

\`response.json()\` is \`any\` — the cast is a promise you make to the compiler. Validate the payload when it crosses a trust boundary.

## React props

~~~typescript
type ButtonProps = {
  label: string;
  variant?: "primary" | "ghost";
  onClick: () => void;
  children?: React.ReactNode;
};

export function Button({ label, variant = "primary", onClick }: ButtonProps) {
  return (
    <button className={"btn " + variant} onClick={onClick}>
      {label}
    </button>
  );
}
~~~

Typing props at the component boundary gives autocomplete and rename-safe refactors across the whole app.

## Discriminated unions with state

~~~typescript
type FetchState<T> =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "ready"; data: T };

function render(state: FetchState<User>) {
  switch (state.status) {
    case "loading":
      return "Loading…";
    case "error":
      return "Failed: " + state.error.message;
    case "ready":
      return state.data.name;
  }
}
~~~

You cannot read \`data\` while loading — the type makes the invalid state impossible.

## Practical rules

- \`strict: true\`, and avoid \`any\` in review.
- Validate external data instead of casting it.
- Prefer narrow unions over boolean soup (\`isLoading\`, \`isError\`, \`hasData\`).
- Type the boundary (props, API clients, store), let inference handle the middle.
- Run \`tsc --noEmit\` in CI; the build passing without type errors is the whole point.

> A type error is cheaper than a production bug, but only if you fix the cause. Casting to \`as any\` to get past a red squiggle simply moves the failure to a user.

## What to notice

- \`response.json()\` is \`any\` — the cast is a promise; validate at trust boundaries.
- Prefer narrow unions over boolean soup (\`isLoading\`, \`isError\`, \`hasData\`).
- Run \`tsc --noEmit\` in CI; a passing typecheck is the whole point.

Replace a set of boolean flags with one discriminated union.

## Exercise

Take a plain-JavaScript function that reads a JSON file and returns an array of objects. Add a validated type, replace \`any\` with \`unknown\`, and prove the compiler rejects each malformed call site you try.`,
    },
  ],
};
