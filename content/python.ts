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
    "Python rewards clean thinking. Start from a blank machine and work up to real scripts that read files, handle errors, model data with classes, pass tests and expose a command-line interface — the same foundation you need later for Django, FastAPI, data science or machine learning.",
  cheatSheetIntro:
    "Syntax, containers, file handling, testing and the standard library on one printable page — the whole Python Beginner course without the explanations.",
  audience:
    "Complete beginners, and programmers coming from another language who want Python's idioms rather than a translation of their old syntax.",
  tags: ["scripting", "backend", "automation", "data"],
  outcomes: [
    "Install Python, run scripts and the REPL, and keep each project in its own virtual environment",
    "Work fluently with numbers, strings, lists, dictionaries, sets and comprehensions",
    "Write functions with sane defaults, docstrings and clear names, and model data with classes",
    "Read and write files, parse JSON and CSV, and handle failure with narrow exceptions",
    "Test your code with unittest, read a traceback and debug with breakpoints and logging",
    "Ship a small command-line expense tracker built from the standard library",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Python",
      minutes: 14,
      summary: "Install the interpreter, run your first script and understand the REPL.",
      content: `## Why this matters

Every later lesson assumes a working interpreter and a project that owns its packages. Ten minutes spent here saves hours of "it works on my machine" confusion: the interpreter version decides which syntax is legal, and the virtual environment decides which packages your script can import. Get both right once and every project after this starts from a clean base.

## Install the interpreter

Download Python 3 from python.org, or use your system package manager. Then verify the installation from a fresh terminal:

~~~bash
python3 --version
python3 -c "print('hello from Python')"
~~~

On Windows the command is usually \`python\`; on macOS and Linux it is \`python3\`. If \`python\` opens the Microsoft Store instead of printing a version, the Store alias is winning — install from python.org and untick the alias in Settings, or call \`py -3\` explicitly.

Python 3.10 or newer is a reasonable floor for this course: the \`match\` statement and \`zip(strict=True)\` used later need 3.10, and error messages improved a lot in 3.11.

## The REPL is your scratchpad

Run \`python3\` with no arguments and you get an interactive prompt. Anything you type is evaluated immediately, which makes it the fastest way to check what a method returns or how a slice behaves.

~~~text
>>> 2 ** 10
1024
>>> "learn" * 3
'learnlearnlearn'
>>> [n * n for n in range(4)]
[0, 1, 4, 9]
~~~

Exit with \`exit()\` or Ctrl+D. The REPL prints the \`repr\` of a value, so \`"x"\` appears with quotes and \`None\` prints nothing visible.

## Your first script

Create \`hello.py\`:

~~~python
name = "Sam"
score = 91.5
print(f"Hello, {name}! Your score is {score:.1f}.")
~~~

Run it with \`python3 hello.py\`. The \`f\` prefix marks an f-string, which drops expressions directly into text. Note what the script does **not** have: no type declarations, no semicolons, no \`main\` function required. Statements execute from top to bottom.

## The main guard

A file is both a script and a module. Importing it should define things, not start doing work, so the executable part goes behind a guard:

~~~python
def greet(name):
    return f"Hello, {name}!"

def main():
    print("running as a script")
    print(greet("Ada"))

if __name__ == "__main__":
    main()
~~~

On direct execution \`__name__\` is \`"__main__"\`, so \`main()\` runs. On import, \`__name__\` is the module name, so the block is skipped and only the functions become available. That single line is what makes a file testable.

## Virtual environments

Every project should own its dependencies. A virtual environment is a folder containing a private copy of the interpreter link and a \`site-packages\` directory, so installing a package for one project cannot break another.

~~~bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate
pip install requests
pip freeze > requirements.txt
~~~

The prompt usually changes to show \`(.venv)\`. Check which interpreter is active with \`which python\` (macOS/Linux) or \`where python\` (Windows); it must point inside \`.venv\`. Install with \`python -m pip\` when you want to be certain the package lands in the active environment.

> Rule of thumb: one virtual environment per project, activated before you install or run anything. Commit \`requirements.txt\`, never \`.venv\`.

## Common mistakes

- **Typing \`python\` on Windows and getting the Store page.** The alias shadows a real install. Use \`py -3\` or fix \`PATH\`; the error is not in your code.
- **Installing without activating.** \`pip install requests\` succeeds globally, then the project fails on another machine because nothing recorded the dependency.
- **Mixing tabs and spaces.** Python 3 rejects the mixture. Configure the editor to insert four spaces and never press Tab inside a \`.py\` file.
- **Running the script from the wrong folder.** \`python hello.py\` only finds the file in the current directory; use the full path or \`cd\` first.

## What to notice

- Python is interpreted: the source is compiled to bytecode and executed, with no separate link step, so the edit-run loop is one command.
- A file is a module. The \`if __name__ == "__main__"\` guard is the boundary between "library" and "program".
- The virtual environment isolates packages; \`requirements.txt\` reproduces the exact set elsewhere.

## Interview corner

### Is Python compiled or interpreted?

:::answer
Both, in sequence. CPython compiles each module to bytecode (cached in \`__pycache__\`) and then interprets that bytecode on its virtual machine. There is no ahead-of-time native binary and no linker, which is why startup is fast to edit and slower to execute than C. The distinction interviewers care about is that type checking happens at runtime, so errors in rarely executed branches appear only when that line runs.
:::

### What does \`if __name__ == "__main__"\` actually do?

:::answer
It tests whether this file is the program entry point. Python sets \`__name__\` to \`"__main__"\` for the file you execute and to the module's dotted name when it is imported. Guarding the entry point means importing the file for its functions does not start servers, read files or prompt for input, which is what allows tests and other modules to reuse it.
:::

### Why use a virtual environment instead of installing globally?

:::answer
Global installs are shared by every project, so upgrading one library for project A can break project B. A virtual environment gives each project its own \`site-packages\`, and \`requirements.txt\` or a lock file records the versions that actually worked. It also keeps the system interpreter clean, which matters on Linux where the OS itself uses Python.
:::

## Exercise

Get a script running from a clean terminal, then prove the environment is isolated.

1. Create a project folder, run the \`venv\` commands above, and confirm \`which python\` (or \`where python\` on Windows) points inside \`.venv\`.
2. Write \`greet.py\` with a \`greet(name)\` function and a \`main()\` that asks for a name with \`input()\` and prints \`Hello, <name>!\`.
3. Put the prompt behind \`if __name__ == "__main__":\`, then import the file from a second script. The prompt should no longer run on import — explain why the guard changes the behaviour.

## Further reading

- [Python tutorial: using the interpreter](https://docs.python.org/3/tutorial/interpreter.html)
- [Python docs: venv — creation of virtual environments](https://docs.python.org/3/library/venv.html)`,
    },
    {
      slug: "values-and-types",
      title: "Values, variables and types",
      minutes: 16,
      summary: "Numbers, strings, booleans and the rules that govern them.",
      content: `## Why this matters

Most beginner bugs are not logic errors; they are type errors wearing a disguise. A price arrives as text, a division returns a float where you expected an int, or a comparison uses \`is\` and passes on your machine. Knowing exactly what each value is and how Python converts it turns those bugs into one-line fixes, and it is the vocabulary every later lesson builds on.

## Variables are names, not boxes

A variable in Python is a name bound to an object. There are no type declarations, but every value still has a type, and the type decides which operations are allowed.

~~~python
count = 3            # int
price = 19.99        # float
title = "Python"     # str
ready = True         # bool
nothing = None       # absence of a value

print(type(count).__name__, type(price).__name__)
print(isinstance(count, int), isinstance(ready, bool))
print(isinstance(ready, int))
~~~

That last line prints \`True\`: \`bool\` is a subclass of \`int\`, so \`True + True\` is \`2\`. It rarely matters, but it explains why \`isinstance(True, int)\` surprises people.

## Numbers

\`+\`, \`-\`, \`*\`, \`/\` return floats. \`//\` is floor division and \`%\` is the remainder. \`**\` is exponentiation. Integers have arbitrary precision, so huge values work without overflow.

~~~python
print(7 / 2, 7 // 2, 7 % 2, 2 ** 8)
print(2 ** 200 > 10 ** 60)
print(round(2.675, 2), f"{2.675:.2f}")
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(abs(-7), divmod(17, 5))
~~~

Floats are binary fractions, so most decimals cannot be stored exactly. \`0.1 + 0.2\` is \`0.30000000000000004\`, and even \`round(2.675, 2)\` gives \`2.67\` because the stored value is slightly below 2.675. Compare with \`math.isclose(a, b)\` and format for display instead of rounding for logic.

## Strings

Strings are immutable sequences of Unicode characters. Slicing uses \`start:stop\` and excludes the stop index.

~~~python
lang = "pyThOn"
print(lang.upper(), lang.lower())
print(lang[0:2], lang[::-1])
print("  padded  ".strip())
print("a,b,c".split(","))
print("-".join(["a", "b"]))
print("on" in lang)
~~~

Every string method returns a new string. Nothing mutates in place, so \`lang.upper()\` on its own line does nothing useful; assign the result.

## f-strings

~~~python
name = "Ada"
score = 91.4567
print(f"{name} scored {score:.1f}")
print(f"[{name:>10}]")
print(f"{42:05d}")
print(f"{1234567:,}")
print(f"{score=}")
~~~

The part after the colon is a format spec: \`.1f\` fixes one decimal, \`>10\` right-aligns in ten columns, \`05d\` zero-pads to five digits, \`, \` groups thousands. The \`=\` suffix prints the expression as well as its value, which is a quick debugging aid.

## Truthiness and None

~~~python
for value in ["0", "", 0, [], {}, None]:
    print(repr(value), bool(value))
~~~

Only empty strings, empty containers, \`0\`, \`None\` and \`False\` are falsy. The string \`"0"\` is truthy, and so is \`"False"\`. Test for \`None\` with \`is None\`, because \`is\` compares identity and \`None\` is a singleton.

## Converting between types

~~~python
raw = "  item: 42 "
number = int(raw.split(":")[1])
print(number + 8)
print(int("42"), float("3.5"), str(42), bool(0))
~~~

Python never silently adds a string to a number. Text from \`input()\`, a file or a web form must be converted explicitly, and \`int("3.5")\` raises \`ValueError\` rather than truncating — convert to \`float\` first when decimals are legal.

## Common mistakes

- **Using \`is\` to compare values.** CPython caches small integers and some strings, so \`a is b\` appears to work until it does not. Use \`==\` for values, \`is\` only for \`None\`, \`True\` and \`False\`.
- **Comparing floats with \`==\`.** \`0.1 + 0.2 == 0.3\` is \`False\`. Use \`math.isclose\` or compare cents as integers.
- **Expecting \`int("3.5")\` or \`int("42 ")\` to work.** The first raises \`ValueError\`; the second actually works because \`int\` tolerates surrounding whitespace — but \`float("1,5")\` does not.
- **Treating \`bool("False")\` as false.** Any non-empty string is truthy. Parse text explicitly with a comparison.

## What to notice

- A name is bound to an object; the object's type decides which operations are legal, and \`type()\` reports it.
- Ints are exact and unbounded, floats are binary approximations, and money should be stored as integer cents or \`Decimal\`.
- Only empty containers, \`0\`, \`None\` and \`False\` are falsy; every non-empty string is truthy.
- Strings are immutable, so every method returns a new value.

## Interview corner

### Why is \`0.1 + 0.2\` not \`0.3\`?

:::answer
Floats are stored as binary fractions with 53 bits of precision. 0.1 and 0.2 have no exact binary representation, so each is stored as the nearest representable value, and their sum lands one unit in the last place away from the nearest representation of 0.3. The result is 0.30000000000000004. Use \`math.isclose\` for comparisons and \`decimal.Decimal\` for money, where the input is parsed from a string to avoid the float step entirely.
:::

### What is the difference between \`is\` and \`==\`?

:::answer
\`==\` asks the objects whether their values are equal, calling \`__eq__\`. \`is\` asks whether two names refer to the same object in memory. Use \`is\` for singletons such as \`None\`, and \`==\` for numbers, strings, lists and everything else. Small integer and string interning can make \`is\` look correct for values, which is exactly why the bug survives testing and fails later.
:::

### Why are strings immutable, and what does that cost?

:::answer
Immutability makes strings hashable, so they can be dictionary keys and set members, and it makes them safe to share between parts of a program without defensive copies. The cost is that every modification allocates a new string: building a large string with \`+=\` in a loop copies the accumulated text each time and becomes quadratic. Collect the pieces in a list and call \`"".join(pieces)\` once.
:::

## Exercise

Given \`raw = "  item: 42 "\`, extract the number 42 as an int using \`strip\`, \`split\` and \`int\`. Then write \`parse_amount(text)\` that accepts strings like \`"1,299.50"\`, \`"  42 \\"\` and \`"$7.25"\`, returns a \`Decimal\` in cents-safe form, and raises \`ValueError\` with a readable message for anything else. Test it with \`"abc"\` and \`""\`.

## Further reading

- [Python docs: built-in types](https://docs.python.org/3/library/stdtypes.html)
- [Python tutorial: floating point arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html)
- [Python docs: string formatting](https://docs.python.org/3/library/string.html#format-specification-mini-language)`,
    },
    {
      slug: "control-flow-and-functions",
      title: "Control flow and functions",
      minutes: 18,
      summary: "Branching, loops, and functions you can actually reuse.",
      content: `## Why this matters

A script that only runs top to bottom cannot be tested, reused or reasoned about. Functions turn a sequence of statements into named pieces with inputs and outputs, and control flow decides which piece runs. This is the lesson where programs stop being transcripts and start having structure — and where the mutable-default bug, the most common Python interview question, lives.

## Branching

Python uses indentation instead of braces. \`elif\` and \`else\` are optional, and comparisons chain.

~~~python
score = 82

if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"

print(grade, 0 <= score <= 100)
print("pass" if score >= 60 else "fail")
~~~

The conditional expression \`a if condition else b\` is fine for one short choice. Beyond that, an \`if\` block reads better than a nested expression.

## Loops

\`for\` iterates over anything iterable: lists, strings, dictionaries, files, ranges.

~~~python
for index, name in enumerate(["ada", "grace"]):
    print(index, name)

for left, right in zip([1, 2, 3], ["a", "b", "c"]):
    print(left, right)

total = 0
for value in [3, 9, 4]:
    total += value
print(total)
~~~

\`range(3)\` yields 0, 1, 2. \`range(1, 10, 2)\` yields 1, 3, 5, 7, 9. Use \`enumerate\` instead of maintaining your own counter, and \`zip\` instead of indexing two lists in parallel. Pass \`strict=True\` to \`zip\` when unequal lengths should be an error rather than silently truncating.

## Loop control and the else clause

\`break\` leaves the loop, \`continue\` skips to the next iteration, and a loop's \`else\` runs only when no \`break\` happened.

~~~python
def first_negative(values):
    for value in values:
        if value < 0:
            print("found", value)
            break
    else:
        print("none found")

first_negative([3, -1, 4])
first_negative([3, 1, 4])
~~~

The \`else\` is not "run anyway"; it is "run if the loop finished without breaking". It removes the need for a \`found\` flag.

## Functions

~~~python
def area(width, height=1.0, *, label=None):
    """Return the area of a rectangle."""
    result = width * height
    if label:
        print(f"area of {label}: {result}")
    return result

print(area(3, 4))
print(area(3))
print(area(3, 4, label="desk"))
~~~

- Parameters after \`*\` are keyword-only, which makes call sites self-documenting.
- Default arguments are evaluated **once**, at definition time.
- A function without a \`return\` returns \`None\`.
- The first string literal is the docstring; \`help(area)\` prints it.

## The mutable default trap

~~~python
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("apple"))
print(add_item("pear"))

def add_item_safe(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item_safe("apple"))
print(add_item_safe("pear"))
~~~

The default list is created once when \`def\` runs and shared by every call, so the second call sees the first call's apple. \`None\` is immutable, so it is safe as the sentinel; build the real container inside.

## Returning several values

Python returns a tuple, which unpacks neatly:

~~~python
def min_max(values):
    return min(values), max(values)

low, high = min_max([3, 9, 4])
print(low, high)
~~~

Returning a tuple is not a special syntax; the comma creates it. For anything beyond two or three values, a \`dataclass\` or a dictionary names the fields and reads better at the call site.

## Scope

Names assigned inside a function are local. Reading an outer variable works; assigning to it needs \`global\` or \`nonlocal\`, and both usually mean a parameter should be passed instead.

~~~python
counter = 0

def bump():
    global counter
    counter += 1

bump()
print(counter)
~~~

> Prefer small functions with one job and a docstring. If you cannot name a function in a few words, it is doing too much.

## Common mistakes

- **Using a mutable default.** \`def f(items=[])\` shares one list across calls. Use \`None\` and create the list inside.
- **Forgetting \`return\`.** The function computes the right value, prints nothing, and returns \`None\`; the caller then fails on \`NoneType\`.
- **Assuming loop \`else\` runs when the loop body is empty.** It runs whenever the loop was not exited with \`break\`, including a zero-iteration loop.
- **Modifying a list while iterating over it.** Deleting items shifts the indices and skips elements. Build a new list or iterate over a copy.

## What to notice

- Indentation defines the block; comparisons chain, so \`0 <= score <= 100\` needs no \`and\`.
- Default arguments are evaluated once at definition time, which is why mutable defaults leak state between calls.
- \`enumerate\` and \`zip\` remove manual index bookkeeping and off-by-one errors.
- A function with no \`return\` returns \`None\`, and returning several values gives an unpackable tuple.

## Interview corner

### Why is \`def f(items=[])\` a bug?

:::answer
Defaults are evaluated once, when the \`def\` statement executes, and the same object is bound to every call that omits the argument. Appending to it therefore accumulates across calls and between unrelated callers. Use \`items=None\`, test with \`if items is None:\`, and assign a fresh list inside the body. The same applies to dictionaries, sets and any other mutable default.
:::

### What does a loop's \`else\` clause do?

:::answer
It runs after the loop completes normally, meaning no \`break\` executed. It does not run when the loop is left by \`break\`, \`return\` or an exception. It is most useful for searches: try every candidate, break on a match, and let \`else\` handle "nothing matched" without a flag variable.
:::

### When would you use \`*args\` and \`**kwargs\`?

:::answer
\`*args\` collects extra positional arguments into a tuple and \`**kwargs\` collects extra keyword arguments into a dict. They are for wrappers, decorators and forwarding calls to another function. In ordinary APIs, name the parameters explicitly: a signature is documentation, and a bare \`**kwargs\` hides which options are accepted and breaks editor completion.
:::

## Exercise

Write \`summarise(text)\` that returns a dictionary with \`words\` (word count), \`characters\` (character count), \`longest\` (the longest word) and \`unique\` (number of distinct lower-cased words). Handle empty or whitespace-only input without crashing — return zeros and an empty string. Add a docstring and a keyword-only argument \`ignore_case=True\`.

## Further reading

- [Python tutorial: control flow tools](https://docs.python.org/3/tutorial/controlflow.html)
- [Python docs: defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)`,
    },
    {
      slug: "collections-and-comprehensions",
      title: "Lists, dictionaries and comprehensions",
      minutes: 20,
      summary: "The four containers that carry most Python programs.",
      content: `## Why this matters

Almost every program is a container plus a loop. The choice between a list, tuple, dict and set decides whether a lookup is constant or linear, whether an order is preserved, and whether a bug is even possible. Comprehensions then compress the common "build a new container from an old one" loop into one readable line — and, used carelessly, hide an O(n²) scan inside what looks like a single expression.

## Lists — ordered and mutable

~~~python
stack = [1, 2, 3]
stack.append(4)
print(stack, stack.pop())
stack[0] = 10
print(stack, len(stack), sorted(stack), stack)
stack.sort(reverse=True)
print(stack)
~~~

Slicing copies: \`stack[1:]\` returns a new list, and \`stack[::-1]\` is a reversed copy. Delete with \`del stack[0]\` or \`stack.remove(value)\`. \`append\` and \`pop()\` at the end are O(1); \`insert(0, x)\` and \`pop(0)\` are O(n) because every later element shifts.

## Tuples — ordered and immutable

Good for fixed records and as dictionary keys:

~~~python
point = (4.0, 7.5)
x, y = point
print(x, y, point[0])
print({(0, 0): "origin"}[(0, 0)])
print(len(point), point.count(4.0))
~~~

A one-element tuple needs the comma: \`(5,)\`, not \`(5)\`. Unpacking works anywhere an iterable appears, including \`for\` targets and function returns.

## Dictionaries — key to value

~~~python
user = {"name": "Ada", "role": "engineer"}
print(user["name"], user.get("age", 0), "role" in user)
user["age"] = 36
for key, value in user.items():
    print(key, value)
print(list(user), list(user.values()))
~~~

Since Python 3.7 dictionaries remember insertion order. \`.keys()\`, \`.values()\` and \`.items()\` are views: they reflect later changes instead of copying. \`user["missing"]\` raises \`KeyError\`; \`user.get("missing", 0)\` returns the default.

Two dict methods earn their keep in loops:

~~~python
from collections import Counter, defaultdict

votes = Counter(["ada", "grace", "ada"])
print(votes, votes.most_common(1))

by_role = defaultdict(list)
for name, role in [("Ada", "eng"), ("Grace", "eng"), ("Alan", "math")]:
    by_role[role].append(name)
print(dict(by_role))
~~~

\`Counter\` counts hashable items in one pass. \`defaultdict(list)\` removes the "if key not in dict: dict[key] = []" preamble. Plain \`dict.setdefault(key, []).append(x)\` does the same without the import.

## Sets — uniqueness

~~~python
tags = {"python", "backend"}
tags.add("automation")
print(len(tags), "python" in tags)
print(sorted(set([3, 1, 3, 2])))
print(list(dict.fromkeys([3, 1, 3, 2])))
print({"a", "b"} | {"b", "c"}, {"a", "b"} & {"b", "c"})
~~~

Sets are unordered and hold each value once. \`list(set(items))\` de-duplicates but loses order; \`list(dict.fromkeys(items))\` keeps first-seen order. Sets support union \`|\`, intersection \`&\`, difference \`-\` and symmetric difference \`^\`.

## Comprehensions

A comprehension builds a new container from an existing one in a single expression.

~~~python
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
by_length = {word: len(word) for word in ["a", "bb", "ccc"]}
print(squares, evens, by_length)
print(sum(n * n for n in range(10)))
print({n % 3 for n in range(10)})
~~~

The last two are a generator expression and a set comprehension. The generator feeds \`sum\` without building a list, so memory stays flat.

The rule: use a comprehension when it stays readable on one line. Nested comprehensions with two filters usually deserve a loop with names.

## Choosing a container

- Need order and change → \`list\`
- Need a fixed record or a dict key → \`tuple\`
- Need lookup by key → \`dict\`
- Need membership tests and uniqueness → \`set\`

> \`list.index\` and \`in\` on a list are linear scans. If you check membership inside a loop, convert to a set first — that turns an O(n²) loop into O(n).

## Mutating while iterating

~~~python
values = [1, 2, 3, 4]
for value in values:
    if value % 2 == 0:
        values.remove(value)
print(values)

cleaned = [value for value in [1, 2, 3, 4] if value % 2 != 0]
print(cleaned)
~~~

The first loop prints \`[1, 3]\` here but only by luck: removing an element shifts the next one left, so a run like \`[2, 4, 6]\` skips 4. Build a new list instead, or iterate over \`values[:]\` when you must mutate in place.

## Common mistakes

- **Writing \`xs = xs.sort()\`.** \`sort\` returns \`None\`; use \`xs.sort()\` on its own line or \`xs = sorted(xs)\`.
- **Using a list as a dictionary key.** Keys must be hashable, which rules out lists, dicts and sets. Convert to a tuple first.
- **Relying on set order.** Sets are unordered by contract; sort before printing or comparing to a list.
- **Checking membership against a list inside a loop.** Convert once to a set, or the loop is quadratic.

## What to notice

- Lists mutate, tuples do not; dicts keep insertion order since Python 3.7; sets are unordered.
- A comprehension builds a new container in one expression — generator expressions avoid building the list at all.
- Membership tests on lists are O(n); convert to a set when you check inside a loop.
- \`append\`/\`pop()\` at the end of a list are O(1); anything at the front is O(n).

## Interview corner

### When would you choose a tuple over a list?

:::answer
When the number of fields is fixed and the value is a record: coordinates, a database row, a dictionary key. Tuples are immutable, so they are hashable and can key a dict or join a set, and their fixed size documents intent. A list is for a collection that grows or shrinks. Performance is a secondary reason: tuples are slightly smaller and faster to create, but the design signal matters more.
:::

### How do you de-duplicate a list while keeping its order?

:::answer
\`list(dict.fromkeys(items))\`. Since Python 3.7 a dict preserves insertion order, and inserting an existing key does not move it, so the result keeps the first occurrence of each value. \`list(set(items))\` is shorter but loses order. Both require hashable elements; for unhashable items, keep a seen list or serialize each item to a hashable key first.
:::

### When is a comprehension a bad idea?

:::answer
When it stops fitting on one line, when it nests two loops plus a filter, or when it has side effects such as printing or appending to an outer list. A comprehension should read as "build this from that"; if the reader has to simulate indices, a named loop is clearer. Also prefer a generator expression over a list comprehension when the consumer only iterates once, because it avoids allocating the whole list.
:::

## Exercise

Given a list of orders like \`{"customer": "ada", "total": 42}\`, build a dictionary of total spend per customer, then print the top customer using \`max(... , key=...)\`. Add a second function that returns only customers who spent more than 100, sorted by spend descending, and use \`collections.Counter\` to count how many orders each customer placed.

## Further reading

- [Python tutorial: data structures](https://docs.python.org/3/tutorial/datastructures.html)
- [Python docs: collections — container datatypes](https://docs.python.org/3/library/collections.html)`,
    },
    {
      slug: "strings-and-text",
      title: "Strings and text processing",
      minutes: 16,
      summary: "Clean, split, format and parse text without the usual traps.",
      content: `## Why this matters

Most real input arrives as text: configuration files, CSV exports, log lines, form fields, API responses. Cleaning and parsing that text is the first step of nearly every script, and the difference between a fragile parser and a robust one is usually a handful of methods used correctly. Formatting is the other half — a report nobody can read is not finished.

## Strings are immutable sequences

~~~python
word = "programming"
print(word[:7], word[7:], word[::-1], word[::2])
print(word[1:4])
try:
    word[0] = "P"
except TypeError as err:
    print("immutable:", err)
~~~

Every operation returns a new string. Slicing never raises for out-of-range indices; it clamps. Indexing does raise \`IndexError\` past the end.

## The methods you will use daily

~~~python
text = "  Hello, World!  "
print(repr(text.strip()))
print(text.strip().lower())
print("report.txt".endswith(".txt"), "report.csv".startswith("rep"))
print("a-b-c".split("-"), "-".join(["a", "b", "c"]))
print("hello".replace("l", "L"))
print("banana".find("na"), "banana".count("a"))
~~~

- \`strip()\` removes whitespace from both ends; \`lstrip\` and \`rstrip\` do one side.
- \`split(sep)\` cuts on an exact separator; \`split()\` with no argument splits on any run of whitespace and drops empty pieces.
- \`join\` is the inverse of \`split\` and the correct way to build a string from many pieces.
- \`find\` returns -1 when absent; \`index\` raises \`ValueError\`. Prefer \`in\` when you only need a yes or no.

## Formatting with f-strings

~~~python
name, score = "Ada", 91.4567
print(f"{name} scored {score:.1f}")
print(f"|{name:>8}|{name:<8}|{name:^8}|")
print(f"{42:05d} {1234567:,} {0.875:.1%}")
print(f"{score=}")
~~~

The format spec after the colon handles alignment, width, padding, thousands separators and percentages. For tables, compute the column width once instead of hard-coding it, or the first long value breaks the alignment.

## Parsing a record

~~~python
record = "ada|engineer|42"
name, role, score = record.split("|")
print(name, role, int(score) + 8)

raw = " line one \\n\\n line two\\n"
print([line.strip() for line in raw.splitlines() if line.strip()])
print("https://example.com".removeprefix("https://"))
print("xxhixx".strip("x"))
~~~

\`splitlines()\` handles \`\\n\`, \`\\r\\n\` and the other line endings without leaving a trailing empty string. \`removeprefix\` and \`removesuffix\` (3.9+) do what people expect from \`strip\`; \`strip("x")\` removes any number of x characters from both ends, not the prefix.

## Encodings, just enough

~~~python
text = "café 🙂"
print(len(text), len(text.encode("utf-8")))
print(text.encode("utf-8")[:4])
print("caf\\u00e9" == "café")
~~~

\`len\` counts Unicode code points, not bytes; an emoji costs one code point and four UTF-8 bytes. Always pass \`encoding="utf-8"\` when opening text files, because the platform default differs between Windows and Linux and produces mojibake that is hard to trace back.

## Common mistakes

- **Using \`strip("prefix")\` to remove a prefix.** It removes any of those characters from both ends. Use \`removeprefix\`/\`removesuffix\`.
- **Building a large string with \`+=\` in a loop.** Each concatenation copies the accumulated text, so the loop is quadratic. Append to a list and \`join\` once.
- **Comparing with \`is\`.** Identity is not equality, and interning makes the bug intermittent. Use \`==\`, and \`casefold()\` for case-insensitive comparison.
- **Assuming \`split(" ")\` and \`split()\` are the same.** The first leaves empty strings for repeated spaces; the second collapses runs of whitespace.

## What to notice

- Strings are immutable: every method returns a new string, and \`join\` is the efficient way to combine many.
- Slicing clamps out-of-range indices; indexing raises, and negative indices count from the end.
- \`split()\` with no separator is the right tool for human-written whitespace; \`split(sep)\` is for machine formats.
- Text and bytes are different: \`len\` counts characters, encoding decides the bytes, and file I/O needs an explicit encoding.

## Interview corner

### Why is \`"".join(pieces)\` faster than \`+= \` in a loop?

:::answer
Strings are immutable, so each \`+\` allocates a new string and copies both operands. Building n pieces that way copies 1 + 2 + ... + n characters, which is O(n²) in total length. \`join\` first computes the total size, allocates once, and copies each piece into place, which is O(n). The same reasoning applies to bytes and to any immutable sequence.
:::

### How do you reverse the words in a sentence without reversing the letters?

:::answer
Split on whitespace, reverse the list of words, then join with a single space: \`" ".join(sentence.split()[::-1])\`. Using \`split()\` rather than \`split(" ")\` collapses repeated spaces and drops leading and trailing ones, which is usually what a human means. If the original spacing must be preserved exactly, the problem becomes a manual scan and is a different exercise.
:::

### What does it mean that strings are Unicode code points?

:::answer
A Python 3 \`str\` is a sequence of Unicode code points, so indexing and \`len\` count characters rather than bytes. Most characters are one code point; an emoji with a skin-tone modifier or a family sequence can be several. Bytes appear only after encoding, and then one character may be one to four UTF-8 bytes. That is why slicing bytes can cut a character in half and produce a decode error.
:::

## Exercise

Write \`slugify(title)\` that lower-cases text, replaces runs of non-alphanumeric characters with a single hyphen, strips leading and trailing hyphens, and returns at most 60 characters without ending in a hyphen. Then write \`word_counts(text)\` that returns the five most common lower-cased words, ignoring punctuation, and print the result as an aligned two-column table.

## Further reading

- [Python docs: string methods](https://docs.python.org/3/library/stdtypes.html#string-methods)
- [Python docs: format specification mini-language](https://docs.python.org/3/library/string.html#format-specification-mini-language)`,
    },
    {
      slug: "classes-and-objects",
      title: "Classes, objects and dataclasses",
      minutes: 18,
      summary: "Model state and behaviour without writing boilerplate.",
      content: `## Why this matters

Functions carry behaviour; classes carry behaviour **and** the state it operates on. Once a program has more than a couple of related values — an account with a balance and a history, a task with a title and tags — passing dictionaries between functions stops scaling: nothing validates the shape, nothing stops a typo, and every function repeats the same key checks. A small class fixes all three, and \`dataclasses\` removes the boilerplate that used to make classes expensive to write.

## The smallest useful class

~~~python
class Task:
    def __init__(self, title, done=False):
        self.title = title
        self.done = done

    def complete(self):
        self.done = True
        return self

    def __repr__(self):
        return f"Task(title={self.title!r}, done={self.done!r})"

task = Task("write tests")
print(task)
print(task.complete())
~~~

\`__init__\` runs when you call the class and receives the new object as \`self\`. Every method's first parameter is that same object. \`__repr__\` is what the REPL and \`print\` of a container show; without it you get \`<Task object at 0x...>\`, which tells you nothing.

## Dataclasses remove the boilerplate

~~~python
from dataclasses import dataclass, field

@dataclass
class Task:
    title: str
    done: bool = False
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not self.title.strip():
            raise ValueError("title must not be empty")

    def complete(self):
        self.done = True
        return self

task = Task("write tests", tags=["python"])
print(task)
print(task.complete().done)
print(task == Task("write tests", True, ["python"]))
~~~

\`@dataclass\` generates \`__init__\`, \`__repr__\` and \`__eq__\` from the annotations. \`__post_init__\` runs at the end of the generated constructor, which is where validation belongs. Mutable fields need \`field(default_factory=list)\`; a plain \`tags: list = []\` is the mutable-default bug from the functions lesson, and the decorator raises on it.

## Validation with properties

~~~python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amount
        return self._balance

    def __repr__(self):
        return f"Account(owner={self.owner!r}, balance={self._balance})"

account = Account("Ada", 50)
print(account, account.balance)
print(account.deposit(25))
try:
    account.deposit(-5)
except ValueError as err:
    print("rejected:", err)
~~~

A property looks like an attribute but runs code, so \`account.balance = 10**9\` fails with \`AttributeError\` unless you define a setter. That is the point: the invariant "balance only changes through checked operations" is enforced by the class rather than by convention.

## Class attributes versus instance attributes

~~~python
class Counter:
    count = 0

    def __init__(self):
        self.count += 1

print(Counter.count)
first, second = Counter(), Counter()
print(first.count, second.count, Counter.count)
~~~

\`self.count += 1\` reads the class attribute, adds one, then creates an **instance** attribute that shadows it. The class value stays 0. A mutable class attribute is worse: every instance shares the same list, which is why \`self.items = []\` belongs in \`__init__\`.

## Inheritance, briefly

~~~python
class Shape:
    def area(self):
        raise NotImplementedError

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

for shape in [Square(3), Square(4)]:
    print(shape.area())
~~~

Subclassing shares behaviour and lets one loop treat different objects the same way. Prefer composition — an object that **has** a helper — until shared behaviour is genuinely repeated; deep hierarchies are hard to change. The full treatment lives in the OOP course.

## Common mistakes

- **Forgetting \`self\` in the method signature.** The call passes the instance automatically, so a missing parameter shifts every argument by one.
- **Using a mutable class attribute for per-instance state.** All instances share it. Assign in \`__init__\`.
- **Writing \`tags: list = []\` in a dataclass.** The decorator refuses; use \`field(default_factory=list)\`.
- **Comparing objects with \`is\`.** Two equal objects are different instances. Dataclasses give you \`==\`; plain classes need \`__eq__\`.

## What to notice

- \`__init__\` initialises an existing object; \`__new__\` creates it, and you almost never need to write it.
- \`@dataclass\` derives \`__init__\`, \`__repr__\` and \`__eq__\` from annotations; validation goes in \`__post_init__\`.
- A property turns attribute access into a method call, which is how a class protects an invariant.
- Instance attributes shadow class attributes; mutable class attributes are shared state in disguise.

## Interview corner

### What is the difference between a class attribute and an instance attribute?

:::answer
A class attribute is defined on the class and shared by every instance that has not shadowed it. An instance attribute lives in the object's \`__dict__\` and is created by assignment, usually in \`__init__\`. Reading falls back to the class, but writing through \`self\` creates an instance attribute, so \`self.count += 1\` never changes \`Class.count\`. Mutable class attributes are the dangerous case, because appending to the shared list affects every instance.
:::

### When should you use a dataclass instead of a plain class?

:::answer
When the class is primarily a record: named fields, equality by value, a readable representation, little or no custom behaviour. The decorator writes those methods correctly and keeps them in sync with the annotations. Use a plain class when construction is complex, when you need a custom \`__init__\` with positional logic, or when the object is mostly behaviour. \`frozen=True\` gives immutability and hashability when the record should not change after creation.
:::

### What is the difference between \`__str__\` and \`__repr__\`?

:::answer
\`__repr__\` is the developer-facing representation: unambiguous, ideally something that looks like the constructor call, used by the REPL and inside containers. \`__str__\` is the user-facing form, used by \`print\` and \`f"{obj}"\`, and falls back to \`__repr__\` when absent. Dataclasses generate a useful \`__repr__\` and leave \`__str__\` alone. Keep \`__repr__\` free of side effects and expensive queries, because debuggers call it.
:::

## Exercise

Write a \`BankAccount\` class with an owner, a balance in integer cents, and a list of transactions. \`deposit(amount)\` and \`withdraw(amount)\` must reject non-positive amounts and overdrafts with \`ValueError\`, record every successful operation, and return the new balance. Add a read-only \`balance\` property and a \`statement()\` method that returns one aligned line per transaction. Write a short script that exercises the happy path and both failure paths.

## Further reading

- [Python tutorial: classes](https://docs.python.org/3/tutorial/classes.html)
- [Python docs: dataclasses](https://docs.python.org/3/library/dataclasses.html)`,
    },
    {
      slug: "files-errors-and-modules",
      title: "Files, errors and modules",
      minutes: 18,
      summary: "Reading data, failing gracefully and splitting code across files.",
      content: `## Why this matters

Programs that only work on hard-coded values are demos. The moment a script reads a config file, imports a CSV or calls an API, three new failure modes appear: the file is missing, the data is malformed, or the process lacks permission. Handling them deliberately — with context managers and narrow exceptions — is what separates a script you can run twice from one that leaves half-written files behind.

## Reading and writing files

Always use \`with\`, which closes the file even if an exception is raised.

~~~python
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "notes.txt"
    path.write_text("first line\\nsecond line\\n", encoding="utf-8")
    print(path.read_text(encoding="utf-8").splitlines())

    with path.open(encoding="utf-8") as fh:
        for line in fh:
            print(repr(line.rstrip()))
~~~

For large files, iterate line by line instead of calling \`read()\` — memory stays flat no matter how big the file is. Modes: \`r\` read, \`w\` truncate and write, \`a\` append, \`x\` create-only, \`b\` binary (then the data is bytes and no encoding applies).

\`pathlib.Path\` replaces most string path juggling: \`/\` joins, \`.suffix\`, \`.stem\`, \`.parent\` and \`.rglob()\` work the same on every platform.

## JSON, the default data format

~~~python
import json

payload = {"name": "Ada", "tags": ["math"], "active": True}
text = json.dumps(payload, indent=2)
print(text)
print(json.loads(text)["tags"])

try:
    json.dumps({"tags": {"math", "logic"}})
except TypeError as err:
    print("cannot serialise:", err)
~~~

\`json.dumps\` writes text, \`json.dump\` writes to a file object. Sets, tuples (they become lists), dates and custom objects are not JSON types; convert them to lists, strings or ISO dates first.

## Exceptions

An error is an object you can catch. Never use a bare \`except:\` — it hides typos and Ctrl+C.

~~~python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError(f"insufficient funds: {amount} > {balance}")
    return balance - amount

try:
    print(withdraw(50, 20))
    print(withdraw(50, 80))
except ValueError as err:
    print("caught:", err)
else:
    print("no error happened")
finally:
    print("always runs")
~~~

The four blocks have distinct jobs: \`try\` holds the risky call, \`except\` handles a specific failure, \`else\` runs only on success, \`finally\` always runs and is where cleanup belongs. Catching \`ValueError\` and letting \`TypeError\` propagate is deliberate: you handle what you understand and keep the traceback for the rest.

## Custom exceptions and chaining

~~~python
import json

class ConfigError(ValueError):
    """Raised when a configuration file cannot be used."""

def load_config(text):
    try:
        return json.loads(text)
    except json.JSONDecodeError as err:
        raise ConfigError("config is not valid JSON") from err

try:
    load_config("{oops}")
except ConfigError as err:
    print(err, "caused by", type(err.__cause__).__name__)
~~~

\`raise ... from err\` keeps the original exception as \`__cause__\`, so the traceback shows both: the domain error you designed and the low-level error that triggered it.

## Modules and packages

Any \`.py\` file is a module. Import from it by filename:

~~~text
# billing.py
def total(items):
    return sum(item["price"] for item in items)

# app.py
from billing import total

print(total([{"price": 5}, {"price": 7}]))
~~~

A directory with \`__init__.py\` becomes a package, and \`from shop.billing import total\` walks the package path. Run modules with \`python -m shop.cli\` rather than by file path: the package root lands on \`sys.path\`, so absolute imports work.

> Project layout that scales: \`src/app/\` for code, \`tests/\` for tests, \`requirements.txt\` at the root, a \`README\` with the setup commands.

## Common mistakes

- **A bare \`except:\`.** It catches \`KeyboardInterrupt\` and \`SystemExit\` too, so Ctrl+C stops working, and it hides programming errors as if they were expected.
- **Catching \`Exception\` and printing "something went wrong".** The traceback is the useful part; log it or let it propagate.
- **Forgetting \`encoding="utf-8"\`.** The default differs by platform, so the same file reads correctly on Linux and raises or mojibakes on Windows.
- **Naming a file after a standard module.** A local \`random.py\` or \`json.py\` shadows the real one, and the import error points somewhere confusing.

## What to notice

- \`with\` closes the file even when an exception is raised; iterating a file object keeps memory flat.
- Catch the narrowest exception you can handle, and let the rest propagate with its traceback.
- \`else\` runs only on success, \`finally\` always runs, and \`raise ... from\` preserves the original cause.
- \`__name__ == "__main__"\` runs only on direct execution, which is what makes a module importable and testable.

## Interview corner

### What is the difference between EAFP and LBYL?

:::answer
LBYL — look before you leap — checks preconditions first: \`if path.exists(): open(path)\`. EAFP — easier to ask forgiveness than permission — tries the operation and catches the specific error. Python style favours EAFP because the check and the action are not atomic: a file can disappear between \`exists()\` and \`open()\`, so the check gives false confidence. The exception is when the check is cheap, the failure is expensive, or you need a different message for each condition.
:::

### Why is a bare \`except:\` dangerous?

:::answer
It catches everything, including \`KeyboardInterrupt\` and \`SystemExit\`, so the program ignores Ctrl+C and refuses to exit cleanly. It also turns programming mistakes — a misspelled variable raising \`NameError\` — into a silently handled "error", which hides the bug at exactly the moment you need to see it. Catch the specific classes you can handle, and use \`except Exception\` only at a top-level boundary where you log and re-raise.
:::

### When should cleanup go in \`finally\` rather than after the \`try\`?

:::answer
Whenever it must run even if an exception escapes or a \`return\` happens inside the block. A lock release, a temporary file deletion or a connection close belongs in \`finally\` (or in a context manager, which is the cleaner form). Code placed after the \`try\` is skipped when an exception propagates, so the resource leaks precisely in the failure case you were guarding against.
:::

## Exercise

Write a script that reads a CSV of names and emails, reports any line missing a column with its line number, and writes valid rows to \`clean.csv\`. Use \`csv.reader\` with an explicit \`encoding="utf-8"\` and \`newline=""\`, raise a custom \`InvalidRow(ValueError)\` for a bad line, and make sure a missing input file produces a readable message instead of a traceback.

## Further reading

- [Python tutorial: reading and writing files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)
- [Python tutorial: errors and exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Python docs: pathlib](https://docs.python.org/3/library/pathlib.html)`,
    },
    {
      slug: "testing-and-debugging",
      title: "Testing and debugging",
      minutes: 16,
      summary: "Prove the code works, then find it fast when it does not.",
      content: `## Why this matters

You will change this code again, and the only question that matters then is whether you broke something. A handful of tests answers it in seconds. Debugging is the other half of the same skill: when a test fails, you need to read a traceback, inspect real values and narrow the failure to one line instead of guessing. Both are expected in interviews and in every job that ships code.

## Start with a pure function

Testing is easy when the logic does not depend on the clock, the network or the filesystem. This parser is the kind of function you can test exhaustively:

~~~python
import re

def parse_duration(text):
    """Turn '1h30m' into seconds, or raise ValueError."""
    match = re.fullmatch(r"(?:(\\d+)h)?(?:(\\d+)m)?(?:(\\d+)s)?", text.strip())
    if not text.strip() or not match:
        raise ValueError(f"invalid duration: {text!r}")
    hours, minutes, seconds = (int(part) if part else 0 for part in match.groups())
    return hours * 3600 + minutes * 60 + seconds

print(parse_duration("1h30m"), parse_duration("45s"), parse_duration("2m"))
~~~

Because it returns a value and raises on bad input, every case is a one-line assertion. Functions that print or write files are harder to test; the fix is to separate the calculation from the I/O and test the calculation.

## Assertions and edge cases

~~~python
def average(values):
    if not values:
        raise ValueError("average of empty sequence")
    return sum(values) / len(values)

assert average([2, 4, 6]) == 4
assert average([5]) == 5
try:
    average([])
except ValueError:
    print("empty input rejected")
else:
    raise AssertionError("empty input should have raised")
~~~

\`assert\` is a quick check, not a test suite: assertions are removed when Python runs with \`-O\`, and a failure stops at the first one. They are still useful inside scripts and for documenting invariants.

## unittest, in the standard library

~~~python
import re
import unittest

def parse_duration(text):
    match = re.fullmatch(r"(?:(\\d+)h)?(?:(\\d+)m)?(?:(\\d+)s)?", text.strip())
    if not text.strip() or not match:
        raise ValueError(f"invalid duration: {text!r}")
    hours, minutes, seconds = (int(part) if part else 0 for part in match.groups())
    return hours * 3600 + minutes * 60 + seconds

class TestParseDuration(unittest.TestCase):
    def test_hours_and_minutes(self):
        self.assertEqual(parse_duration("1h30m"), 5400)

    def test_single_units(self):
        for text, expected in [("45s", 45), ("2m", 120), ("1h", 3600)]:
            with self.subTest(text=text):
                self.assertEqual(parse_duration(text), expected)

    def test_rejects_garbage(self):
        for text in ["", "soon", "1h30"]:
            with self.subTest(text=text):
                with self.assertRaises(ValueError):
                    parse_duration(text)

if __name__ == "__main__":
    unittest.main(argv=["test"], exit=False)
~~~

Each test name states a behaviour, not a method. \`subTest\` keeps going after one case fails and reports which input broke. \`pytest\` users write the same logic as plain functions with \`assert\`, but \`unittest\` needs no install and is always available.

## Reading a traceback

~~~text
Traceback (most recent call last):
  File "report.py", line 12, in <module>
    print(total_for("ada"))
  File "report.py", line 8, in total_for
    return totals[customer]
KeyError: 'ada'
~~~

Read it bottom-up. The last line is the exception and its message; the frame above it is where it was raised; the frames below are the calls that led there. Here the bug is a missing key, not the \`print\` — the traceback names the exact line and the value. Never paste only the top line into a search; the bottom is the part that matters.

## Breakpoints and logging

\`breakpoint()\` drops you into \`pdb\` at that line. The commands worth memorising: \`n\` next line, \`s\` step into a call, \`c\` continue, \`p expression\` print a value, \`l\` list the source, \`q\` quit. It only works in a terminal, so it is not shown in a runnable block here.

For anything that happens over time, logging beats print:

~~~python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s %(message)s")
log = logging.getLogger("report")

log.debug("not shown at INFO level")
log.info("starting import")
log.warning("3 rows skipped")
~~~

A logger carries a name, a level and a destination, so you can turn detail on and off without editing every line. \`print\` writes to stdout and mixes with program output; logging writes to stderr by default and can be filtered.

## Common mistakes

- **Testing only the happy path.** The bugs live in empty input, one element, duplicates, negatives and malformed text.
- **Tests that depend on each other or on execution order.** Each test must create its own state.
- **Comparing floats with \`assertEqual\`.** Use \`assertAlmostEqual\` or compare rounded values.
- **Catching an exception in a test and doing nothing.** If the call was supposed to raise, use \`assertRaises\`; otherwise a silent catch makes the test pass for the wrong reason.

## What to notice

- A test is a claim about behaviour: arrange the input, act once, assert the result.
- Pure functions are cheap to test; push I/O and clock reads to the edges of the program.
- The bottom of a traceback names the failure and the exact line; the frames below show the call path.
- \`breakpoint()\` and logging inspect real values, which beats guessing from the source.

## Interview corner

### What makes a good unit test?

:::answer
It is fast, deterministic and independent: no network, no shared database, no reliance on the current time or on another test's leftovers. It tests one behaviour, with a name that states that behaviour, and it fails with a message that identifies the input. Good tests cover the boundaries — empty, one, many, invalid — because those are where implementations diverge. Coverage percentage is a weak proxy; a test that asserts nothing still counts.
:::

### How do you test code that reads files or calls an API?

:::answer
Separate the decision from the effect. Parse and validate in a pure function that takes text or data, and test that directly. The thin shell that opens the file or performs the request is covered by one integration test, or by injecting a fake — pass a function or an object that returns canned data. In Python, \`unittest.mock.patch\` can replace the call, but dependency injection keeps the test readable and does not depend on where the name was imported.
:::

### A test fails intermittently. How do you debug it?

:::answer
Look for shared state and non-determinism: test order, a module-level cache, the clock, random without a seed, a real network call, or parallel workers sharing a fixture. Reproduce it by running the test alone and then in the full suite; the difference identifies the dependency. Log the inputs and the intermediate values at the failure point, and make the test create everything it needs so it cannot inherit state from a neighbour.
:::

## Exercise

Write tests for \`parse_duration("1h30m")\` before writing the implementation: at least one test per accepted unit, one for a combination, and one for each rejected form (empty string, missing unit, letters). Then implement it with a regular expression and run the suite with \`python -m unittest\`. Finally, introduce a deliberate bug and confirm a test catches it — a test that cannot fail proves nothing.

## Further reading

- [Python docs: unittest](https://docs.python.org/3/library/unittest.html)
- [Python docs: pdb — the Python debugger](https://docs.python.org/3/library/pdb.html)
- [Python docs: logging](https://docs.python.org/3/library/logging.html)`,
    },
    {
      slug: "standard-library-tour",
      title: "A tour of the standard library",
      minutes: 16,
      summary: "Pathlib, JSON, CSV, dates, collections, itertools and argparse.",
      content: `## Why this matters

Python ships with a large standard library, and most "I need a package for that" moments are already covered. Knowing what exists changes the code you write: paths become \`pathlib\` objects instead of string concatenation, dates become aware datetimes instead of arithmetic on strings, and a script becomes a real command-line tool with \`argparse\` in twenty lines. It also means fewer dependencies to audit and install.

## pathlib for paths

~~~python
from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "reports").mkdir()
    path = root / "reports" / "day.txt"
    path.write_text("42\\n", encoding="utf-8")
    print(path.name, path.stem, path.suffix, path.parent.name)
    print([item.name for item in root.rglob("*.txt")])
    print(path.read_text(encoding="utf-8").strip())
~~~

\`/\` joins without worrying about separators. \`read_text\` and \`write_text\` are the one-line forms of the open/close pattern, and \`rglob\` searches recursively.

## JSON and CSV

~~~python
import csv
import json
from io import StringIO

payload = {"name": "Ada", "tags": ["math"], "active": True}
print(json.loads(json.dumps(payload))["tags"])

raw = "name,total\\nada,42\\ngrace,17\\n"
for row in csv.DictReader(StringIO(raw)):
    print(row["name"], int(row["total"]) + 1)

out = StringIO()
writer = csv.DictWriter(out, fieldnames=["name", "total"])
writer.writeheader()
writer.writerow({"name": "alan", "total": 9})
print(out.getvalue().strip())
~~~

\`csv\` handles quoted fields, embedded commas and line endings that \`split(",")\` gets wrong. When opening a real file for CSV, pass \`newline=""\` so the module controls line endings on every platform.

## Dates and times

~~~python
from datetime import date, datetime, timedelta, timezone

start = date(2026, 1, 31)
print(start + timedelta(days=1))
print((date(2026, 3, 1) - start).days)

now = datetime.now(timezone.utc)
print(now.tzinfo is not None, now.strftime("%Y-%m-%d %H:%M"))
print(datetime.fromisoformat("2026-02-03T10:15:00+00:00").hour)
~~~

Use timezone-aware datetimes for anything stored or compared. \`datetime.utcnow()\` is deprecated in 3.12 because it returns a naive value; \`datetime.now(timezone.utc)\` is the replacement. \`timedelta\` does calendar-safe arithmetic for days and seconds, though months and years need care.

## collections and itertools

~~~python
from collections import Counter, deque
from itertools import groupby, islice

print(Counter("banana").most_common(2))

recent = deque(maxlen=3)
for number in range(5):
    recent.append(number)
print(list(recent))

rows = [("a", 1), ("a", 2), ("b", 3)]
for key, group in groupby(rows, key=lambda row: row[0]):
    print(key, sum(value for _, value in group))

print(list(islice(range(10), 2, 5)))
~~~

\`deque(maxlen=n)\` is a bounded buffer: appending past the limit drops the oldest item. \`groupby\` only groups **adjacent** equal keys, so sort first. \`islice\` slices any iterator without materialising it.

## Randomness with a seed

~~~python
import random

rng = random.Random(7)
print([rng.randint(1, 6) for _ in range(5)])
print(rng.choice(["rock", "paper", "scissors"]))
deck = list(range(5))
rng.shuffle(deck)
print(deck)
~~~

A private \`Random\` instance is the testable form: the same seed gives the same sequence, and it does not disturb the global generator other code may be using. \`random\` is not suitable for passwords or tokens; use \`secrets\` for those.

## argparse for command-line tools

~~~python
import argparse

parser = argparse.ArgumentParser(description="Record an expense")
parser.add_argument("amount", type=float, help="amount spent")
parser.add_argument("--category", default="misc", help="budget category")
args = parser.parse_args(["12.50", "--category", "food"])
print(args.amount, args.category)
~~~

\`argparse\` produces \`--help\`, validates types, and reports a usage error with exit code 2. Subcommands via \`add_subparsers\` are how a script grows into \`notes add\`, \`notes list\` and \`notes remove\` without a pile of \`if argv[1] == ...\` branches.

## Common mistakes

- **Serialising a set or a date with \`json.dumps\`.** Convert to a list or an ISO string first; the error is a \`TypeError\`, not silent corruption.
- **Using naive datetimes.** Without a timezone, comparisons and storage are ambiguous. Prefer \`datetime.now(timezone.utc)\`.
- **Calling \`random.seed()\` globally in a library.** It changes every other consumer's sequence. Create a local \`Random\`.
- **Parsing CSV with \`split(",")\`.** Quoted commas and embedded newlines break it; use the \`csv\` module.

## What to notice

- The standard library covers paths, JSON, CSV, dates, counters, iterators and argument parsing, so check it before adding a dependency.
- \`Path\` objects compose with \`/\` and carry their own read/write helpers.
- JSON supports only lists, dicts, strings, numbers, booleans and \`None\`; everything else needs a conversion.
- Aware datetimes carry a timezone; naive ones do not, and mixing them raises at comparison time.

## Interview corner

### How do you handle time zones correctly in Python?

:::answer
Store and compare timezone-aware datetimes in UTC, and convert to a local zone only for display. \`datetime.now(timezone.utc)\` creates an aware value; \`datetime.fromisoformat\` preserves an offset when the string has one. For named zones with daylight saving, use \`zoneinfo.ZoneInfo("Europe/London")\` from the standard library. Never compare a naive datetime with an aware one — Python raises \`TypeError\`, and storing naive values makes the meaning depend on the server's configuration.
:::

### Why use the csv module instead of splitting on commas?

:::answer
CSV allows quoted fields, so a value may contain the delimiter, a quote escaped by doubling, or a newline. \`split(",")\` breaks on all three and silently produces the wrong number of columns. The \`csv\` module implements the quoting rules, maps rows to dictionaries with \`DictReader\`, and handles platform line endings when the file is opened with \`newline=""\`. Use it even for files that "look simple", because the first customer name with a comma will not.
:::

### When is a standard-library solution the wrong choice?

:::answer
When it is a placeholder rather than a tool: \`random\` for security tokens, \`json\` for multi-gigabyte streams that need incremental parsing, naive datetimes for scheduled events across zones, or hand-written \`argparse\` for a CLI that needs shell completion and rich help. The library is the right default; replace it when the requirement is outside its contract, not because a package is popular.
:::

## Exercise

Build \`logsummary.py\`: read a log file where each line starts with an ISO timestamp and a level, count lines per level with \`Counter\`, find the busiest hour with \`datetime.fromisoformat\`, and print a small aligned table. Add \`argparse\` arguments for the path and a \`--level\` filter, and make a missing file exit with a clear message and status 1.

## Further reading

- [Python docs: pathlib](https://docs.python.org/3/library/pathlib.html)
- [Python docs: datetime](https://docs.python.org/3/library/datetime.html)
- [Python docs: argparse tutorial](https://docs.python.org/3/howto/argparse.html)`,
    },
    {
      slug: "project-expense-tracker",
      title: "Project: a command-line expense tracker",
      minutes: 25,
      summary: "Combine files, JSON, classes, argparse and tests into one real tool.",
      content: `## Why this matters

Everything in this course now has to survive contact with a real program. This project is deliberately small — record an expense, list expenses, summarise by category — but it uses every piece: a dataclass for the record, JSON for storage, validation for the input, \`argparse\` for the interface and tests for the logic. It is also the shape of most scripts you will write at work: a thin command layer around a few pure functions and one storage boundary.

## The shape of the program

~~~text
spend/
  spend.py        entry point, argparse wiring
  store.py        load() and save(), the only place that touches disk
  model.py        Expense dataclass and validation
  test_store.py   tests for the pure functions
  expenses.json   data, created on first write
~~~

The split matters more than the file names. \`model.py\` knows nothing about files or argv, \`store.py\` knows nothing about argparse, and \`spend.py\` only parses arguments and calls the other two. That is what makes the logic testable without a terminal.

## The record and the store

Money is stored as integer cents. A float would make \`0.1 + 0.2\` rounding errors appear in totals, and JSON has no decimal type.

~~~python
import json
import tempfile
from dataclasses import asdict, dataclass
from datetime import date
from pathlib import Path

@dataclass
class Expense:
    day: str
    category: str
    cents: int
    note: str = ""

def load(path):
    file = Path(path)
    if not file.exists():
        return []
    try:
        rows = json.loads(file.read_text(encoding="utf-8"))
    except json.JSONDecodeError as err:
        raise ValueError(f"{file} is not valid JSON") from err
    return [Expense(**row) for row in rows]

def save(path, expenses):
    payload = [asdict(item) for item in expenses]
    Path(path).write_text(json.dumps(payload, indent=2), encoding="utf-8")

def add(path, category, amount, note=""):
    if amount <= 0:
        raise ValueError("amount must be positive")
    cents = round(amount * 100)
    expenses = load(path)
    expenses.append(Expense(date.today().isoformat(), category, cents, note))
    save(path, expenses)
    return expenses[-1]

def summarise(expenses):
    totals = {}
    for item in expenses:
        totals[item.category] = totals.get(item.category, 0) + item.cents
    return dict(sorted(totals.items(), key=lambda pair: pair[1], reverse=True))

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "expenses.json"
    add(path, "food", 12.50, "lunch")
    add(path, "travel", 3.20)
    add(path, "food", 4.00, "coffee")
    items = load(path)
    print(len(items), items[0])
    print(summarise(items))
    print(f"total: {sum(item.cents for item in items) / 100:.2f}")
~~~

\`load\` returns an empty list for a missing file, which is the right behaviour for a first run. Only a file that exists but cannot be parsed is an error, and it is re-raised as \`ValueError\` with the original \`JSONDecodeError\` chained. \`summarise\` sorts by total, so the biggest category prints first.

The temporary directory keeps the demo self-contained: nothing is written into the project folder, and the file disappears when the block ends.

## The command-line layer

~~~python
import argparse

def build_parser():
    parser = argparse.ArgumentParser(prog="spend", description="Track expenses")
    sub = parser.add_subparsers(dest="command", required=True)

    add_cmd = sub.add_parser("add", help="record an expense")
    add_cmd.add_argument("amount", type=float)
    add_cmd.add_argument("--category", default="misc")
    add_cmd.add_argument("--note", default="")

    sub.add_parser("list", help="show every expense")
    sub.add_parser("summary", help="total per category")
    return parser

parser = build_parser()
print(parser.parse_args(["add", "12.5", "--category", "food"]))
print(parser.parse_args(["summary"]))
~~~

\`required=True\` on the subparsers means \`spend\` with no command prints usage instead of doing nothing. \`type=float\` validates the amount before your code sees it, and \`--help\` is generated for free. In \`spend.py\`, \`main(argv=None)\` calls \`parser.parse_args(argv)\` so tests can pass a list instead of editing \`sys.argv\`.

## Wiring it together

~~~text
def main(argv=None):
    args = build_parser().parse_args(argv)
    path = Path(os.environ.get("SPEND_FILE", "expenses.json"))

    if args.command == "add":
        item = add(path, args.category, args.amount, args.note)
        print(f"added {item.cents / 100:.2f} to {item.category}")
    elif args.command == "list":
        for item in load(path):
            print(f"{item.day}  {item.category:<10}  {item.cents / 100:>8.2f}  {item.note}")
    else:
        for category, cents in summarise(load(path)).items():
            print(f"{category:<10}  {cents / 100:>8.2f}")
~~~

The environment variable lets a test point the tool at a temporary file without changing the default. Keep the default relative to the working directory so a project folder owns its data.

## Tests for the logic

~~~python
import tempfile
import unittest
from pathlib import Path

class TestStore(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = Path(self.tmp.name) / "expenses.json"

    def tearDown(self):
        self.tmp.cleanup()

    def test_missing_file_is_empty(self):
        self.assertEqual(load(self.path), [])

    def test_round_trip(self):
        add(self.path, "food", 2.50)
        self.assertEqual(load(self.path)[0].cents, 250)

    def test_rejects_non_positive(self):
        with self.assertRaises(ValueError):
            add(self.path, "food", 0)

if __name__ == "__main__":
    unittest.main(argv=["test"], exit=False)
~~~

\`setUp\` gives every test a fresh directory, so order cannot matter and one failure cannot poison the next. These three tests cover the three risks: first run, persistence and validation.

## Common mistakes

- **Storing money as a float.** \`0.1 + 0.2\` and repeated additions drift. Store integer cents, or \`Decimal\` parsed from a string, and format only at the edge.
- **Letting every function open the file.** One storage module with \`load\`/\`save\` keeps the format in one place and makes the rest testable.
- **Catching the JSON error and returning an empty list.** That silently discards the user's data. Fail loudly with the file name and the position of the problem.
- **Putting validation only in argparse.** The parser protects the CLI, not the functions, which tests and future code call directly. Validate in the model or the operation.

## What to notice

- The program is a thin command layer over pure functions; the interesting logic can be tested without a terminal.
- \`load\` treats a missing file as empty and a corrupt file as an error — two different situations that deserve different handling.
- Integer cents keep arithmetic exact; formatting belongs at the boundary where a human reads the number.
- A single storage boundary means changing from JSON to SQLite later touches one module.

## Interview corner

### How would you structure a small CLI so it stays testable?

:::answer
Separate three layers: argument parsing, business logic and I/O. The parser builds a plain options object, the logic functions take explicit arguments and return values, and one storage module owns the file or database. \`main(argv=None)\` accepts an argument list so a test can call it without touching \`sys.argv\`. With that split, most tests call the logic directly, and a few integration tests exercise the parser and the storage together.
:::

### Why store money as integer cents instead of a float?

:::answer
Binary floats cannot represent most decimal fractions exactly, so totals drift and equality comparisons fail. Cents are integers: addition is exact, JSON stores them without loss, and the only conversion is at input and display. The alternative is \`decimal.Decimal\`, which is also exact for decimal input but heavier and not JSON-serialisable by default. Never use \`float\` for balances or invoices.
:::

### The JSON file is corrupted. What should the tool do?

:::answer
Report the file, the reason and the position from the \`JSONDecodeError\`, then exit with a non-zero status. Do not silently start from an empty list, because the next \`save\` overwrites whatever the user had. For anything valuable, write to a temporary file and rename it over the original, so a crash mid-write cannot truncate the data. A backup copy before a destructive migration is the other half of the same habit.
:::

## Exercise

Extend the tracker with a \`--month YYYY-MM\` filter for \`list\` and \`summary\`, and a \`delete <index>\` subcommand that removes one expense after printing what it will delete. Add tests for the month filter (including a month with no rows) and for deleting an out-of-range index. Keep the storage format unchanged so existing files still load.

## Further reading

- [Python docs: argparse](https://docs.python.org/3/library/argparse.html)
- [Python docs: json](https://docs.python.org/3/library/json.html)
- [Python docs: decimal](https://docs.python.org/3/library/decimal.html)`,
    },
  ],
  test: [
    {
      question: "Which command creates a virtual environment in a folder named .venv?",
      options: [
        "python -m venv .venv",
        "pip install venv",
        "python venv new .venv",
        "virtualenv --create .venv",
      ],
      answer: 0,
      explanation:
        "venv ships with Python 3, so the standard-library module creates the environment and no extra package is needed.",
      lesson: "getting-started",
    },
    {
      question: "What does the if __name__ == \"__main__\" block guard?",
      options: [
        "Code that runs only when the file is executed directly, not when it is imported",
        "Code that runs on every import",
        "The function definitions in the file",
        "The exception handlers only",
      ],
      answer: 0,
      explanation:
        "__name__ is \"__main__\" only for the executed file; on import it is the module name, so the block is skipped and the file stays importable.",
      lesson: "getting-started",
    },
    {
      question: "What does bool(\"0\") return?",
      options: ["True", "False", "0", "A ValueError"],
      answer: 0,
      explanation:
        "Any non-empty string is truthy. Only \"\", 0, empty containers, None and False are falsy.",
      lesson: "values-and-types",
    },
    {
      question: "Why is 0.1 + 0.2 not exactly 0.3?",
      options: [
        "Floats are binary fractions, so most decimals are stored as the nearest representable value",
        "Python rounds every addition to two decimals",
        "0.3 is not a valid float",
        "The addition is evaluated left to right",
      ],
      answer: 0,
      explanation:
        "Neither 0.1 nor 0.2 has an exact binary representation, so the sum lands one unit in the last place away from the nearest representation of 0.3.",
      lesson: "values-and-types",
    },
    {
      question: "What does 7 // 2 evaluate to?",
      options: ["3", "3.5", "4", "1"],
      answer: 0,
      explanation:
        "// is floor division and keeps the integer part; plain / would return 3.5.",
      lesson: "values-and-types",
    },
    {
      question: "Why is def add(item, basket=[]) a bug?",
      options: [
        "The default list is created once and shared by every call that omits the argument",
        "Lists cannot be default arguments",
        "The function returns None",
        "Python copies the list on every call",
      ],
      answer: 0,
      explanation:
        "Defaults are evaluated when the def statement runs, so appends accumulate across calls. Use None and create a fresh list inside.",
      lesson: "control-flow-and-functions",
    },
    {
      question: "When does a loop's else clause run?",
      options: [
        "When the loop finishes without executing break",
        "Only when the loop body never ran",
        "Whenever the loop raises an exception",
        "After every iteration",
      ],
      answer: 0,
      explanation:
        "The else belongs to the loop, not to an if: it runs on normal completion and is skipped when break (or return) leaves the loop.",
      lesson: "control-flow-and-functions",
    },
    {
      question: "How do you de-duplicate a list while keeping first-seen order?",
      options: [
        "list(dict.fromkeys(items))",
        "list(set(items))",
        "sorted(set(items))",
        "items.unique()",
      ],
      answer: 0,
      explanation:
        "Dicts preserve insertion order and re-inserting a key does not move it, so this keeps the first occurrence of each value. set() loses order.",
      lesson: "collections-and-comprehensions",
    },
    {
      question: "What does xs = xs.sort() leave in xs?",
      options: ["None", "The sorted list", "A copy of the original list", "A tuple of pairs"],
      answer: 0,
      explanation:
        "list.sort sorts in place and returns None. Use sorted(xs) when you want a new list.",
      lesson: "collections-and-comprehensions",
    },
    {
      question: "Which method removes the prefix \"https://\" from a URL string?",
      options: [
        "removeprefix(\"https://\")",
        "strip(\"https://\")",
        "trim(\"https://\")",
        "lstrip(\"https://\")",
      ],
      answer: 0,
      explanation:
        "strip and lstrip treat the argument as a set of characters, so they eat any of those characters. removeprefix matches the exact prefix.",
      lesson: "strings-and-text",
    },
    {
      question: "Why is \"\".join(pieces) faster than repeated += in a loop?",
      options: [
        "Each += copies the accumulated string, making the loop quadratic; join allocates once",
        "join runs in a separate thread",
        "+= creates bytes instead of text",
        "join sorts the pieces first",
      ],
      answer: 0,
      explanation:
        "Strings are immutable, so every concatenation copies both operands. join computes the total length, allocates once and copies each piece.",
      lesson: "strings-and-text",
    },
    {
      question: "What does @dataclass generate from the field annotations?",
      options: [
        "__init__, __repr__ and __eq__",
        "Only a __init__",
        "A builder and a JSON serialiser",
        "Nothing until you call dataclass() again",
      ],
      answer: 0,
      explanation:
        "The decorator writes the constructor, a readable representation and value equality, which is why records need almost no boilerplate.",
      lesson: "classes-and-objects",
    },
    {
      question: "What happens when self.count += 1 runs while count is defined only on the class?",
      options: [
        "It creates an instance attribute that shadows the class attribute",
        "It changes the class attribute for every instance",
        "It raises AttributeError",
        "It creates a new class",
      ],
      answer: 0,
      explanation:
        "Reading falls back to the class, but assignment through self writes to the instance. The class value stays unchanged.",
      lesson: "classes-and-objects",
    },
    {
      question: "Which block always runs, whether or not an exception was raised?",
      options: ["finally", "else", "except", "try"],
      answer: 0,
      explanation:
        "finally is for cleanup and runs on success, on failure and on return. else runs only when the try block succeeded.",
      lesson: "files-errors-and-modules",
    },
    {
      question: "What does raise ValueError(\"bad config\") from err preserve?",
      options: [
        "The original exception as __cause__, so the traceback shows both",
        "Only the message of the new error",
        "The line number of the raise statement only",
        "Nothing; the original error is discarded",
      ],
      answer: 0,
      explanation:
        "Exception chaining keeps the low-level cause attached, which is what makes a domain error debuggable without hiding the real failure.",
      lesson: "files-errors-and-modules",
    },
    {
      question: "What is the point of self.subTest in a loop of test cases?",
      options: [
        "It keeps running after one case fails and reports which input broke",
        "It runs the cases in parallel",
        "It makes the test faster",
        "It skips failing cases",
      ],
      answer: 0,
      explanation:
        "subTest isolates each iteration, so one bad input is reported without hiding the results of the rest.",
      lesson: "testing-and-debugging",
    },
    {
      question: "Why does json.dumps fail on a set?",
      options: [
        "JSON has no set type; convert it to a list first",
        "Sets are not hashable",
        "The set is too large",
        "json only accepts strings",
      ],
      answer: 0,
      explanation:
        "JSON supports objects, arrays, strings, numbers, booleans and null. A set must become a list, and order is not guaranteed unless you sort it.",
      lesson: "standard-library-tour",
    },
    {
      question: "Why does the expense tracker store amounts as integer cents?",
      options: [
        "Integer arithmetic is exact, while floats drift and make totals wrong",
        "JSON cannot store decimals at all",
        "Cents use less disk space",
        "argparse only accepts integers",
      ],
      answer: 0,
      explanation:
        "Binary floats cannot represent most decimal amounts exactly. Cents keep addition exact, and formatting happens only when displaying the value.",
      lesson: "project-expense-tracker",
    },
  ],
  cheatSheet: `## Setup

~~~bash
python3 --version                  # Windows: py -3 --version
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\\Scripts\\activate
python -m pip install -r requirements.txt
pip freeze > requirements.txt
python script.py                    # run a file
python -m package.module            # run a module
~~~

- A file is a module; \`if __name__ == "__main__":\` separates program from library.
- One virtual environment per project; commit \`requirements.txt\`, never \`.venv\`.

## Values and types

- \`int\` exact and unbounded, \`float\` binary approximation, \`Decimal\` for money, \`None\` for absence.
- \`/\` float, \`//\` floor, \`%\` remainder, \`**\` power, \`divmod(a, b)\` both.
- Falsy: \`0\`, \`0.0\`, \`""\`, \`[]\`, \`{}\`, \`set()\`, \`None\`, \`False\`. \`"0"\` is truthy.
- \`==\` compares values, \`is\` compares identity; use \`is None\`.
- Compare floats with \`math.isclose\`, not \`==\`.

~~~python
raw = "  item: 42 "
number = int(raw.split(":")[1])
print(f"{number:05d} {1234567:,} {0.875:.1%}")
~~~

## Control flow and functions

~~~python
if 0 <= score <= 100 and passed:
    ...
elif score >= 75:
    ...
else:
    ...

for index, value in enumerate(values):
    ...
for left, right in zip(a, b, strict=True):
    ...

def area(width, height=1.0, *, label=None):
    """One-line summary."""
    return width * height
~~~

- Loop \`else\` runs only when no \`break\` happened.
- Defaults are evaluated once — never use \`[]\`, \`{}\` or \`set()\` as a default; use \`None\`.
- \`*args\` tuple, \`**kwargs\` dict; name parameters explicitly in real APIs.
- No \`return\` means \`None\`.

## Containers

| Need | Use | Note |
| --- | --- | --- |
| ordered, mutable | \`list\` | \`append\`/\`pop()\` O(1), front operations O(n) |
| fixed record, dict key | \`tuple\` | one element needs \`(5,)\` |
| lookup by key | \`dict\` | insertion ordered since 3.7 |
| uniqueness, membership | \`set\` | unordered, O(1) average |

~~~python
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
lengths = {word: len(word) for word in words}
unique = list(dict.fromkeys(items))      # keeps order
total = sum(n * n for n in range(10))    # generator, no list
~~~

- \`sort()\` and \`append()\` return \`None\`; \`sorted()\` returns a new list.
- \`in\` on a list is O(n): build a set before checking inside a loop.
- Never mutate a list while iterating it; build a new one.

## Strings

~~~python
text.strip()                 # whitespace both ends
text.split(",")              # exact separator
text.split()                 # any whitespace run
",".join(pieces)             # build once
text.removeprefix("https://")
text.casefold()              # case-insensitive compare
f"{name:>10} {score:.2f} {ratio:.1%} {count:,}"
~~~

- Strings are immutable: every method returns a new one.
- \`strip("x")\` removes characters, not a prefix.
- \`len\` counts code points; encoding decides bytes. Pass \`encoding="utf-8"\` always.
- Build large strings with \`join\`, not \`+=\` in a loop.

## Classes

~~~python
from dataclasses import dataclass, field

@dataclass
class Task:
    title: str
    done: bool = False
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not self.title.strip():
            raise ValueError("title required")
~~~

- \`__init__\` initialises, \`__repr__\` is for developers, \`__str__\` for users.
- \`@dataclass\` writes \`__init__\`, \`__repr__\` and \`__eq__\`; \`frozen=True\` makes it hashable.
- Mutable class attributes are shared by every instance; assign per-instance state in \`__init__\`.
- \`@property\` runs code on attribute access and protects an invariant.

## Files and JSON

~~~python
from pathlib import Path

path = Path("data") / "notes.txt"
path.write_text("hello\\n", encoding="utf-8")
text = path.read_text(encoding="utf-8")

with path.open(encoding="utf-8") as fh:
    for line in fh:
        print(line.rstrip())
~~~

~~~python
import json
data = json.loads(text)
text = json.dumps(data, indent=2)
~~~

- \`with\` closes the file even on an exception; iterate lines for large files.
- Modes: \`r\` read, \`w\` truncate, \`a\` append, \`x\` create-only, \`b\` binary.
- JSON types: dict, list, str, int, float, bool, None. Convert sets and dates first.
- CSV files: open with \`newline=""\` and use \`csv.DictReader\`.

## Errors

~~~python
try:
    value = int(raw)
except ValueError as err:
    value = 0
else:
    print("parsed", value)
finally:
    print("cleanup")
~~~

- Catch the narrowest class you can handle; never a bare \`except:\`.
- \`raise ValueError("message") from err\` preserves the cause.
- Custom errors subclass the closest built-in, usually \`ValueError\` or \`RuntimeError\`.
- A missing file and a corrupt file are different cases: return empty for the first, fail loudly for the second.

## Testing and debugging

~~~python
import unittest

class TestParse(unittest.TestCase):
    def test_units(self):
        for text, expected in [("45s", 45), ("2m", 120)]:
            with self.subTest(text=text):
                self.assertEqual(parse(text), expected)

    def test_rejects(self):
        with self.assertRaises(ValueError):
            parse("soon")
~~~

- Arrange, act, assert; one behaviour per test; every test creates its own state.
- Cover empty, one, many, invalid and boundary inputs.
- Read tracebacks bottom-up: last line is the error, above it the raising line.
- \`breakpoint()\` then \`n\`, \`s\`, \`c\`, \`p expr\`, \`l\`, \`q\`; \`logging\` for anything over time.
- A test that cannot fail proves nothing.

## Standard library

- \`pathlib\`: \`/\` joins, \`name\`, \`stem\`, \`suffix\`, \`parent\`, \`rglob\`.
- \`datetime\`: \`date\`, \`timedelta\`, \`datetime.now(timezone.utc)\`, \`fromisoformat\`, \`strftime\`.
- \`collections\`: \`Counter\`, \`defaultdict(list)\`, \`deque(maxlen=n)\`, \`namedtuple\`.
- \`itertools\`: \`groupby\` (sort first), \`islice\`, \`chain\`, \`combinations\`, \`product\`.
- \`random.Random(seed)\` for reproducible tests; \`secrets\` for tokens.
- \`argparse\`: \`add_argument\`, \`type=\`, \`default=\`, subparsers, free \`--help\`.

## Project checklist

1. Money as integer cents; format only for display.
2. One storage module with \`load\`/\`save\`; missing file is empty, corrupt file is an error.
3. Validate in the logic layer, not only in argparse.
4. \`main(argv=None)\` so tests can pass arguments.
5. Write to a temporary file and rename, so a crash cannot truncate the data.
6. Tests for first run, round trip and rejection before adding features.`,
};
