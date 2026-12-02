import type { Course } from "@/lib/types";

export const pythonIntermediate: Course = {
  slug: "python-intermediate",
  title: "Python Intermediate",
  glyph: "py+",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "Generators, decorators, context managers, typing, concurrency and testing — the Python that production code uses.",
  description:
    "The second of three Python levels. Move from scripts that work to code other people can maintain: lazy pipelines with generators, decorators that stay readable, context managers that cannot leak resources, type hints that pay for themselves, and the standard-library tools for HTTP, threads, asyncio and SQLite. Finish with a typed, tested task manager backed by SQLite.",
  cheatSheetIntro:
    "The intermediate toolkit on one page: generator patterns, decorator shapes, context managers, typing, concurrency and SQLite.",
  audience:
    "Learners who have finished Python Beginner or already write scripts, and want the idioms that make Python code testable, typed and safe under concurrency.",
  tags: ["python", "generators", "decorators", "typing", "async", "sqlite"],
  outcomes: [
    "Write generators and lazy pipelines that keep memory flat on large inputs",
    "Build decorators with and without arguments, and keep their metadata intact",
    "Manage resources with classes and contextlib, including exception suppression",
    "Annotate a module with type hints and check it with a type checker",
    "Call an HTTP API with timeouts, retries and JSON validation",
    "Choose between threads, processes and asyncio for a given workload",
    "Test with pytest fixtures and build a SQLite-backed command-line tool",
  ],
  lessons: [
    {
      slug: "iterators-and-generators",
      title: "Iterators and generators",
      minutes: 18,
      summary: "Produce values lazily so memory stays flat and pipelines compose.",
      content: `## Why this matters

A list of a million rows costs a million objects before the first one is used. A generator produces them one at a time, so a log parser can process a file larger than memory and a pipeline can stop as soon as it has the answer. Generators are also the foundation of \`asyncio\`, of database cursors and of every streaming API you will meet. The mental model — a function that pauses — is what this lesson installs.

## The iterator protocol

An iterable can produce an iterator; an iterator returns values from \`next()\` and raises \`StopIteration\` when it is done. A \`for\` loop is just that protocol with the exception handled for you.

~~~python
values = [10, 20, 30]
it = iter(values)
print(next(it), next(it), next(it))
try:
    next(it)
except StopIteration:
    print("done")
~~~

Lists, tuples, strings, dicts, files and sets are iterable. The iterator itself is single-use: once exhausted, it stays exhausted.

## Generator functions

A function containing \`yield\` returns a generator. Calling it runs no code; each \`next\` runs until the next \`yield\` and pauses there, keeping its local state.

~~~python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))
print(sum(countdown(100)))
~~~

\`sum\` consumes the generator without building a list. That is the whole point: the memory cost is one value at a time, not the whole sequence.

## Lazy pipelines

Generators compose: each stage pulls one item from the previous stage, transforms it and yields it on. Nothing is materialised until the consumer asks.

~~~python
def cleaned(rows):
    for row in rows:
        yield row.strip().lower()

def non_empty(rows):
    for row in rows:
        if row:
            yield row

rows = ["  Ada ", "GRACE  ", "", "  "]
print(list(non_empty(cleaned(rows))))
print(sum(len(row) for row in non_empty(cleaned(rows))))
~~~

The second consumer re-reads the list because \`cleaned\` is called again. A generator object created once cannot be replayed, which is the most common generator bug.

## Generator expressions

A generator expression is the lazy form of a list comprehension.

~~~python
numbers = range(1_000_000)
squares = (n * n for n in numbers if n % 2 == 0)
print(next(squares), next(squares))
print(sum(n * n for n in range(10)))
~~~

Use parentheses when the consumer only iterates once; keep square brackets when you need indexing, \`len\` or several passes.

## itertools

~~~python
from itertools import count, islice, takewhile

print(list(islice(count(10, 5), 4)))
print(list(takewhile(lambda n: n < 25, count(10, 5))))
~~~

\`count\` is infinite, so it must be paired with something that stops: \`islice\`, \`takewhile\` or a \`break\`. \`chain\`, \`groupby\` (sort first), \`product\`, \`combinations\` and \`pairwise\` are the other tools worth knowing.

## Delegating with yield from

~~~python
def chain_all(*iterables):
    for iterable in iterables:
        yield from iterable

print(list(chain_all([1, 2], (3,), "ab")))
~~~

\`yield from\` forwards values, \`send\` and exceptions to the inner generator, and it is the clean way to build recursive or nested generators.

## Common mistakes

- **Consuming a generator twice.** The second pass sees nothing. Create a new generator, or materialise a list when you genuinely need replay.
- **Calling \`len\` on a generator.** It has no length. Count while iterating, or convert to a list if the data is small.
- **Returning a list from a helper that callers stream.** The laziness disappears and memory grows with the input.
- **Forgetting that a generator body runs on first \`next\`.** Argument validation placed before the first \`yield\` happens late, not at call time.

## What to notice

- A generator is a paused function: local variables survive between \`yield\`s, and the frame is discarded when the generator is exhausted or closed.
- Laziness changes the complexity of memory, not of time: the same work happens, just spread across calls.
- Pipelines compose when each stage is a generator; one eager stage in the middle materialises everything before it.
- Infinite sequences are safe only with a consumer that stops.

## Interview corner

### What is the difference between a list and a generator?

:::answer
A list holds every element in memory, supports indexing, \`len\` and repeated iteration. A generator produces elements on demand, holds one value plus its frame, and can be iterated once. The generator wins when the input is large, when the consumer may stop early, or when the sequence is infinite. The list wins when you need random access, a length, or several passes over the same data.
:::

### How does a for loop actually work?

:::answer
It calls \`iter()\` on the object to get an iterator, then calls \`next()\` repeatedly, binding each result to the loop variable. When \`next()\` raises \`StopIteration\`, the loop ends normally and its \`else\` clause (if any) runs. \`break\` and \`return\` leave without exhausting the iterator, which is why a partially consumed generator cannot be resumed from the loop's position.
:::

### When would you use yield from?

:::answer
When one generator delegates to another: flattening nested structures, writing recursive generators over trees, or forwarding a sub-generator's values while preserving \`send\` and exceptions. It is clearer than a manual \`for item in inner: yield item\` and it keeps the delegation semantics correct, including the inner generator's return value.
:::

## Exercise

Write \`chunks(iterable, size)\` that yields lists of at most \`size\` items without ever holding the whole input, and \`take(iterable, n)\` that yields the first n items lazily. Then compose them: read numbers from \`range(1_000_000)\`, keep the even ones with a generator expression, chunk them by 1,000, and sum the first three chunks. The program must not build a million-element list.

## Further reading

- [Python tutorial: iterators and generators](https://docs.python.org/3/tutorial/classes.html#generators)
- [Python docs: itertools](https://docs.python.org/3/library/itertools.html)`,
    },
    {
      slug: "closures-and-decorators",
      title: "Closures and decorators",
      minutes: 18,
      summary: "Functions that remember state, and wrappers that add behaviour cleanly.",
      content: `## Why this matters

A decorator is a function that takes a function and returns a replacement. Frameworks are built from them: \`@app.route\`, \`@pytest.fixture\`, \`@property\`, \`@dataclass\`. Writing one yourself is the difference between treating those libraries as magic and understanding exactly when your code runs. Closures are the mechanism underneath, and they also explain the classic late-binding loop bug.

## Closures capture names, not values

An inner function keeps a reference to the enclosing scope, so it can read and update those variables after the outer call has returned.

~~~python
def make_counter(start=0):
    count = start

    def increment(step=1):
        nonlocal count
        count += step
        return count

    return increment

counter = make_counter(10)
print(counter(), counter(5), counter())
~~~

\`nonlocal\` is needed because \`count += 1\` assigns, and assignment without a declaration creates a local. Reading an outer variable needs no declaration.

## The late-binding trap

~~~python
functions = [lambda: i for i in range(3)]
print([function() for function in functions])

bound = [lambda i=i: i for i in range(3)]
print([function() for function in bound])
~~~

Every lambda in the first list looks up \`i\` when it is **called**, by which time the loop has finished and \`i\` is 2. The default argument in the second list captures the current value at definition time.

## A minimal decorator

~~~python
import functools

def logged(function):
    @functools.wraps(function)
    def wrapper(*args, **kwargs):
        print("calling", function.__name__)
        return function(*args, **kwargs)

    return wrapper

@logged
def add(a, b):
    return a + b

print(add(2, 3), add.__name__)
~~~

\`@logged\` is only syntax: \`add = logged(add)\`. \`*args, **kwargs\` forwards any signature. \`functools.wraps\` copies \`__name__\`, \`__doc__\` and the annotations, which keeps tracebacks and documentation pointing at the real function.

## Decorators with arguments

A decorator with arguments is a function returning a decorator returning a wrapper — three levels, each with a job.

~~~python
import functools

def repeat(times):
    def decorate(function):
        @functools.wraps(function)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = function(*args, **kwargs)
            return result

        return wrapper

    return decorate

@repeat(3)
def ping():
    print("ping")
    return "done"

print(ping())
~~~

## Caching with functools

~~~python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
print(fib.cache_info())
~~~

The cache is keyed by the arguments, so they must be hashable. \`lru_cache\` is thread-safe and is the shortest path from exponential to linear for a pure recursive function. \`functools.cache\` is the unbounded alias in 3.9+.

## Common mistakes

- **Forgetting \`functools.wraps\`.** The wrapped function reports the wrapper's name and docstring, and stack traces become unreadable.
- **Dropping the arguments.** A wrapper defined as \`def wrapper():\` breaks every call that passes arguments; always forward \`*args, **kwargs\`.
- **Caching an impure function.** A cache keyed only by arguments is wrong when the result depends on the clock, the database or a global.
- **Capturing a loop variable without a default or a factory.** Every closure sees the final value.

## What to notice

- A decorator runs once, at import time; the wrapper runs on every call.
- Closures keep names alive, which is why the enclosing scope cannot be garbage-collected while the inner function exists.
- \`functools.wraps\` is not cosmetic: tools read \`__name__\` and \`__doc__\`.
- A decorator with arguments has one extra layer, and the outer function runs when the decorator is applied.

## Interview corner

### What is a closure?

:::answer
A function together with the bindings it references from an enclosing scope, kept alive after that scope returns. In Python the inner function holds cells for those names, visible through \`__closure__\`. Closures power decorators, callbacks and factories. The classic pitfall is capturing a loop variable by reference rather than binding its current value with a default argument.
:::

### How does a decorator work, step by step?

:::answer
\`@decorate\` above \`def f\` is executed at definition time as \`f = decorate(f)\`. The decorator receives the function object, creates a wrapper that usually calls it, and returns the wrapper. From then on the module-level name refers to the wrapper. With arguments, \`@repeat(3)\` first calls \`repeat(3)\` to get a decorator, then applies that decorator to the function.
:::

### When should you avoid a decorator?

:::answer
When it hides control flow that the reader needs to see, when it changes the function's signature in ways tools cannot follow, or when the behaviour is not orthogonal to the function's job. Authentication, logging and caching are good candidates because they wrap a concern around an unchanged core. A decorator that rewrites arguments, swallows exceptions or performs I/O as a side effect makes debugging much harder than an explicit call.
:::

## Exercise

Write \`@retry(times=3, exceptions=(ValueError,))\` that re-calls the function when it raises one of the listed exceptions and re-raises the last failure when the attempts run out. Preserve metadata with \`functools.wraps\`, and write a small function that fails twice and then succeeds so you can see the retries. Add a \`delay\` parameter that sleeps between attempts, and explain why the decorator must not catch \`KeyboardInterrupt\`.

## Further reading

- [Python docs: functools](https://docs.python.org/3/library/functools.html)
- [Python tutorial: decorators](https://docs.python.org/3/glossary.html#term-decorator)`,
    },
    {
      slug: "context-managers",
      title: "Context managers",
      minutes: 16,
      summary: "Guarantee cleanup with with, contextlib and well-behaved resources.",
      content: `## Why this matters

Files, locks, database transactions and temporary directories all need cleanup on every exit path, including exceptions. A \`with\` block makes that cleanup structural rather than a thing you remember to write. The protocol is small enough to implement in a class or a decorated generator, and understanding it explains why a pooled connection or a test fixture behaves the way it does.

## The protocol

~~~python
import time

class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc, traceback):
        self.elapsed = time.perf_counter() - self.start
        return False

with Timer() as timer:
    sum(range(100_000))

print(round(timer.elapsed, 4) >= 0)
~~~

\`__enter__\` runs on entry; its return value is what \`as\` binds. \`__exit__\` runs on every exit — success, exception, \`return\`, \`break\`. Returning a truthy value suppresses the exception; returning \`False\` (or nothing) lets it propagate.

## The generator form

\`@contextmanager\` turns a generator with one \`yield\` into a context manager. Everything before the \`yield\` is setup, everything after is cleanup, and the \`yield\` value is what \`as\` receives.

~~~python
from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield name
    finally:
        print(f"</{name}>")

with tag("p") as name:
    print("inside", name)
~~~

The \`try/finally\` is mandatory when cleanup must survive an exception. Without it, a failure inside the block skips the closing tag.

## Suppressing expected errors

~~~python
from contextlib import suppress

with suppress(FileNotFoundError):
    open("missing.txt")

print("continued")
~~~

\`suppress\` is the readable form of an empty \`except\`, and it only makes sense for a specific, expected exception. Suppressing broadly hides bugs.

## Selective suppression in __exit__

~~~python
class IgnoreValueError:
    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, traceback):
        return exc_type is ValueError

with IgnoreValueError():
    raise ValueError("ignored")

print("after")
~~~

Checking \`exc_type\` is how a manager decides which failures it owns. The same idea appears in \`unittest.assertRaises\`, in retry helpers and in transaction managers that roll back only on database errors.

## Common mistakes

- **Returning \`True\` from \`__exit__\` unconditionally.** Every exception in the block vanishes, including typos and interrupts.
- **Putting cleanup after the \`yield\` without \`try/finally\`.** An exception skips it, leaking the lock or connection.
- **Using \`with\` on an object that only has \`close()\`.** Wrap it with \`contextlib.closing\` or write a manager; the protocol needs both methods.
- **Swallowing \`KeyboardInterrupt\`.** Never suppress \`BaseException\`; catch the narrow domain error instead.

## What to notice

- \`__exit__\` receives the exception triple and its return value decides suppression.
- \`@contextmanager\` is concise but creates a generator per use; a class is better when the manager is reused and stateful.
- Cleanup belongs in \`finally\`, and context managers are the structured way to write it.
- Nested \`with\` blocks exit in reverse order, like nested function calls.

## Interview corner

### What is the difference between a context manager and a try/finally block?

:::answer
They express the same guarantee: cleanup runs on every exit path. A context manager packages the pair into a reusable object, so the resource owns its own cleanup and call sites cannot forget it. \`try/finally\` is the right tool for one-off cleanup that is not a resource. Internally, \`with\` compiles to a \`try/finally\` that calls \`__exit__\` with the exception details.
:::

### When does __exit__ suppress an exception?

:::answer
When it returns a truthy value. Python checks the return value after \`__exit__\` runs; truthy means "handled", so execution continues after the \`with\` block and the exception is discarded. Returning \`False\` or \`None\` re-raises. This is why managers that only release resources must not return \`True\` by accident.
:::

### Why is @contextmanager sometimes the wrong choice?

:::answer
It cannot be reused across threads or re-entered, because it is a single generator object, and it makes it harder to keep complex state on the manager. It also cannot easily be subclassed or extended. For a simple setup/teardown pair it is shorter and clearer; for a pool, a transaction object or anything with its own methods, a class is the better shape.
:::

## Exercise

Write \`transaction(connection)\` as a context manager that commits on success and rolls back on any exception, using \`sqlite3.Connection\` with an in-memory database. Then write \`@contextmanager def temporary_setting(mapping, key, value)\` that sets a dictionary entry, yields, and restores the previous value (deleting the key if it did not exist). Test both the success and failure paths.

## Further reading

- [Python docs: contextlib](https://docs.python.org/3/library/contextlib.html)
- [Python reference: the with statement](https://docs.python.org/3/reference/compound_stmts.html#the-with-statement)`,
    },
    {
      slug: "type-hints",
      title: "Type hints that pay for themselves",
      minutes: 18,
      summary: "Annotate interfaces, not every local, and let a checker find the mistakes.",
      content: `## Why this matters

Python's types are optional at runtime, which is exactly why annotations are useful: they are documentation the checker can verify, and they survive refactors that comments do not. On a team, a signature such as \`def load(path: Path, *, strict: bool = False) -> dict[str, int]\` answers half the questions a caller would otherwise ask. This lesson covers the annotations you will actually write and the two places where typing changes design: protocols and typed dictionaries.

## Annotate boundaries

~~~python
from pathlib import Path

def word_lengths(text: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for word in text.split():
        counts[word] = counts.get(word, 0) + 1
    return counts

print(word_lengths("a b a"))
print(Path("notes.txt").suffix)
~~~

Built-in generics (\`list[int]\`, \`dict[str, int]\`, \`tuple[int, ...]\`) work in Python 3.9+. Annotate parameters and return values; leave obvious locals alone unless the type is not clear from the assignment.

## Optional and unions

~~~python
def find_user(users: list[dict[str, str]], name: str) -> dict[str, str] | None:
    for user in users:
        if user["name"] == name:
            return user
    return None

user = find_user([{"name": "ada"}], "ada")
print(user["name"] if user else "missing")
print(find_user([], "ada") is None)
~~~

\`X | None\` is the modern spelling of \`Optional[X]\`; both mean the value may be absent. The checker forces you to handle the \`None\` branch before indexing, which is the entire benefit.

## TypedDict for dictionary shapes

~~~python
from typing import TypedDict

class Config(TypedDict):
    name: str
    retries: int

def describe(config: Config) -> str:
    return f"{config['name']} retries {config['retries']} times"

print(describe({"name": "api", "retries": 3}))
~~~

A \`TypedDict\` documents the keys a plain dict must have, with no runtime cost. Use it at the boundary where JSON becomes a dict, then convert to a dataclass once the data is validated and the code starts to care about behaviour.

## Protocol for structural typing

~~~python
from typing import Protocol

class Greeter(Protocol):
    def greet(self) -> str: ...

class English:
    def greet(self) -> str:
        return "hello"

class French:
    def greet(self) -> str:
        return "bonjour"

def welcome(greeter: Greeter) -> str:
    return greeter.greet().upper()

print(welcome(English()), welcome(French()))
~~~

A \`Protocol\` describes what a value must be able to do, not what it inherits from. Neither class mentions \`Greeter\`, yet both satisfy it. This is how you type a dependency without forcing callers to subclass your interface.

## Generics with TypeVar

~~~python
from typing import Iterable, TypeVar

T = TypeVar("T")

def first(items: Iterable[T]) -> T | None:
    for item in items:
        return item
    return None

print(first([3, 4]), first([]), first("ab"))
~~~

The type variable ties the input to the output: given \`list[int]\`, \`first\` returns \`int | None\`. In Python 3.12 the shorter \`def first[T](items: Iterable[T]) -> T | None\` syntax exists, but the explicit \`TypeVar\` still works everywhere.

## Checking it

Run a checker such as mypy or pyright in CI. Annotations that are never checked drift; a signature that lies is worse than no signature. Start with \`--strict\` on new modules and leave legacy code alone until it is touched.

## Common mistakes

- **Annotating everything.** Noise hides the interfaces that matter. Types belong on public functions, data structures and boundaries.
- **Using \`Any\` to silence the checker.** It disables exactly the checks you added types for.
- **Confusing \`list[str]\` with \`list[str] | None\`.** A parameter that may be \`None\` must say so, or every caller has to guess.
- **Typing a dict instead of a dataclass once behaviour appears.** A \`TypedDict\` is a boundary shape, not a replacement for an object with methods.

## What to notice

- Annotations are evaluated at definition time unless postponed; they are objects, not comments.
- Union types force the caller to narrow the value, which is where the bugs used to be.
- Protocols type behaviour; inheritance types identity. Prefer the former for dependencies.
- A type checker is the consumer of annotations; without one, they are only documentation.

## Interview corner

### Are type hints enforced at runtime?

:::answer
No. Python stores annotations but does not check them when a function is called, so \`f("3")\` runs even if \`f\` expects an int. Enforcement comes from external tools (mypy, pyright), from libraries such as pydantic that validate at runtime, or from explicit checks in the function. That split is deliberate: types help development without slowing execution or breaking dynamic patterns.
:::

### When would you use a Protocol instead of a base class?

:::answer
When you want to accept any object that behaves a certain way, including one from a third-party library you cannot modify. A Protocol is structural: the class does not need to inherit from it, so there is no runtime coupling and no import cycle. Base classes are better when you also want shared implementation or an explicit is-a relationship.
:::

### Why annotate with a TypedDict at all?

:::answer
Because JSON and configuration arrive as plain dicts, and a TypedDict documents and checks their keys without a runtime conversion. It catches a misspelled key or a wrong value type at check time, and it gives editors completions. Once the data is validated, converting to a dataclass gives behaviour, defaults and immutability where the rest of the code needs them.
:::

## Exercise

Annotate a small module: a \`Product\` dataclass (name, price in cents, tags), a \`Catalog\` class holding a list of products with \`add\`, \`find(name) -> Product | None\` and \`by_tag(tag) -> list[Product]\`, and a function \`total(products: Iterable[Product]) -> int\`. Then write a \`Repository\` Protocol with \`get(name: str) -> Product | None\` and make \`Catalog\` satisfy it without inheriting. Run mypy or pyright on the file and fix every complaint.

## Further reading

- [Python docs: typing](https://docs.python.org/3/library/typing.html)
- [mypy documentation](https://mypy.readthedocs.io/)`,
    },
    {
      slug: "functional-toolkit",
      title: "The functional toolkit",
      minutes: 16,
      summary: "Comprehensions, functools and itertools for code without loops.",
      content: `## Why this matters

Most loops in Python are doing one of five things: transforming, filtering, grouping, accumulating or combining. The standard library has a named, tested operation for each, and naming the operation makes the intent obvious. It also composes: a pipeline of small functions is easier to test than a loop with four responsibilities.

## map, filter and comprehensions

~~~python
prices = [120, 340, 90, 500]
with_tax = [round(price * 1.2, 2) for price in prices]
expensive = [price for price in prices if price >= 300]
print(with_tax)
print(expensive)
print(sum(prices))
~~~

A comprehension is usually clearer than \`map\` with a lambda. Use \`map\` when the function already exists and is named: \`list(map(str.strip, lines))\` reads well. \`filter\` is almost always better as an \`if\` clause.

## Sorting by a key

~~~python
people = [
    {"name": "Ada", "age": 36},
    {"name": "Grace", "age": 45},
    {"name": "Alan", "age": 41},
]
by_age = sorted(people, key=lambda person: person["age"])
by_name_length = sorted(people, key=lambda person: (-len(person["name"]), person["name"]))
print([person["name"] for person in by_age])
print([person["name"] for person in by_name_length])
~~~

A key function maps each item to the value to sort by. Tuple keys give a primary and a secondary order; a leading minus reverses a numeric field. Never sort by mutating the items.

## functools

~~~python
from functools import partial, reduce
from operator import mul

def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
print(square(9))
print(reduce(mul, [1, 2, 3, 4]))
print(partial(print, sep=" | ")("a", "b", "c"))
~~~

\`partial\` freezes arguments, which is useful for callbacks that must take fewer parameters. \`reduce\` folds a sequence into one value; \`sum\`, \`max\` and \`min\` are the specialised, clearer versions for the common cases.

## itertools for iteration patterns

~~~python
from itertools import accumulate, groupby, pairwise

running = list(accumulate([10, 20, 30]))
print(running)
print(list(pairwise([1, 2, 4, 8])))

rows = [("a", 1), ("a", 2), ("b", 3)]
for key, group in groupby(rows, key=lambda row: row[0]):
    print(key, sum(value for _, value in group))
~~~

\`accumulate\` produces running totals; \`pairwise\` gives consecutive pairs without index arithmetic; \`groupby\` groups adjacent equal keys, so the input must be sorted by that key first.

## Composing instead of nesting

~~~python
def clean(value: str) -> str:
    return value.strip().lower()

def keep(value: str) -> bool:
    return bool(value) and not value.startswith("#")

lines = ["  Port: 8080 ", "# comment", "", " HOST: localhost "]
settings = [clean(line) for line in lines if keep(clean(line))]
print(settings)
~~~

The list comprehension calls \`clean\` twice per item. A generator pipeline avoids the duplicate work and stays readable:

~~~python
def clean(value):
    return value.strip().lower()

def keep(value):
    return bool(value) and not value.startswith("#")

lines = ["  Port: 8080 ", "# comment", "", " HOST: localhost "]
cleaned = (clean(line) for line in lines)
settings = [line for line in cleaned if keep(line)]
print(settings)
~~~

## Common mistakes

- **A lambda that needs a name or a docstring.** Define a function; debugging a stack trace full of \`<lambda>\` is avoidable.
- **Sorting with a key that returns mixed types.** Comparing \`None\` with a string raises at runtime; normalise the key.
- **Using groupby on unsorted input.** It only collapses adjacent keys, so the same key appears in several groups.
- **Reaching for reduce when sum, max or a comprehension would do.** The specialised form is shorter and faster.

## What to notice

- A comprehension is a map plus an optional filter; naming the operation is what makes it readable.
- Key functions turn sorting into "by what", which is the only decision the caller should make.
- \`partial\` fixes arguments; it does not call the function.
- Iterators are lazy, so a pipeline does the minimum work the consumer demands.

## Interview corner

### When is a list comprehension better than map and filter?

:::answer
When the transformation is an expression rather than an existing named function, or when a filter is involved. Comprehensions read left to right in the same order as the result, and they avoid the lambda noise. \`map\` is better when the function already exists, for example \`map(int, values)\`, or when the result feeds another iterator without a list being built. Both are O(n); clarity decides.
:::

### How does sorting with a key function work?

:::answer
\`sorted\` computes the key once per element, sorts those keys, and keeps the original items in that order. The key can return a tuple for multi-field ordering. Sorting is stable, so equal keys keep their input order, which is why sorting by secondary then primary field also works. The key must return comparable values; mixing None and str fails.
:::

### What is the difference between map and a generator expression?

:::answer
\`map\` applies a function lazily to each item and returns an iterator; a generator expression evaluates an arbitrary expression lazily. They are close, but a generator expression can filter and compute anything, while \`map\` needs a callable. \`map\` is slightly faster for a built-in function and shorter when the function already has a name; otherwise the generator expression reads better.
:::

## Exercise

Given a list of order dictionaries with \`customer\`, \`amount\` and \`status\`, produce: total revenue for completed orders, the top three customers by revenue, and a list of customer names whose average order exceeds 50. Use comprehensions for the first, a \`defaultdict\` plus \`sorted\` with a key for the second, and \`groupby\` or a dictionary for the third. Then rewrite one of them with \`functools.reduce\` and decide which version you would keep.

## Further reading

- [Python docs: itertools](https://docs.python.org/3/library/itertools.html)
- [Python docs: functools](https://docs.python.org/3/library/functools.html)`,
    },
    {
      slug: "modules-and-packaging",
      title: "Modules, packages and a real project layout",
      minutes: 16,
      summary: "Imports, packages, pyproject and the layout that keeps them working.",
      content: `## Why this matters

A single-file script becomes a folder of modules quickly, and that is where imports start failing: works from the editor, breaks from the command line; works locally, breaks when installed. The rules are few but precise. Getting them right once gives you a project that tests can import, that a colleague can install with one command, and that a server can start with \`python -m\`.

## Modules and packages

Any \`.py\` file is a module. A directory with \`__init__.py\` is a regular package; a directory without one can still work as a namespace package, but explicit packages are easier to reason about.

~~~text
shop/
  pyproject.toml
  src/
    shop/
      __init__.py
      models.py
      pricing.py
      cli.py
  tests/
    test_pricing.py
~~~

The \`src/\` layout prevents the worst import bug: running from the repository root and importing the local folder instead of the installed package. With \`src\`, the package must be installed (or on \`PYTHONPATH\`) before it can be imported, so tests exercise what users get.

## Absolute imports

~~~text
# src/shop/pricing.py
from shop.models import Item

def total(items: list[Item]) -> int:
    return sum(item.price for item in items)
~~~

Absolute imports name the package from its root and keep working no matter where the module is imported from. Relative imports (\`from .models import Item\`) are fine inside a package but break when a file is run as a script.

## The __init__ file

~~~text
# src/shop/__init__.py
from shop.models import Item
from shop.pricing import total

__all__ = ["Item", "total"]
~~~

\`__init__.py\` defines the package's public surface. \`__all__\` documents what \`from shop import *\` exports and tells tools what is public. Keep it small; importing heavy modules at package import slows every consumer.

## pyproject.toml

~~~toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "shop"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27"]

[project.scripts]
shop = "shop.cli:main"
~~~

\`pyproject.toml\` is the single source of packaging metadata. \`pip install -e .\` installs the project in editable mode, which is what makes \`src/\` imports work during development. \`[project.scripts]\` creates the \`shop\` command from \`main()\`.

## Entry points

~~~python
# src/shop/cli.py
import argparse

def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="shop")
    parser.add_argument("--count", type=int, default=1)
    args = parser.parse_args(argv)
    print(f"running {args.count} time(s)")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
~~~

\`python -m shop.cli\` runs the module with the package root importable. \`raise SystemExit(main())\` turns the return value into the process exit status, which is what shell scripts and CI read.

## Common mistakes

- **Naming a module after a standard library module.** \`random.py\` or \`types.py\` in the project shadows the real one and produces bizarre import errors.
- **Running a package file directly.** \`python src/shop/cli.py\` breaks absolute imports; use \`python -m shop.cli\`.
- **Importing from tests through the source path.** It hides packaging errors. Install the package and import it by name.
- **Putting everything in \`__init__.py\`.** Import cycles and slow startup follow. Keep it to re-exports.

## What to notice

- An import executes the module once and caches it in \`sys.modules\`; later imports reuse the object.
- Absolute imports depend on the package root being importable, which is what installation guarantees.
- \`src/\` layout makes "works on my machine" imports impossible.
- \`__all__\` is documentation for humans and tools, not access control.

## Interview corner

### What happens when Python imports a module?

:::answer
It checks \`sys.modules\` first and returns the cached module if present. Otherwise it searches \`sys.path\` in order, compiles the file to bytecode, executes it top to bottom, and stores the resulting module object in \`sys.modules\`. That is why import side effects happen once, why circular imports can fail, and why a module named like a standard library module can shadow it.
:::

### Why use a src layout?

:::answer
Because it forces the package to be installed before tests import it. With a flat layout, running pytest from the repository root puts the source folder on the path, so tests can pass against source that was never packaged correctly. The src layout exposes missing package data, wrong includes and broken entry points at development time rather than at install time.
:::

### Absolute or relative imports?

:::answer
Absolute imports by default: they state the full path, survive moving the importing module, and are unambiguous in tracebacks. Relative imports are acceptable inside a package for closely related modules, but they cannot be used in a file executed as a script. Consistency matters more than the choice; mixing both styles in one package is the worst option.
:::

## Exercise

Turn a two-file script into a package: move the logic into \`src/tool/core.py\`, expose it from \`__init__.py\`, add \`src/tool/cli.py\` with \`main(argv=None) -> int\`, and write a \`pyproject.toml\` with a console script. Install it with \`pip install -e .\`, run the command, run \`python -m tool.cli\`, and confirm that \`pytest\` imports the installed package rather than the source directory.

## Further reading

- [Python tutorial: modules](https://docs.python.org/3/tutorial/modules.html)
- [Python packaging user guide: pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/)`,
    },
    {
      slug: "http-and-apis",
      title: "HTTP and JSON APIs",
      minutes: 18,
      summary: "Call a service with timeouts, retries and validation instead of hope.",
      content: `## Why this matters

Most Python at work talks to something over HTTP: an internal service, a payment provider, a data export. The difference between a prototype and production code is not the library, it is the failure handling: a timeout so a hung socket cannot block forever, a retry with backoff for the transient failure, and validation before the response is trusted. This lesson uses only the standard library so the mechanics stay visible.

## A request you can actually run

~~~python
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/items":
            self.send_error(404, "not found")
            return
        body = json.dumps({"items": [1, 2, 3]}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"

try:
    with urlopen(f"{base}/items", timeout=3) as response:
        payload = json.load(response)
    print(response.status, payload["items"])
except (HTTPError, URLError) as err:
    print("request failed:", err)

try:
    urlopen(f"{base}/missing", timeout=3)
except HTTPError as err:
    print("missing:", err.code)

server.shutdown()
~~~

\`urlopen\` raises \`HTTPError\` for a 4xx or 5xx response and \`URLError\` for a transport failure such as DNS or a refused connection. The \`with\` closes the response. \`timeout\` is mandatory in any code that must stay responsive.

## Retries with backoff

~~~python
import time
from urllib.error import URLError
from urllib.request import urlopen

def fetch_json(url, attempts=3, timeout=3.0):
    for attempt in range(1, attempts + 1):
        try:
            with urlopen(url, timeout=timeout) as response:
                return response.status
        except URLError:
            if attempt == attempts:
                raise
            time.sleep(0.2 * attempt)

print(fetch_json.__name__, fetch_json.__defaults__)
~~~

Retry only failures that can succeed later: connection resets, timeouts, 502 and 503. A 400 or 404 will fail identically on every attempt. Backoff should grow, and a cap plus jitter prevents a fleet of clients from retrying in lockstep.

## Validating the response

~~~python
import json

raw = '{"items": [1, 2, 3], "next": null}'

try:
    data = json.loads(raw)
except json.JSONDecodeError as err:
    raise ValueError(f"invalid JSON at position {err.pos}") from err

items = data.get("items")
if not isinstance(items, list) or not all(isinstance(item, int) for item in items):
    raise ValueError("expected a list of integers")
print(items, data.get("next"))
~~~

The decoder guarantees syntax, not shape. Check the fields you depend on, and convert to a dataclass or a typed structure at the boundary. A missing key that reaches the middle of your program costs far more to diagnose than a clear error at the edge.

## Common mistakes

- **No timeout.** The default can wait indefinitely, turning one slow dependency into a hung worker.
- **Retrying a 400.** Client errors are deterministic; retrying them multiplies the damage.
- **Trusting \`response.read()\` as a dict.** JSON, HTML error pages and empty bodies all arrive through the same call.
- **Building URLs with string concatenation.** Query parameters need encoding; use \`urllib.parse.urlencode\` or the HTTP library's params support.

## What to notice

- \`HTTPError\` is also a response object: it carries the status, headers and body, which is often the most useful error message you will get.
- A timeout applies per socket operation, so a slow trickle can still exceed the wall-clock budget; bound the total too.
- Retries belong around idempotent operations. Retrying a payment without an idempotency key can charge twice.
- Validation at the boundary keeps malformed data out of the rest of the program.

## Interview corner

### Which failures should be retried?

:::answer
Transient ones: connection resets, timeouts, 429 with a retry-after delay, and 502, 503 or 504 from a gateway. Retry with exponential backoff, a cap and jitter, and only for idempotent requests or ones carrying an idempotency key. Do not retry 400, 401, 403, 404 or 422 — the same request will produce the same answer, and repeated attempts waste capacity and can trigger rate limits.
:::

### Why is a timeout not optional?

:::answer
Without one, a read can block until the operating system gives up, which may be minutes or never for a half-open connection. A worker pool fills with stuck threads, the queue grows and the whole service fails because one dependency degraded. A timeout converts an unbounded wait into a bounded error you can retry, fall back from, or report. Set it per request and usually a tighter deadline for the whole operation.
:::

### How do you keep API parsing safe?

:::answer
Treat the response as untrusted input. Decode JSON inside a try that raises a domain error, check the status before reading the body, then validate the fields and types you rely on. Convert to a dataclass at that boundary so the rest of the code has one shape to handle. Log the status and a short body excerpt on failure, never the whole payload or the credentials.
:::

## Exercise

Write \`get_json(url, *, timeout=3.0, attempts=3)\` that returns parsed JSON, retries only \`URLError\` and 5xx responses with growing delays, raises a custom \`ApiError\` carrying the status after the final attempt, and validates that the payload is a dict with an \`items\` list. Test it against a small \`HTTPServer\` that returns 503 twice and then 200, and assert that the third attempt succeeds.

## Further reading

- [Python docs: urllib.request](https://docs.python.org/3/library/urllib.request.html)
- [Python docs: json](https://docs.python.org/3/library/json.html)`,
    },
    {
      slug: "threads-and-processes",
      title: "Threads, processes and the GIL",
      minutes: 18,
      summary: "Pick the right kind of parallelism, and know what the GIL actually blocks.",
      content: `## Why this matters

"I added threads and it got slower" is a rite of passage. CPython runs bytecode under a global interpreter lock, so threads do not speed up pure-Python computation; they do overlap waiting on I/O, which is most of what a web service does. Processes sidestep the lock by giving each worker its own interpreter, at the cost of memory and serialisation. Choosing between them is a one-question decision once you know the workload.

## Threads for waiting

~~~python
import time
from concurrent.futures import ThreadPoolExecutor

def slow_square(value):
    time.sleep(0.05)
    return value * value

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(slow_square, range(8)))
elapsed = time.perf_counter() - start

print(results)
print(elapsed < 0.35)
~~~

Eight tasks that each sleep 50 ms finish in about 100 ms with four workers, because sleeping releases the GIL. A pool also bounds concurrency: spawning a thread per request is how a service runs out of memory under load.

## A lock around shared state

~~~python
import threading

counter = 0
lock = threading.Lock()

def bump():
    global counter
    for _ in range(1000):
        with lock:
            counter += 1

threads = [threading.Thread(target=bump) for _ in range(4)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

print(counter)
~~~

\`counter += 1\` is a read, an add and a write. Two threads can interleave between them and lose an update, which is why the lock is required. Locks make code correct but serialised; holding one across I/O turns a parallel program back into a queue.

## CPU-bound work

~~~python
import time

def count_primes(limit):
    total = 0
    for number in range(2, limit):
        if all(number % divisor for divisor in range(2, int(number ** 0.5) + 1)):
            total += 1
    return total

start = time.perf_counter()
print(count_primes(20_000))
print(round(time.perf_counter() - start, 3) >= 0)
~~~

This loop holds the GIL for almost its whole run, so threads would not help. \`ProcessPoolExecutor\` runs the same function in separate interpreters and does scale, provided the function is importable, the arguments are picklable and the entry point is guarded by \`if __name__ == "__main__":\` on Windows and macOS.

## Choosing

- I/O-bound (HTTP, database, files) → threads or asyncio.
- CPU-bound (parsing, maths, compression) → processes.
- Huge numbers of concurrent connections → asyncio.
- Shared mutable state → avoid it; if unavoidable, a lock or a queue.

## Common mistakes

- **Using threads for CPU work.** The GIL serialises bytecode, so the result is the same speed plus overhead.
- **Sharing mutable state without a lock.** Lost updates appear under load and vanish in tests.
- **Unbounded thread creation.** Each thread costs a stack; use a pool and a queue.
- **Starting a process pool without the main guard.** On Windows the child re-imports the module and recursively spawns workers.

## What to notice

- The GIL protects interpreter state, not your data; you still need locks for shared structures.
- Threads are cheap to start but not free; a pool reuses them.
- Processes have separate memory, so results must be serialised back — large payloads are expensive.
- \`ThreadPoolExecutor.map\` preserves input order; \`as_completed\` yields as work finishes.

## Interview corner

### What does the GIL guarantee?

:::answer
Only one thread executes Python bytecode at a time in CPython. It makes individual bytecode operations atomic with respect to other Python threads and simplifies the interpreter's memory management. It does not make your compound operations atomic: \`counter += 1\` is several bytecodes and can interleave. C extensions can release the GIL around blocking or heavy work, which is why NumPy still scales with threads.
:::

### Threads or processes for a web scraper?

:::answer
Threads or asyncio, because the work is waiting on the network. A thread pool of 10–20 fetchers or an asyncio client with a semaphore will keep the network busy without much memory. Processes add startup cost, serialise results and cannot share the connection pool. The exception is heavy post-processing of each page, which belongs in a process pool or a separate worker.
:::

### Why does a lock sometimes make a program slower?

:::answer
Because it serialises the critical section. If the protected block includes I/O or a long computation, every other thread waits for the slowest one and the program behaves like a single-threaded queue with extra overhead. The fix is to shrink the critical section to the shared mutation, or to remove the sharing by giving each worker its own data and merging at the end.
:::

## Exercise

Write \`download_all(urls, workers=8)\` using \`ThreadPoolExecutor\` and \`urllib.request\`, returning a dict of url to status or error string, with a per-request timeout. Then write a CPU-bound \`sha256_many(blobs)\` and run it with both a thread pool and a process pool, timing each. Explain the difference with reference to the GIL, and note which one you would deploy.

## Further reading

- [Python docs: concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html)
- [Python docs: threading](https://docs.python.org/3/library/threading.html)`,
    },
    {
      slug: "asyncio",
      title: "Asyncio without the folklore",
      minutes: 18,
      summary: "One event loop, many waiting tasks, and no threads in sight.",
      content: `## Why this matters

A service that waits on hundreds of sockets needs hundreds of concurrent operations without hundreds of threads. Asyncio gives you that with cooperative scheduling: a task runs until it awaits, then yields the loop to another. The model is smaller than the folklore suggests — \`async def\` defines a coroutine, \`await\` yields, and \`asyncio.run\` owns the loop — but the failure modes are specific and worth learning before production.

## Coroutines run on a loop

~~~python
import asyncio
import time

async def work(name, delay):
    await asyncio.sleep(delay)
    return f"{name} finished"

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(work("a", 0.1), work("b", 0.1), work("c", 0.1))
    print(results)
    print(round(time.perf_counter() - start, 2) < 0.25)

asyncio.run(main())
~~~

Three sleeps of 100 ms finish in about 100 ms because \`gather\` starts them together. Calling a coroutine function without awaiting returns a coroutine object and runs nothing — the usual "never awaited" warning.

## Timeouts and cancellation

~~~python
import asyncio

async def slow():
    await asyncio.sleep(1)
    return "done"

async def main():
    try:
        await asyncio.wait_for(slow(), timeout=0.1)
    except asyncio.TimeoutError:
        print("timed out")

    task = asyncio.create_task(slow())
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        print("cancelled")

asyncio.run(main())
~~~

\`wait_for\` cancels the coroutine when the deadline passes. \`create_task\` schedules it immediately, so it runs alongside the current coroutine; awaiting it later collects the result. Cancellation is delivered at the next \`await\`, which is why blocking calls inside a coroutine cannot be cancelled.

## Structured concurrency

~~~python
import asyncio

async def fetch(name):
    await asyncio.sleep(0.01)
    return name.upper()

async def main():
    async with asyncio.TaskGroup() as group:
        first = group.create_task(fetch("a"))
        second = group.create_task(fetch("b"))
    print(first.result(), second.result())

asyncio.run(main())
~~~

A task group waits for every child and cancels the rest if one fails. That is usually what you want: a half-finished batch is rarely useful. \`gather(..., return_exceptions=True)\` is the alternative when partial success matters.

## Never block the loop

~~~python
import asyncio
import time

async def blocking():
    time.sleep(0.2)
    return "slept"

async def main():
    start = time.perf_counter()
    await asyncio.gather(blocking(), blocking())
    print(round(time.perf_counter() - start, 2))

asyncio.run(main())
~~~

Both calls take 0.2 s each, so the pair takes about 0.4 s: \`time.sleep\` blocks the thread and the loop cannot switch tasks. Use \`await asyncio.sleep\` for delays and \`asyncio.to_thread\` for unavoidable blocking calls such as file I/O or a synchronous database driver.

## Common mistakes

- **Calling a coroutine without awaiting it.** The body never runs and the warning is easy to miss in a large log.
- **Blocking inside a coroutine.** \`requests\`, \`time.sleep\` and heavy CPU work stall every task on the loop.
- **Creating a task and never awaiting it.** Exceptions are swallowed until garbage collection; keep a reference and await it, or use a task group.
- **Mixing event loops.** A loop belongs to one thread; \`asyncio.run\` creates and closes one, so call it once at the top.

## What to notice

- Concurrency here is cooperative: a task yields only at an \`await\`.
- \`gather\` preserves order in the results; completion order is different from input order.
- Timeouts cancel the awaiting task; cleanup belongs in \`finally\` or an async context manager.
- The loop is single-threaded, so no locks are needed for state that only one task touches at a time.

## Interview corner

### What is the difference between asyncio and threads?

:::answer
Threads are preemptive and scheduled by the operating system; asyncio is cooperative and scheduled by an event loop, with switches only at \`await\`. Asyncio uses one thread and far less memory per concurrent operation, which makes it better for thousands of sockets. Threads are simpler when the libraries are blocking and cannot be replaced. Both are unsuitable for CPU-bound work in Python.
:::

### What happens when you await a task?

:::answer
If the awaited object is not finished, the current coroutine is suspended and control returns to the event loop, which runs other ready tasks. When the awaited task completes, the loop resumes the waiting coroutine with its result, or raises its exception at the \`await\`. Awaiting an already-finished task returns immediately without yielding.
:::

### How do you run blocking code in an asyncio program?

:::answer
Wrap it with \`await asyncio.to_thread(func, *args)\`, which runs it in a worker thread and returns an awaitable. For CPU-heavy work use a process pool and await the future through \`loop.run_in_executor\`. Never call the blocking function directly in a coroutine: it stops the loop and every other task with it.
:::

## Exercise

Write a small async crawler: \`fetch(client, url)\` that awaits a simulated delay and returns a status, \`crawl(urls, limit=5)\` that uses a semaphore to cap concurrency, and a timeout around the whole batch. Add a cancel path that stops the remaining tasks when one URL returns 500. Compare its wall-clock time with a sequential loop over the same list, and explain the result.

## Further reading

- [Python docs: asyncio](https://docs.python.org/3/library/asyncio.html)
- [Python docs: asyncio TaskGroup](https://docs.python.org/3/library/asyncio-task.html#task-groups)`,
    },
    {
      slug: "testing-with-pytest",
      title: "Testing with pytest",
      minutes: 16,
      summary: "Fixtures, parametrisation and mocks for tests you will keep.",
      content: `## Why this matters

A test suite is a design tool: code that is hard to test is usually hard to use. pytest makes the mechanics cheap — plain functions, plain asserts, fixtures by name — so the effort goes into choosing cases instead of boilerplate. This lesson covers the three features that carry most real suites: fixtures for setup, parametrisation for tables of cases, and mocking for the boundary you do not control.

## Plain functions and asserts

~~~python
def parse_range(text):
    start, separator, end = text.partition("-")
    if not separator:
        raise ValueError(f"expected start-end, got {text!r}")
    return int(start), int(end)

def test_parse_range():
    assert parse_range("1-5") == (1, 5)

def test_single_value():
    assert parse_range("3-3") == (3, 3)

def test_rejects_garbage():
    try:
        parse_range("soon")
    except ValueError:
        return
    raise AssertionError("expected ValueError")

for test in [test_parse_range, test_single_value, test_rejects_garbage]:
    test()
print("all tests passed")
~~~

pytest finds files named \`test_*.py\`, runs functions named \`test_*\`, and reports each assertion with its values. The last test is the manual form of \`with pytest.raises(ValueError):\`.

## Parametrisation

~~~text
import pytest

@pytest.mark.parametrize(
    "text, expected",
    [("1-5", (1, 5)), ("3-3", (3, 3)), (" 2 - 4 ", (2, 4))],
)
def test_parse_range(text, expected):
    assert parse_range(text) == expected
~~~

One test, three reported cases, and a failing input names itself. Prefer a table over copy-pasted test functions; the table is the specification.

## Fixtures

~~~text
import pytest

@pytest.fixture
def store(tmp_path):
    path = tmp_path / "tasks.json"
    path.write_text("[]", encoding="utf-8")
    return TaskStore(path)

def test_add(store):
    store.add("write tests")
    assert len(store.all()) == 1
~~~

A fixture is a function whose name is injected into tests that ask for it. \`tmp_path\` is built in and unique per test, which removes the shared-state bug that makes suites order-dependent. Scope controls reuse: function (default), module or session.

## Mocking a boundary

~~~python
from unittest.mock import patch

def fetch_status(client, url):
    return client.get(url).status_code

class FakeResponse:
    status_code = 204

class FakeClient:
    def get(self, url):
        return FakeResponse()

print(fetch_status(FakeClient(), "/health"))

with patch("time.time", return_value=1_700_000_000):
    import time
    print(time.time())
~~~

Prefer a small fake over a mock when the interface is yours: it is explicit and reusable. Use \`patch\` for third-party call sites or for the clock, and patch where the name is looked up, not where it was defined.

## Common mistakes

- **Testing implementation details.** Assert on behaviour and outputs; tests coupled to private structure break on every refactor.
- **Shared mutable fixtures.** One test's leftovers change another's result. Use \`tmp_path\` and function scope.
- **Mocking everything.** A test full of mocks often verifies the mocks, not the code. Fake the boundary, keep the logic real.
- **No failure case.** A suite that only tests the happy path cannot catch the bug you are about to ship.

## What to notice

- A test name is documentation: state the behaviour, not the method.
- Parametrisation turns a table of cases into one readable test.
- Fixtures compose: a fixture can request another fixture.
- Mocks assert interactions; fakes provide behaviour. Choose the one that keeps the test honest.

## Interview corner

### What makes a test suite trustworthy?

:::answer
Determinism, isolation and meaningful assertions. Every test creates its own state, so order does not matter and a failure points at one behaviour. Assertions check outputs rather than internal calls, so a refactor does not produce false failures. The suite runs fast enough to run on every change, and it covers boundaries — empty, one, many, invalid — because that is where implementations diverge.
:::

### When should you mock, and when should you not?

:::answer
Mock at the boundary you do not control: the network, the clock, a payment provider, a slow external service. Do not mock your own pure logic; test it directly, because a mock of your own code asserts that you called a function, not that the behaviour is right. Prefer a fake implementation when the interface is yours: it is readable, reusable and does not depend on call order.
:::

### How do you test code that depends on the current time?

:::answer
Inject the clock as a parameter or a small object with a \`now()\` method, then pass a fixed clock in tests. Monkeypatching \`time.time\` globally works but leaks into other tests and into libraries. The injection version also documents the dependency and makes the production default explicit. The same pattern applies to random seeds and id generators.
:::

## Exercise

Write a \`TaskStore\` with \`add(title)\`, \`all()\` and \`complete(index)\`, persisting to JSON. Then write pytest tests: a fixture using \`tmp_path\`, parametrised cases for invalid titles (empty, whitespace, too long), a test for completing an out-of-range index, and one test that patches the clock so the stored timestamp is fixed. Run the suite and confirm a deliberate bug fails at least one test.

## Further reading

- [pytest documentation](https://docs.pytest.org/en/stable/)
- [Python docs: unittest.mock](https://docs.python.org/3/library/unittest.mock.html)`,
    },
    {
      slug: "sqlite3",
      title: "SQLite in Python",
      minutes: 18,
      summary: "Real SQL, transactions and parameterised queries from the standard library.",
      content: `## Why this matters

SQLite is a complete SQL database in a single file, shipped with Python. It is the right store for local tools, tests, caches, desktop apps and prototypes, and it teaches the same SQL you will use against PostgreSQL. The Python driver also demonstrates the patterns that matter in production: parameter binding, transactions, row factories and connection lifetime.

## Connecting and querying

~~~python
import sqlite3

connection = sqlite3.connect(":memory:")
connection.row_factory = sqlite3.Row

with connection:
    connection.execute(
        """
        CREATE TABLE tasks (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0
        )
        """
    )
    connection.executemany(
        "INSERT INTO tasks (title, done) VALUES (?, ?)",
        [("write tests", 0), ("ship it", 1)],
    )

rows = connection.execute(
    "SELECT id, title, done FROM tasks ORDER BY id"
).fetchall()
for row in rows:
    print(row["id"], row["title"], bool(row["done"]))

connection.close()
~~~

\`row_factory = sqlite3.Row\` gives name access without converting every row to a dict. The \`with connection\` block wraps a transaction: it commits on success and rolls back on an exception. It does **not** close the connection.

## Parameter binding

~~~python
import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE users (name TEXT, role TEXT)")

name = "ada'); DROP TABLE users; --"
connection.execute("INSERT INTO users VALUES (?, ?)", (name, "admin"))
print(connection.execute("SELECT COUNT(*) FROM users").fetchone()[0])

connection.executemany(
    "INSERT INTO users VALUES (?, ?)",
    [("grace", "engineer"), ("alan", "mathematician")],
)
print(connection.execute("SELECT name FROM users WHERE role = ?", ("engineer",)).fetchall())
connection.close()
~~~

The value is data, never SQL text, so the quote in the name is stored rather than executed. Never build a query with an f-string, even for a value you "control". Placeholders also let SQLite reuse the compiled statement.

## Transactions and atomicity

~~~python
import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER)")
connection.executemany("INSERT INTO accounts VALUES (?, ?)", [("a", 100), ("b", 0)])

try:
    with connection:
        connection.execute("UPDATE accounts SET cents = cents - 60 WHERE name = 'a'")
        connection.execute("UPDATE accounts SET cents = cents + 60 WHERE name = 'b'")
        raise RuntimeError("simulated failure")
except RuntimeError as err:
    print("rolled back:", err)

print(connection.execute("SELECT name, cents FROM accounts ORDER BY name").fetchall())
connection.close()
~~~

Both updates are one transaction. The exception rolls back the debit, so the transfer never half-happens — the property that makes databases usable for money and inventory.

## Schema and indexes

~~~python
import sqlite3

connection = sqlite3.connect(":memory:")
connection.executescript(
    """
    CREATE TABLE events (id INTEGER PRIMARY KEY, kind TEXT NOT NULL, at TEXT NOT NULL);
    CREATE INDEX idx_events_kind_at ON events (kind, at);
    """
)
connection.executemany(
    "INSERT INTO events (kind, at) VALUES (?, ?)",
    [("login", "2026-01-01"), ("logout", "2026-01-01"), ("login", "2026-01-02")],
)
plan = connection.execute(
    "EXPLAIN QUERY PLAN SELECT * FROM events WHERE kind = ? ORDER BY at",
    ("login",),
).fetchall()
print(plan[0][3])
connection.close()
~~~

An index on the columns you filter and sort by turns a scan into a lookup. \`EXPLAIN QUERY PLAN\` tells you which one SQLite chose, which is the honest way to check an index rather than assuming.

## Common mistakes

- **String-building SQL.** It is both an injection hole and slower. Use placeholders.
- **One connection shared across threads.** SQLite connections are not thread-safe by default; open one per thread or serialise access.
- **Forgetting to commit.** Without \`with connection\` or \`commit()\`, the write disappears when the process exits.
- **Storing dates as arbitrary strings.** ISO 8601 sorts correctly and is readable; anything else makes range queries fragile.

## What to notice

- The \`with\` block is a transaction, not a close.
- \`?\` placeholders bind values; identifiers such as table names cannot be bound and must be validated against an allowlist.
- Foreign keys are off by default in SQLite; run \`PRAGMA foreign_keys = ON\` per connection.
- SQLite serialises writers, so long transactions block other writers even though readers continue.

## Interview corner

### Why are parameterised queries safer than escaping?

:::answer
Binding sends the value separately from the statement text, so the database parses the SQL once and treats the value purely as data. No quoting rule can be bypassed because the value is never parsed as SQL. Escaping requires every value to be handled correctly, and one missed path becomes an injection. Placeholders are also faster for repeated statements and handle types without string conversion.
:::

### When is SQLite the wrong database?

:::answer
When several machines must write concurrently, when the write volume exceeds a single file's throughput, or when you need roles, replication and network access. SQLite allows one writer at a time, so a write-heavy multi-user service will serialise. It is excellent for local apps, tests, analytics on a single node and read-mostly embedded use, and it is often the right first database before a service earns a bigger one.
:::

### What does the connection context manager actually do?

:::answer
It commits the current transaction when the block exits normally and rolls back when an exception escapes. It does not close the connection and it does not start a transaction explicitly; the driver opens one on the first write. That distinction matters when you reuse a connection across requests and expect it to be closed at the end of a \`with\`.
:::

## Exercise

Build a \`notes.db\` with a \`notes\` table (id, title, body, created_at, pinned). Write functions to add a note, search by a term with \`LIKE\` and a parameter, pin a note, and delete by id. Wrap the delete in a transaction that also writes an audit row, and prove with a forced exception that the audit and the delete roll back together. Add an index for the search column and inspect the query plan.

## Further reading

- [Python docs: sqlite3](https://docs.python.org/3/library/sqlite3.html)
- [SQLite documentation: transactions](https://www.sqlite.org/lang_transaction.html)`,
    },
    {
      slug: "project-task-manager",
      title: "Project: a SQLite-backed task manager",
      minutes: 25,
      summary: "Package a typed, tested CLI with a real database behind it.",
      content: `## Why this matters

This project combines the whole level: a dataclass model, a repository over SQLite, a command-line layer, type hints on the public functions and tests that use a temporary database. It is the shape of most internal tools — a small command surface, a schema, and a thin layer of business rules — and it gives you something to show that is more than a script.

## Layout

~~~text
tasks/
  pyproject.toml
  src/tasks/
    __init__.py
    model.py       Task dataclass and validation
    store.py       TaskStore over sqlite3
    cli.py         argparse commands
  tests/
    test_store.py
~~~

The store owns the schema and every SQL string; the CLI owns argument parsing and printing; the model owns validation. Tests exercise the store directly with \`:memory:\`, so they need no terminal and leave no files behind.

## The model and the store

~~~python
import sqlite3
from dataclasses import dataclass
from datetime import datetime, timezone

@dataclass(frozen=True)
class Task:
    id: int
    title: str
    done: bool
    created_at: str

class TaskStore:
    def __init__(self, connection):
        self.connection = connection
        self.connection.row_factory = sqlite3.Row
        self.connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY,
                title TEXT NOT NULL,
                done INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            """
        )

    def add(self, title):
        cleaned = title.strip()
        if not cleaned:
            raise ValueError("title must not be empty")
        now = datetime.now(timezone.utc).isoformat(timespec="seconds")
        with self.connection:
            cursor = self.connection.execute(
                "INSERT INTO tasks (title, done, created_at) VALUES (?, 0, ?)",
                (cleaned, now),
            )
        return cursor.lastrowid

    def all(self, *, include_done=True):
        query = "SELECT id, title, done, created_at FROM tasks"
        if not include_done:
            query += " WHERE done = 0"
        rows = self.connection.execute(query + " ORDER BY id").fetchall()
        return [Task(row["id"], row["title"], bool(row["done"]), row["created_at"]) for row in rows]

    def complete(self, task_id):
        with self.connection:
            cursor = self.connection.execute(
                "UPDATE tasks SET done = 1 WHERE id = ?", (task_id,)
            )
        if cursor.rowcount == 0:
            raise LookupError(f"no task with id {task_id}")

connection = sqlite3.connect(":memory:")
store = TaskStore(connection)
task_id = store.add("  write the report  ")
store.add("book the room")
store.complete(task_id)

print(store.all())
print(store.all(include_done=False))
try:
    store.complete(999)
except LookupError as err:
    print("missing:", err)
connection.close()
~~~

\`frozen=True\` makes a task value immutable, so a printed row cannot be changed by accident. Every statement uses placeholders, and each write is its own transaction. \`complete\` checks \`rowcount\` because an update that matches nothing is not an error at the SQL level but is one for the caller.

## The command layer

~~~python
import argparse

def build_parser():
    parser = argparse.ArgumentParser(prog="tasks", description="Track tasks")
    sub = parser.add_subparsers(dest="command", required=True)

    add_cmd = sub.add_parser("add", help="add a task")
    add_cmd.add_argument("title")

    list_cmd = sub.add_parser("list", help="list tasks")
    list_cmd.add_argument("--open", action="store_true", help="hide completed tasks")

    done_cmd = sub.add_parser("done", help="complete a task")
    done_cmd.add_argument("id", type=int)
    return parser

parser = build_parser()
print(parser.parse_args(["add", "write tests"]))
print(parser.parse_args(["list", "--open"]))
~~~

In \`cli.py\`, \`main(argv=None)\` parses the arguments, opens the database at a path from an environment variable with a default, dispatches one command and returns an exit code. \`raise SystemExit(main())\` makes that code visible to the shell.

## Tests against a real database

~~~python
import sqlite3
import unittest

class TestTaskStore(unittest.TestCase):
    def setUp(self):
        self.connection = sqlite3.connect(":memory:")
        self.store = TaskStore(self.connection)

    def tearDown(self):
        self.connection.close()

    def test_add_and_list(self):
        self.store.add("one")
        self.store.add("two")
        self.assertEqual([task.title for task in self.store.all()], ["one", "two"])

    def test_rejects_blank_title(self):
        with self.assertRaises(ValueError):
            self.store.add("   ")

    def test_complete_hides_open_task(self):
        task_id = self.store.add("one")
        self.store.complete(task_id)
        self.assertEqual(self.store.all(include_done=False), [])

    def test_missing_id(self):
        with self.assertRaises(LookupError):
            self.store.complete(42)

if __name__ == "__main__":
    unittest.main(argv=["test"], exit=False)
~~~

An in-memory database gives every test a clean schema at no cost, so the tests are fast and order-independent. The same suite runs against a file by changing one line in \`setUp\`.

## Common mistakes

- **SQL in the CLI layer.** It spreads the schema across the program and makes the commands untestable.
- **Trusting \`rowcount\` without checking.** An update or delete that matches nothing is silent, so the caller never learns the id was wrong.
- **Reusing one connection across threads.** Open a connection per thread, or serialise access behind a lock.
- **Returning sqlite3.Row objects from the store.** They leak the driver into every caller. Convert to a dataclass at the boundary.

## What to notice

- The store is the only module that knows SQL, so a schema change touches one file.
- Validation lives in the store as well as the parser, because tests and future callers bypass argparse.
- Writes are small transactions; a multi-step operation should share one \`with connection\` block.
- The CLI depends on the store, never the reverse.

## Interview corner

### How would you test this CLI end to end?

:::answer
Keep the logic in the store and test that directly, then add a few tests that call \`main([...])\` with a temporary database path from an environment variable and capture stdout. That covers argument parsing, dispatch and exit codes without spawning a process. One smoke test can run the installed console script in a subprocess if the packaging itself is a risk.
:::

### Why a repository layer over raw SQL calls?

:::answer
It gives the rest of the program one interface — add, list, complete — and keeps SQL, schema and driver details in one place. Callers become testable with a fake repository, the query can be optimised without touching the CLI, and a later move to PostgreSQL changes one module. The cost is a little indirection, which is worth it as soon as a second caller appears.
:::

### When is SQLite the right choice for a tool like this?

:::answer
When it runs on one machine and has one writer, which covers local tools, desktop apps and small internal services. It gives transactions, indexes and real SQL with no server to run. Move to a server database when several machines write concurrently, when you need network access, or when write throughput exceeds what a single file can take.
:::

## Exercise

Extend the task manager with \`update <id> --title\`, \`delete <id>\` and \`search <term>\`, all parameterised. Add a \`--db\` option that defaults to \`TASKS_DB\` and then \`tasks.db\`, so tests can point at a temporary file. Add tests for searching with a quote in the term (proving binding works) and for deleting a missing id. Finally, add a \`stats\` command that prints open and completed counts using one aggregate query.

## Further reading

- [Python docs: sqlite3](https://docs.python.org/3/library/sqlite3.html)
- [Python docs: argparse](https://docs.python.org/3/library/argparse.html)
- [Python packaging user guide: pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/)`,
    },
  ],
  test: [
    {
      question: "What does calling a generator function return before the first next()?",
      options: [
        "A generator object that has not run any of its body",
        "The first yielded value",
        "A list of every value",
        "None",
      ],
      answer: 0,
      explanation:
        "Calling the function only creates the generator; the body runs on the first next(), which is why argument checks placed before the first yield happen late.",
      lesson: "iterators-and-generators",
    },
    {
      question: "Why does a second for loop over the same generator produce nothing?",
      options: [
        "The generator is exhausted and cannot be replayed",
        "The generator was garbage collected",
        "The loop variable was reused",
        "for loops copy the iterable first",
      ],
      answer: 0,
      explanation:
        "An iterator is single-use. Create a new generator, or materialise a list when the data must be replayed.",
      lesson: "iterators-and-generators",
    },
    {
      question: "What does functools.wraps preserve on a decorated function?",
      options: [
        "The wrapped function's name, docstring and annotations",
        "The wrapper's speed advantage",
        "A copy of the original function body",
        "The caller's arguments",
      ],
      answer: 0,
      explanation:
        "wraps copies metadata so tracebacks, help() and tools see the real function rather than the wrapper.",
      lesson: "closures-and-decorators",
    },
    {
      question: "Why do lambdas created in a loop all see the final loop value?",
      options: [
        "Closures capture the variable, not its value at creation time",
        "Lambdas cannot access loop variables",
        "Python copies the loop variable lazily",
        "The loop variable is global",
      ],
      answer: 0,
      explanation:
        "The closure looks up the name when called. A default argument such as lambda i=i: i binds the current value instead.",
      lesson: "closures-and-decorators",
    },
    {
      question: "Which method runs when a with block exits normally or with an exception?",
      options: [
        "__exit__",
        "__enter__",
        "__del__",
        "__close__",
      ],
      answer: 0,
      explanation:
        "__enter__ runs on entry; __exit__ runs on every exit and receives the exception triple.",
      lesson: "context-managers",
    },
    {
      question: "What does returning True from __exit__ do?",
      options: [
        "Suppresses the exception raised inside the block",
        "Re-raises the exception with a new traceback",
        "Closes the block twice",
        "Skips the cleanup code",
      ],
      answer: 0,
      explanation:
        "A truthy return means the manager handled the exception, so execution continues after the with block.",
      lesson: "context-managers",
    },
    {
      question: "What does list[int] | None mean in an annotation?",
      options: [
        "A list of ints, or None",
        "A list containing ints and None",
        "Either a list or an int, never both",
        "A list whose length may be zero",
      ],
      answer: 0,
      explanation:
        "The union applies to the whole value: the function may return a list of ints or no value at all.",
      lesson: "type-hints",
    },
    {
      question: "What does a Protocol describe?",
      options: [
        "The methods an object must provide, without requiring inheritance",
        "A private base class",
        "A runtime validation rule",
        "A serialisation format",
      ],
      answer: 0,
      explanation:
        "Protocols are structural: any class with matching methods satisfies the type, even a third-party one that never imports it.",
      lesson: "type-hints",
    },
    {
      question: "What does functools.partial return?",
      options: [
        "A new callable with some arguments already fixed",
        "The result of calling the function once",
        "A generator over the arguments",
        "A cached version of the function",
      ],
      answer: 0,
      explanation:
        "partial freezes arguments and returns a callable; it does not call the function.",
      lesson: "functional-toolkit",
    },
    {
      question: "Why must input be sorted before itertools.groupby?",
      options: [
        "It only groups adjacent equal keys",
        "It requires a sorted key function",
        "It sorts internally and rejects unsorted input",
        "It returns groups in reverse order otherwise",
      ],
      answer: 0,
      explanation:
        "groupby starts a new group whenever the key changes, so the same key appears in several groups unless equal keys are adjacent.",
      lesson: "functional-toolkit",
    },
    {
      question: "Why does a src/ layout catch packaging mistakes earlier?",
      options: [
        "The package must be installed before tests can import it",
        "It makes imports faster",
        "It prevents circular imports",
        "It removes the need for __init__.py",
      ],
      answer: 0,
      explanation:
        "With src/, running from the repository root does not put the package on the path, so tests exercise the installed package.",
      lesson: "modules-and-packaging",
    },
    {
      question: "What does `python -m shop.cli` do differently from running the file path?",
      options: [
        "It runs the module with the package root importable",
        "It compiles the module first",
        "It skips the __main__ guard",
        "It installs the package",
      ],
      answer: 0,
      explanation:
        "The -m form adds the current directory to sys.path and imports the module by name, so absolute package imports work.",
      lesson: "modules-and-packaging",
    },
    {
      question: "Why must an HTTP client set a timeout?",
      options: [
        "Without one a stalled socket can block the worker indefinitely",
        "The server rejects requests without one",
        "It makes JSON parsing faster",
        "It enables retries automatically",
      ],
      answer: 0,
      explanation:
        "A timeout converts an unbounded wait into an error you can retry, fall back from or report.",
      lesson: "http-and-apis",
    },
    {
      question: "Which failure should not be retried?",
      options: [
        "A 400 response to a malformed request",
        "A connection reset",
        "A 503 from a gateway",
        "A read timeout",
      ],
      answer: 0,
      explanation:
        "Client errors are deterministic: the same request fails the same way. Retrying wastes capacity and can trigger rate limits.",
      lesson: "http-and-apis",
    },
    {
      question: "Why do threads not speed up a pure-Python CPU loop?",
      options: [
        "The GIL lets only one thread execute bytecode at a time",
        "Threads cannot share memory",
        "Python threads run on one CPU by design",
        "The loop releases the GIL too often",
      ],
      answer: 0,
      explanation:
        "CPython serialises bytecode execution, so CPU-bound work needs processes; threads help when the work waits on I/O.",
      lesson: "threads-and-processes",
    },
    {
      question: "What does awaiting a task that is not finished do?",
      options: [
        "Suspends the current coroutine and lets the loop run other tasks",
        "Blocks the thread until the task completes",
        "Starts a new thread for the task",
        "Raises TimeoutError immediately",
      ],
      answer: 0,
      explanation:
        "await yields control to the event loop, which resumes the coroutine when the awaited task completes.",
      lesson: "asyncio",
    },
    {
      question: "What does pytest's tmp_path fixture provide?",
      options: [
        "A unique temporary directory per test",
        "A shared directory for the whole session",
        "A path to the project root",
        "An in-memory filesystem",
      ],
      answer: 0,
      explanation:
        "Each test gets its own directory, which removes shared state and keeps tests order-independent.",
      lesson: "testing-with-pytest",
    },
    {
      question: "Why use ? placeholders instead of formatting values into SQL?",
      options: [
        "Values are sent separately, so they are never parsed as SQL",
        "Placeholders are required by sqlite3",
        "They make queries case-insensitive",
        "They cache the result set",
      ],
      answer: 0,
      explanation:
        "Binding keeps data out of the statement text, which closes the injection hole and lets SQLite reuse the compiled query.",
      lesson: "sqlite3",
    },
  ],
  cheatSheet: `## Generators

~~~python
def chunks(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch

squares = (n * n for n in range(10))   # lazy
next(squares)
~~~

- Calling a generator function runs no body; the first next() starts it.
- A generator is single-use. Create a new one to replay.
- yield from delegates to another iterable.
- islice, takewhile and break are how infinite iterators are stopped.

## Decorators

~~~python
import functools

def retry(times=3, exceptions=(ValueError,)):
    def decorate(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions:
                    if attempt == times:
                        raise
        return wrapper
    return decorate
~~~

- @decorator is func = decorator(func), applied at import time.
- Always forward *args, **kwargs and use functools.wraps.
- @lru_cache needs hashable arguments and a pure function.
- Closures capture names; bind loop values with a default argument.

## Context managers

~~~python
from contextlib import contextmanager, suppress

@contextmanager
def transaction(connection):
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise

with suppress(FileNotFoundError):
    open("missing.txt")
~~~

- __enter__ returns the as value; __exit__ runs on every exit.
- Returning True from __exit__ suppresses the exception.
- with connection commits or rolls back; it does not close.
- Cleanup belongs in finally, or in a manager.

## Types

~~~python
from typing import Iterable, Protocol, TypeVar

T = TypeVar("T")

def first(items: Iterable[T]) -> T | None:
    return next(iter(items), None)

class Repo(Protocol):
    def get(self, key: str) -> str | None: ...
~~~

- Annotate public functions, data shapes and boundaries, not every local.
- X | None forces the caller to handle absence.
- TypedDict for JSON shapes; dataclass once behaviour exists.
- Protocol types behaviour without inheritance. Run mypy or pyright in CI.

## Functional tools

- Comprehension = map plus optional filter; use map(int, xs) for existing functions.
- sorted(key=...) computes the key once; tuple keys give multi-field order.
- functools.partial freezes arguments; reduce folds a sequence.
- itertools: accumulate, pairwise, groupby (sort first), chain, product, islice.

## Modules and packaging

- Every .py file is a module; a directory with __init__.py is a package.
- Use absolute imports; relative imports only inside a package.
- src/ layout forces installation before import.
- pyproject.toml: [project], dependencies, [project.scripts] entry point.
- Run modules with python -m package.module, not by file path.

## HTTP

~~~python
from urllib.request import urlopen
from urllib.error import HTTPError, URLError

try:
    with urlopen(url, timeout=3) as response:
        payload = response.read()
except HTTPError as err:
    print(err.code, err.read()[:200])
except URLError as err:
    print("transport:", err.reason)
~~~

- Always set a timeout; bound the whole operation too.
- Retry only timeouts, connection resets, 429 and 5xx, with backoff and jitter.
- Never retry 400, 401, 403, 404 or 422.
- Validate the JSON shape before trusting it; raise a domain error at the boundary.

## Concurrency

| Workload | Tool |
| --- | --- |
| network or disk waiting | threads or asyncio |
| pure Python CPU | processes |
| thousands of sockets | asyncio |
| shared mutable state | lock or queue |

- The GIL serialises bytecode, not your data; compound operations still need locks.
- ThreadPoolExecutor bounds concurrency; unbounded threads exhaust memory.
- asyncio: async def, await yields, asyncio.run at the top, TaskGroup for structure.
- Never call time.sleep or a blocking client inside a coroutine; use asyncio.sleep or to_thread.

## Testing

- pytest: test_*.py, plain asserts, one behaviour per test.
- @pytest.mark.parametrize turns a case table into one test.
- Fixtures by name; tmp_path is unique per test; function scope by default.
- Fake your own interfaces; mock only boundaries you do not control.
- Inject the clock and the seed instead of patching globals.

## SQLite

~~~python
import sqlite3

connection = sqlite3.connect("app.db")
connection.row_factory = sqlite3.Row
with connection:
    connection.execute(
        "INSERT INTO tasks (title, done) VALUES (?, ?)", (title, 0)
    )
rows = connection.execute("SELECT * FROM tasks WHERE done = ?", (0,)).fetchall()
~~~

- ? placeholders bind values; identifiers need an allowlist.
- with connection commits or rolls back; close() is separate.
- ISO 8601 timestamps sort correctly.
- Index the columns you filter and sort by; check EXPLAIN QUERY PLAN.
- One writer at a time: SQLite fits local tools and read-mostly services.

## Project checklist

1. model.py validates, store.py owns SQL, cli.py owns argv.
2. The store returns dataclasses, never driver rows.
3. Every write is a parameterised statement inside a transaction.
4. Check rowcount so a missing id is an error.
5. Tests use :memory: and cover blank input, missing ids and filters.
6. main(argv=None) returns an exit code; raise SystemExit(main()).`,
};
