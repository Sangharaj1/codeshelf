/**
 * Quiz rows for Python Intermediate:
 * "question|option A|option B|option C|option D|answerIndex|explanation"
 * Keyed by `python-intermediate/<lessonSlug>`.
 */
export const pythonIntermediateQuiz: Record<string, string[]> = {
  "python-intermediate/iterators-and-generators": [
    "What does calling a generator function return before the first next()?|A generator object that has not executed any of its body|The first value that the function yields|A list containing every value it would yield|None, because the body has not started|0|Calling the function only creates the generator; the body runs on the first next().",
    "Why does a second loop over the same generator yield nothing?|The generator was exhausted by the first loop and cannot replay|The generator was garbage collected after the first loop|The loop variable still holds the last value it saw|for loops copy the iterable before iterating it|0|An iterator is single-use; create a new generator or materialise a list when the data must be replayed.",
    "Which call stops the infinite itertools.count iterator?|islice(count(), 5)|list(count())|len(count())|count().stop()|0|islice takes a bounded slice; list would try to consume the infinite sequence.",
    "What does yield from do?|Delegates to another iterable and forwards values from it|Copies every value of the iterable into a list|Runs the iterable in a separate thread|Returns the iterable to the caller|0|It forwards values, send and exceptions to the inner generator, which keeps delegation semantics correct.",
  ],
  "python-intermediate/closures-and-decorators": [
    "What does functools.wraps preserve?|The wrapped function's name, docstring and annotations|A copy of the wrapped function's body and locals|The wrapper's own name and its call count|The original arguments of the last call|0|wraps copies metadata so tracebacks, help() and tools see the real function.",
    "Why do lambdas in a loop all see the final value?|Closures capture the variable, not its value at creation|Lambdas cannot read variables from the loop scope|Python copies the loop variable only after the loop|The loop variable is global and shared by all of them|0|The closure looks up the name when called; a default argument binds the current value instead.",
    "How many functions does a decorator with arguments involve?|Three: one for the arguments and two for the wrapper|Two: the decorator and the wrapped function|One: the wrapper replaces the original|Four: one per argument plus the wrapper|0|The outer call receives the arguments, the middle receives the function, and the inner is the replacement.",
    "When does a decorator's outer function run?|At import time, when the decorated function is defined|On every call to the decorated function|Only when the wrapper raises an error|When the module is first imported by a test|0|Decorators are applied at definition time; the wrapper runs on each call.",
  ],
  "python-intermediate/context-managers": [
    "Which method runs on both normal and exceptional exit?|__exit__|__enter__|__del__|__close__|0|__exit__ always runs and receives the exception triple; __enter__ runs only on entry.",
    "What does returning True from __exit__ do?|Suppresses the exception raised inside the block|Re-raises the exception with a new traceback|Runs the block a second time from the start|Skips the cleanup code after the yield|0|A truthy return means the manager handled the failure, so execution continues after the block.",
    "What must follow the yield in a @contextmanager generator?|A try/finally block so cleanup survives exceptions|A return statement with the context value|Another yield that repeats the setup|A call to contextlib.closing around the resource|0|Without try/finally, an exception inside the block skips the cleanup code entirely.",
    "Which helper ignores one specific exception?|contextlib.suppress|contextlib.closing|contextlib.ExitStack|contextlib.nullcontext|0|suppress is the readable form of an empty except for a specific, expected error.",
  ],
  "python-intermediate/type-hints": [
    "Are type hints enforced when the function is called?|No, a separate checker verifies them before runtime|Yes, Python raises TypeError on a wrong type|Only for arguments, not for return values|Only when the module uses from __future__|0|Annotations are metadata; mypy or pyright is what checks them.",
    "What does X | None mean?|The value is either an X or absent|X contains None among its items|X may be None or an empty value|Either X or None, never both|0|The union applies to the whole value, forcing callers to handle absence before use.",
    "What does a Protocol type accept?|Any object whose methods match, with no inheritance|Only classes that explicitly inherit from it|Only dataclasses with matching field names|Any object, because protocols are not checked|0|Protocols are structural, so third-party classes satisfy them without importing the protocol.",
    "What is a TypedDict for?|Documenting the keys of a plain dictionary at a boundary|Enforcing dictionary keys at runtime on every access|Converting a dictionary into a dataclass instance|Storing typed values in a SQLite table with a schema|0|It types JSON and configuration shapes at the edge without a runtime cost.",
  ],
  "python-intermediate/functional-toolkit": [
    "When is a comprehension clearer than map?|When the transformation is an expression rather than a named function|When the function already exists and has a short name|When the result must be consumed several times|When the input is a generator rather than a list|0|A comprehension reads in result order and avoids lambda noise; map wins for an existing function.",
    "What does functools.partial return?|A new callable with some arguments already fixed|The result of calling the function once|A generator over the function's arguments|A cached copy of the function's result|0|partial freezes arguments and returns a callable; it does not call the function.",
    "Why must input be sorted before itertools.groupby?|It only groups equal keys that are adjacent|It requires a sorted key function|It sorts the input itself and rejects the rest|It returns groups in reverse order otherwise|0|groupby starts a new group whenever the key changes, so equal keys must sit together.",
    "What does a leading minus in a sort key do?|Reverses the order of that numeric field|Removes that field from the sort|Sorts that field as a string|Raises TypeError for negative keys|0|Negating a number reverses its ordering while tuple keys keep later fields ascending.",
  ],
  "python-intermediate/modules-and-packaging": [
    "What does the src/ layout force?|The package must be installed before it can be imported|Every module must use relative imports|Tests must live inside the package folder|The package must be pure Python with no data|0|Running from the repository root cannot shadow the installed package, so packaging errors surface early.",
    "What does python -m package.module do?|Runs the module with the package root importable|Compiles the module to bytecode and exits|Installs the module as a console script|Runs the module without its __main__ guard|0|The -m form adds the current directory to sys.path and imports by name, so absolute imports work.",
    "What belongs in __init__.py?|The package's public re-exports and __all__|Every implementation detail of the package|Only the version string and nothing else|The test suite for the package modules|0|Keep it to the public surface; heavy imports slow every consumer and invite cycles.",
    "Which import style survives moving a module?|Absolute imports from the package root|Relative imports with a single dot|Imports based on the current directory|Wildcard imports from the package|0|Absolute imports name the full path and work no matter where the module is imported from.",
  ],
  "python-intermediate/http-and-apis": [
    "Which exception carries a 4xx status?|HTTPError, which is also a response object|URLError, which wraps a transport failure|TimeoutError, raised by urlopen only|ValueError, raised for a bad status|0|HTTPError exposes the status, headers and body, which is usually the most useful error message.",
    "Which response should be retried?|A 503 from a gateway that may recover|A 400 for a malformed request|A 404 for a missing resource|A 401 with an expired token|0|Only transient failures improve on retry; client errors are deterministic.",
    "Why is a timeout mandatory?|A stalled socket can otherwise block a worker forever|The server closes connections without one|It enables automatic retries in urllib|It encrypts the request before sending|0|A timeout turns an unbounded wait into a bounded error you can handle.",
    "What does json.loads guarantee?|Valid JSON syntax, but not the shape you expect|The exact fields your program documents|That every value is a string or number|That the response status was successful|0|The decoder checks syntax only; validate the fields at the boundary.",
  ],
  "python-intermediate/threads-and-processes": [
    "Why do threads not speed up a CPU-bound loop?|The GIL allows one thread to run bytecode at a time|Threads cannot access the same memory|Python schedules threads on a single core|The loop releases the GIL too often to help|0|CPython serialises bytecode, so CPU work needs processes; threads help when the work waits.",
    "What does a lock protect?|A compound operation on shared mutable state|The interpreter from garbage collection|The order in which threads are started|Memory from being copied between threads|0|counter += 1 is several bytecodes, and two threads can interleave between them.",
    "When should you use processes instead of threads?|For CPU-bound work that must run in parallel|For network requests that mostly wait|When the work needs shared memory|When tasks must return large objects|0|Separate interpreters sidestep the GIL; the cost is memory and serialisation.",
    "What does ThreadPoolExecutor.map preserve?|The input order of the results|The completion order of the tasks|The thread that ran each task|The exceptions raised by each task|0|map returns results positionally, so index i belongs to the i-th input.",
  ],
  "python-intermediate/asyncio": [
    "What does awaiting a pending task do?|Suspends the coroutine and lets the loop run other tasks|Blocks the thread until the task finishes|Starts a new OS thread for the task|Raises TimeoutError when the task is slow|0|await yields control; the loop resumes the coroutine when the awaited task completes.",
    "What does asyncio.gather preserve?|The input order of the results|The completion order of the coroutines|The order the tasks were created|Nothing; results arrive as a set|0|Results are positional, so a slow first task does not reorder the output.",
    "What blocks the whole event loop?|Calling time.sleep inside a coroutine|Awaiting asyncio.sleep in a task|Using asyncio.gather with many tasks|Cancelling a task before it starts|0|time.sleep blocks the thread, so the loop cannot switch to any other task.",
    "How do you run blocking code in asyncio?|Await asyncio.to_thread with the function|Call the function directly in the coroutine|Wrap it in asyncio.sleep first|Use time.sleep inside a TaskGroup|0|to_thread runs the call in a worker thread and returns an awaitable.",
  ],
  "python-intermediate/testing-with-pytest": [
    "What does parametrize turn into a test?|One test that runs once per row of cases|One test per module of the package|A fixture shared by the whole session|A mock that replaces the function|0|Each row is reported separately, so a failing input names itself.",
    "What is tmp_path?|A unique temporary directory per test|A shared directory for the session|The path to the project root|An in-memory filesystem for tests|0|Per-test isolation removes shared state and keeps the suite order-independent.",
    "When should you mock?|At a boundary you do not control, such as the network|Around your own pure functions, to isolate them|For every function call inside the test|Whenever a test runs slower than a second|0|Mock the network, the clock or a third-party service; test your own logic directly.",
    "How do you test code that reads the clock?|Inject a clock with a fixed now() in the test|Patch time.time globally in every test|Sleep until the expected time arrives|Skip the test when the clock changes|0|Injection documents the dependency and does not leak into other tests.",
  ],
  "python-intermediate/sqlite3": [
    "What does with connection do?|Commits on success and rolls back on an exception|Closes the connection at the end of the block|Creates a new database file if it is missing|Locks the database for the whole block|0|It is a transaction, not a close; call close() when the connection is done.",
    "Why use ? placeholders?|Values are sent separately and never parsed as SQL|They make the query run in a transaction|They cache the result set between calls|They are required by the sqlite3 module|0|Binding closes the injection hole and lets SQLite reuse the compiled statement.",
    "What does row_factory = sqlite3.Row give you?|Name-based access to columns without a dict copy|Automatic conversion of rows to dataclasses|A list of column names instead of values|Caching of repeated queries by row id|0|Rows behave like mappings while staying compact.",
    "When is SQLite a poor fit?|When several machines must write at the same time|When the data must survive a restart|When queries need joins and indexes|When the dataset fits on one disk|0|SQLite serialises writers; a multi-machine write-heavy service needs a server database.",
  ],
  "python-intermediate/project-task-manager": [
    "Why does the store return dataclasses?|So driver rows do not leak into every caller|Because dataclasses are faster than tuples|Because sqlite3 requires dataclass rows|So the CLI can print them without code|0|Converting at the boundary keeps the rest of the program independent of the driver.",
    "Why check rowcount after an update?|An update that matched nothing is silent otherwise|rowcount caches the result of the query|It closes the cursor automatically|It commits the transaction early|0|A missing id is not a SQL error, so the caller must be told explicitly.",
    "Where should SQL live?|In the store, so the schema has one owner|In the CLI, next to the command that uses it|In the tests, so they can assert on it|In the dataclass, as a class method|0|One module owning the schema keeps changes and tests in one place.",
    "How do tests get a clean database?|Connect to :memory: in setUp for each test|Delete the shared file before the suite|Use one connection for every test|Mock sqlite3.connect in every test|0|An in-memory database creates the schema per test at no cost.",
  ],
};
