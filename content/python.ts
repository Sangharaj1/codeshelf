import type { Course } from "@/lib/types";

export const python: Course = {
  slug: "python",
  title: "Python",
  glyph: "py",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "The most readable language for scripting, automation, data work and backend services.",
  description:
    "Python rewards clean thinking. This course starts from a blank machine and works up to real scripts that read files, handle errors and organise code into modules — the same foundation you need later for Django, FastAPI, data science or machine learning.",
  tags: ["scripting", "backend", "automation", "data"],
  outcomes: [
    "Install Python, run the REPL and manage virtual environments",
    "Write functions with sane defaults, docstrings and clear names",
    "Work fluently with lists, dictionaries and comprehensions",
    "Read and write files, and handle failure with exceptions",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Python",
      minutes: 12,
      summary: "Install the interpreter, run your first script and understand the REPL.",
      content: `Python is an interpreted language: you write a text file, and the interpreter reads it line by line and executes it. There is no compile-and-link step, which makes the feedback loop very short.

## Install the interpreter

Download Python 3 from python.org (or use your system package manager). Verify the installation:

~~~bash
python3 --version
python3 -c "print('hello from Python')"
~~~

On Windows the command is usually \`python\`; on macOS and Linux it is \`python3\`.

## The REPL is your scratchpad

Run \`python3\` with no arguments and you get an interactive prompt. Anything you type is evaluated immediately. This is the fastest way to check what a function returns or how a slice behaves.

~~~python
>>> 2 ** 10
1024
>>> "learn" * 3
'learnlearnlearn'
~~~

Exit with \`exit()\` or Ctrl+D.

## Your first script

Create \`hello.py\`:

~~~python
name = "Sam"
print(f"Hello, {name}!")
~~~

Run it with \`python3 hello.py\`. The \`f\` prefix marks an f-string, which lets you drop variables directly into text.

## Virtual environments

Every project should own its dependencies. A virtual environment is a folder containing a private copy of the Python binaries and installed packages.

~~~bash
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install requests
pip freeze > requirements.txt
~~~

> Rule of thumb: one virtual environment per project, always activated before you install anything.

## What to notice

- Python cares about indentation. Four spaces per level is the convention.
- A file is a module, and it only runs top-level code when executed directly.
- \`pip\` is the package installer; \`requirements.txt\` records exact versions.

Run the \`--version\` check and a "hello" script before moving on. If you can do that from a clean terminal, the environment is ready.

## Exercise

Get a script running from a clean terminal, then prove the environment is isolated.

1. Create a project folder, run the \`venv\` commands above, and confirm \`which python\` (or \`where python\` on Windows) points inside \`.venv\`.
2. Write \`greet.py\` that asks for a name with \`input()\` and prints \`Hello, <name>!\`.
3. Wrap the prompt in \`if __name__ == "__main__":\`, then import the file from a second script. The prompt should no longer run on import — explain why the guard changes the behaviour.`,
    },
    {
      slug: "values-and-types",
      title: "Values, variables and types",
      minutes: 16,
      summary: "Numbers, strings, booleans and the rules that govern them.",
      content: `A variable in Python is a name bound to an object. There are no type declarations, but every value still has a type, and the type decides what operations are allowed.

~~~python
count = 3            # int
price = 19.99        # float
title = "Python"     # str
ready = True         # bool
nothing = None       # absence of a value
~~~

Use \`type(value)\` to inspect, and \`isinstance(value, int)\` to test.

## Numbers

\`+\`, \`-\`, \`*\`, \`/\` return floats. \`//\` is floor division and \`%\` is the remainder. \`**\` is exponentiation. Python integers have arbitrary precision, so \`2 ** 200\` works without overflow.

~~~python
7 / 2      # 3.5
7 // 2     # 3
7 % 2      # 1
2 ** 8     # 256
round(3.14159, 2)   # 3.14
~~~

## Strings

Strings are immutable sequences of Unicode characters. Slicing uses \`start:stop\` and excludes the stop index.

~~~python
lang = "pyThOn"
lang.upper()          # PYTHON
lang.lower()          # python
lang[0:2]             # 'py'
lang[::-1]            # 'nOhTyp'
"  padded  ".strip()  # 'padded'
"a,b,c".split(",")    # ['a', 'b', 'c']
"-".join(["a", "b"])  # 'a-b'
"on" in lang          # True
~~~

Every string method returns a new string. Nothing mutates in place.

## f-strings

~~~python
name = "Ada"
score = 91.4567
print(f"{name} scored {score:.1f}")   # Ada scored 91.5
print(f"{name:>10}")                  # '       Ada'
~~~

## Converting between types

\`int("42")\`, \`float("3.5")\`, \`str(42)\` and \`bool(0)\` convert explicitly. Python will not silently add a string to a number, which prevents a whole class of bugs — but it means input from a text field must be converted before arithmetic.

> \`bool("")\` is \`False\` and \`bool("0")\` is \`True\`. Only empty strings, empty containers, \`0\` and \`None\` are falsy.

## What to notice

- A variable is a name bound to an object; the type decides which operations are allowed.
- Python never silently converts types, so input from a text field must be converted explicitly with \`int\`, \`float\` or \`str\`.
- Only empty containers, \`0\`, \`None\` and \`False\` are falsy — \`bool("0")\` is \`True\`.

Try the conversions in the REPL before writing them into a script.

## Exercise

Given \`raw = "  item: 42 "\`, extract the number 42 as an int using \`strip\`, \`split\` and \`int\`.`,
    },
    {
      slug: "control-flow-and-functions",
      title: "Control flow and functions",
      minutes: 18,
      summary: "Branching, loops, and functions you can actually reuse.",
      content: `## Branching

Python uses indentation instead of braces. \`elif\` and \`else\` are optional.

~~~python
score = 82
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"
~~~

Conditionals can be chained with \`and\`, \`or\`, \`not\`, and \`in\`. Comparisons can be chained too: \`0 <= score <= 100\`.

## Loops

\`for\` iterates over anything iterable: lists, strings, dicts, files.

~~~python
for i in range(3):          # 0 1 2
    print(i)

for name in ["a", "b"]:
    print(name)

while queue:
    job = queue.pop()
    run(job)
~~~

Use \`enumerate\` for an index, \`zip\` to walk two sequences together, and \`break\`/\`continue\` to control the flow.

~~~python
for index, name in enumerate(["ada", "grace"]):
    print(index, name)
~~~

## Functions

~~~python
def area(width, height=1.0, *, label=None):
    """Return the area of a rectangle."""
    result = width * height
    if label:
        print(f"area of {label}: {result}")
    return result

area(3, 4)
area(3)
~~~

- Parameters after \`*\` are keyword-only, which makes call sites self-documenting.
- Default arguments are evaluated **once**, at definition time. Never use a mutable default such as \`items=[]\`; use \`items=None\` and create the list inside.
- A function without a \`return\` returns \`None\`.

## Returning several values

Python returns a tuple, which unpacks neatly:

~~~python
def min_max(values):
    return min(values), max(values)

low, high = min_max([3, 9, 4])
~~~

## Scope

Names assigned inside a function are local. Reading an outer variable works; assigning to it needs \`global\` or \`nonlocal\`, and both are usually a sign you should pass a parameter instead.

> Prefer small functions with one job and a docstring. If you cannot name a function in a few words, it is doing too much.

## What to notice

- Indentation, not braces, defines a block; comparisons chain, so \`0 <= score <= 100\` works directly.
- Default arguments are evaluated once at definition time — never use a mutable default like \`items=[]\`; use \`None\` and build inside.
- A function with no \`return\` returns \`None\`; returning several values gives a tuple you can unpack.

Write a small function and call it twice with different arguments.

## Exercise

Write \`summarise(text)\` that returns a dictionary with word count, character count and the longest word. Handle empty input without crashing.`,
    },
    {
      slug: "collections-and-comprehensions",
      title: "Lists, dictionaries and comprehensions",
      minutes: 20,
      summary: "The four containers that carry most Python programs.",
      content: `## Lists — ordered and mutable

~~~python
stack = [1, 2, 3]
stack.append(4)        # [1, 2, 3, 4]
stack.pop()            # 4
stack[0] = 10          # [10, 2, 3]
len(stack)             # 3
sorted(stack)          # new list
stack.sort()           # in place
~~~

Slicing copies: \`stack[1:]\` returns a new list. Delete with \`del stack[0]\` or \`stack.remove(value)\`.

## Tuples — ordered and immutable

Good for fixed records and as dictionary keys: \`point = (4.0, 7.5)\`. Unpacking works the same way.

## Dictionaries — key to value

~~~python
user = {"name": "Ada", "role": "engineer"}
user["name"]            # Ada
user.get("age", 0)      # 0 instead of KeyError
user["age"] = 36
"role" in user          # True

for key, value in user.items():
    print(key, value)
~~~

Since Python 3.7 dictionaries remember insertion order. \`.keys()\`, \`.values()\` and \`.items()\` are views, not copies.

## Sets — uniqueness

~~~python
tags = {"python", "backend"}
tags.add("automation")
"python" in tags         # True
len(tags)                # 2
~~~

Sets are unordered. Use them to de-duplicate a list fast: \`list(set(items))\` (order is lost; use \`dict.fromkeys(items)\` to keep it).

## Comprehensions

A comprehension builds a new container from an existing one in a single expression.

~~~python
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
by_length = {word: len(word) for word in ["a", "bb", "ccc"]}
pairs = {c: ord(c) for c in "abc"}
~~~

The rule: use a comprehension when it stays readable on one line. Nested comprehensions with two filters usually deserve a loop.

## Choosing a container

- Need order and change → \`list\`
- Need fixed record → \`tuple\`
- Need lookup by key → \`dict\`
- Need membership tests and uniqueness → \`set\`

> \`list.index\` and \`in\` on a list are linear scans. If you check membership inside a loop, convert to a set first — that turns an O(n²) loop into O(n).

## What to notice

- Lists mutate, tuples do not; dicts keep insertion order since Python 3.7; sets are unordered.
- A comprehension builds a new container in a single expression — keep it to one readable line.
- Membership tests on lists are O(n); convert to a set when you check inside a loop.

Pick the container for the access pattern, not the syntax you like.

## Exercise

Given a list of orders like \`{"customer": "ada", "total": 42}\`, build a dictionary of total spend per customer, then print the top customer using \`max(... , key=...)\`.`,
    },
    {
      slug: "files-errors-and-modules",
      title: "Files, errors and modules",
      minutes: 18,
      summary: "Reading data, failing gracefully and splitting code across files.",
      content: `## Reading and writing files

Always use \`with\`, which closes the file even if an exception is raised.

~~~python
with open("notes.txt", "r", encoding="utf-8") as fh:
    text = fh.read()

with open("out.txt", "w", encoding="utf-8") as fh:
    fh.write("first line\\n")
~~~

For large files, iterate line by line instead of calling \`read()\` — memory stays flat:

~~~python
with open("access.log", encoding="utf-8") as fh:
    for line in fh:
        if "ERROR" in line:
            print(line.rstrip())
~~~

Modes: \`r\` read, \`w\` truncate and write, \`a\` append, \`x\` create-only, \`b\` binary.

## Exceptions

An error is an object you can catch. Never use a bare \`except:\` — it hides typos and Ctrl+C.

~~~python
try:
    count = int(raw)
except ValueError as err:
    print("not a number:", err)
    count = 0
else:
    print("parsed", count)
finally:
    print("done")
~~~

Raise your own with a helpful message:

~~~python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError(f"insufficient funds: {amount} > {balance}")
    return balance - amount
~~~

Catch the narrowest exception you can handle. If you cannot do anything useful with it, let it propagate and keep the traceback.

## Modules and packages

Any \`.py\` file is a module. Import from it by filename:

~~~python
# billing.py
def total(items):
    return sum(i["price"] for i in items)

# app.py
from billing import total
print(total([{"price": 5}, {"price": 7}]))
~~~

A directory with \`__init__.py\` becomes a package. Guard script entry points:

~~~python
if __name__ == "__main__":
    main()
~~~

That block runs only when the file is executed directly, not when it is imported — which is what makes a module testable.

> Project layout that scales: \`src/app/\` for code, \`tests/\` for tests, \`requirements.txt\` at the root, a \`README\` with setup commands.

## What to notice

- \`with\` closes the file even when an exception is raised; iterate lines to keep memory flat on large files.
- Catch the narrowest exception you can handle, and let the rest propagate with its traceback.
- \`__name__ == "__main__"\` runs only on direct execution, which is what makes a module importable and testable.

Run the script once, then import it — the guard should stop the entry point from running.

## Exercise

Write a script that reads a CSV of names and emails, reports any line missing a column with its line number, and writes valid rows to \`clean.csv\`.`,
    },
  ],
};
