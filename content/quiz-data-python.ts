/**
 * Quiz rows for Python Beginner:
 * "question|option A|option B|option C|option D|answerIndex|explanation"
 * Keyed by `python/<lessonSlug>`.
 */
export const pythonQuiz: Record<string, string[]> = {
  "python/getting-started": [
    "Which command creates a virtual environment in a folder named .venv?|python -m venv .venv|pip install venv|python venv new .venv|virtualenv --create .venv|0|venv is part of the standard library, so the module creates the environment with no extra install.",
    "What is `pip freeze > requirements.txt` for?|Recording the exact installed package versions|Deleting installed packages|Freezing the interpreter version|Compiling the project|0|The file pins versions so another machine installs the same set with `pip install -r requirements.txt`.",
    "When does the block under `if __name__ == \"__main__\":` run?|Only when the file is executed directly|Every time the file is imported|Only inside a virtual environment|When the module is installed|0|On import, `__name__` is the module name, so the guarded block is skipped.",
    "Which command checks that a script works without opening a file?|python -c \"print('ok')\"|python --open|pip run -c|python -m check|0|The `-c` flag runs the string as a program, which isolates interpreter problems from file problems.",
  ],
  "python/values-and-types": [
    "What does `bool('0')` return?|True|False|0|A ValueError|0|Any non-empty string is truthy; only the empty string, 0, empty containers, None and False are falsy.",
    "Which comparison should you use to test for None?|`value is None`|`value == None`|`value === None`|`value != False`|0|None is a singleton, so identity is the precise test; `==` can be overloaded by a class.",
    "What does `7 % 2` return?|1|3|3.5|0|0|The remainder after floor division is 1, since 2 * 3 + 1 = 7.",
    "Which type should hold a money amount?|`Decimal` or integer cents, never a binary float|`float`, because it stores decimal fractions directly|`bool`, because true or false covers both of the cases|`complex`, because money has a real and an imaginary part|0|Binary floats cannot represent most decimal fractions exactly, so totals drift.",
    "What is `type(True).__name__`?|bool|int|str|NoneType|0|`True` is a `bool`, although `bool` is a subclass of `int` and `True + True` is 2.",
  ],
  "python/control-flow-and-functions": [
    "Why is `def add(item, basket=[])` a bug?|The default list is created once and shared between calls|Lists cannot be used as default arguments in Python at all|The function returns None instead of returning the new list|The list is copied on every single call, so nothing can leak|0|Defaults are evaluated at definition time, so appends accumulate across calls; use None and create the list inside.",
    "When does a loop's else clause run?|When the loop ends without hitting break|Only when the loop body never ran|After every iteration|When the loop raises|0|The else belongs to the loop: normal completion runs it, break or return skips it.",
    "In `def area(w, h=1.0, *, label=None)`, what does the asterisk mean?|Parameters after it are keyword-only|The function takes a list|It multiplies the arguments|It marks a docstring|0|Keyword-only parameters force readable call sites such as `area(3, 4, label='desk')`.",
    "What does a function return when it has no return statement?|None|0|An empty string|The last expression|0|Python implicitly returns None, which is why callers fail on NoneType when a return is missing.",
    "What does `zip(a, b, strict=True)` do when the iterables differ in length?|Raises ValueError|Truncates to the shorter one|Pads with None|Repeats the shorter one|0|Strict mode turns a silent truncation into an error, which catches data bugs early.",
  ],
  "python/collections-and-comprehensions": [
    "How do you de-duplicate a list while keeping first-seen order?|list(dict.fromkeys(items))|list(set(items))|sorted(set(items))|items.unique()|0|Dicts preserve insertion order and keep the first position of an existing key.",
    "What does `xs = xs.sort()` leave in `xs`?|None|The sorted list|A copy of the list|A tuple of pairs|0|`sort` mutates in place and returns None; use `sorted(xs)` for a new list.",
    "Which value is a valid dictionary key?|A tuple of strings|A list|A dict|A set|0|Keys must be hashable; a tuple of immutable values qualifies, while lists, dicts and sets do not.",
    "What does `Counter(['a', 'b', 'a'])` give you?|A mapping of item to count|A sorted list|A set of unique items|A list of pairs sorted by value|0|Counter counts hashable items in one pass and offers `most_common`.",
    "What does `nums.insert(0, value)` cost on a list of n items?|O(n)|O(1)|O(log n)|O(n log n)|0|Every existing element shifts one slot right; appending and popping at the end are O(1).",
  ],
  "python/strings-and-text": [
    "Which method removes the prefix `https://` from a URL?|removeprefix('https://')|strip('https://')|trim('https://')|lstrip('https://')|0|strip and lstrip treat the argument as a set of characters; removeprefix matches the exact prefix.",
    "Why is `''.join(pieces)` faster than `+=` in a loop?|Each += copies the accumulated string, so the loop is quadratic|join runs in another thread, so it overlaps the whole loop|+= creates bytes instead of a new string object each time|join sorts the pieces before it copies them into place|0|Strings are immutable; join allocates once and copies each piece into place.",
    "What is the difference between `text.split(' ')` and `text.split()`?|split() collapses whitespace runs and drops empty strings|They are identical, so either form is safe to use here|split() keeps empty strings and every repeated separator|split(' ') splits on any whitespace, not just one space|0|The no-argument form is the right tool for human-written text; the explicit separator is for machine formats.",
    "How do you reverse the words in a sentence?|' '.join(sentence.split()[::-1])|sentence[::-1]|sentence.reverse()|' '.join(reversed(sentence))|0|Split into words, reverse the list of words, join with one space; reversing the string reverses letters too.",
    "What does `len('🙂')` return in Python 3?|1|4|2|0|0|len counts Unicode code points; the emoji is one code point and four UTF-8 bytes.",
  ],
  "python/classes-and-objects": [
    "What does `@dataclass` generate from the annotations?|__init__, __repr__ and __eq__|Only __init__|A builder and a JSON serialiser|Nothing until you call dataclass() again|0|The decorator writes the constructor, a readable representation and value equality.",
    "A class defines `count = 0`, and `__init__` runs `self.count += 1`. What happens?|An instance attribute shadows the class attribute|The class attribute changes for all instances|It raises AttributeError|A new class is created|0|Reading falls back to the class, but assignment through self writes to the instance.",
    "What is `__repr__` for?|An unambiguous developer-facing representation|The user-facing display string only|Serialising to JSON|Comparing two objects|0|It is what the REPL and containers show; `__str__` is the user-facing form and falls back to it.",
    "Why use a property instead of a public attribute?|It runs validation code on access and can protect an invariant|It is faster to read than a plain instance attribute|It makes the attribute private to the Python runtime|It serialises the value automatically when needed|0|A property with no setter makes the value read-only and can validate in the setter.",
  ],
  "python/files-errors-and-modules": [
    "Which block always runs, whether or not an exception was raised?|finally|else|except|try|0|finally is for cleanup: it runs on success, on failure and on return.",
    "What does `raise ValueError('bad config') from err` preserve?|The original exception as __cause__|Only the new message|The line number only|Nothing|0|Exception chaining keeps the low-level cause in the traceback, which makes the failure debuggable.",
    "Why pass `encoding='utf-8'` to open()?|The platform default differs, so the same file can raise or mojibake|It makes reading faster by skipping the decode step entirely|It is required by Python 3.12 and every later release|It enables newline translation on Windows and Linux|0|Windows and Linux default to different encodings; explicit UTF-8 behaves the same everywhere.",
    "Why is a bare `except:` dangerous?|It catches KeyboardInterrupt and programming errors too|It is slower than catching Exception by name|It only catches ValueError, so other errors escape|It cannot be used together with a try block|0|It hides bugs and breaks Ctrl+C, so the failure you needed to see disappears.",
    "Why open a CSV file with `newline=''`?|So the csv module controls line endings on every platform|To skip the header row while reading the file|To read the file as bytes rather than text|To append new rows instead of overwriting the file|0|Otherwise the newline translation can produce blank rows on Windows.",
  ],
  "python/testing-and-debugging": [
    "What is the point of `self.subTest` in a loop of cases?|It keeps running after one case fails and reports which input broke|It runs the cases in parallel across threads|It skips the failing cases and reports only the rest|It makes the whole test suite run much faster|0|Each iteration is isolated, so one bad input does not hide the results of the rest.",
    "Which assertion checks that a call raises?|assertRaises(ValueError)|assertEqual(result, ValueError)|assertTrue(call())|assertIsNone(call())|0|The context manager fails the test when the expected exception is not raised.",
    "What makes a good unit test?|Fast, deterministic and independent of other tests|Covering every line of the module at least once|Using the real network and database for realism|Depending on the current time and the machine clock|0|Isolation and determinism are what make a failure meaningful; coverage alone proves little.",
    "Where in a traceback do you find the exception and its message?|The last line|The first line|The middle frame|The file header|0|Read bottom-up: the last line names the error, the frame above shows where it was raised.",
  ],
  "python/standard-library-tour": [
    "Why does `json.dumps` fail on a set?|JSON has no set type, so convert it to a list first|Sets are not hashable, so they cannot be keys|The set is too large for the encoder to buffer|json only accepts strings and numbers, not containers|0|JSON supports objects, arrays, strings, numbers, booleans and null; everything else needs conversion.",
    "What does `deque(maxlen=3)` do when a fourth item is appended?|Drops the oldest item|Raises IndexError|Doubles its size|Ignores the new item|0|A bounded deque keeps the most recent n items, which is ideal for a rolling window.",
    "What replaces `datetime.utcnow()` in modern Python?|datetime.now(timezone.utc)|datetime.now()|time.time()|date.today()|0|utcnow returns a naive value and is deprecated in 3.12; the aware form is the replacement.",
    "What does `type=` on an argparse argument do?|Converts and validates the value before your code sees it|Sets the help text shown for the argument|Makes the argument required on every invocation|Chooses which subcommand the value belongs to|0|The parser converts the string and reports a usage error when conversion fails.",
    "What does `Path('report.tar.gz').suffix` return?|.gz|.tar.gz|report|tar|0|suffix is the last component; use `.suffixes` for every suffix.",
  ],
  "python/project-expense-tracker": [
    "Why store amounts as integer cents?|Integer arithmetic is exact, while floats drift and make totals wrong|JSON cannot store decimal numbers without losing precision|Cents use less disk space than formatted strings|argparse only accepts integers for numeric arguments|0|Binary floats cannot represent most decimal amounts exactly; format only when displaying.",
    "What should `load(path)` return when the file does not exist yet?|An empty list|A ValueError|None|An empty string|0|A missing file is the normal first run; only an existing but corrupt file is an error.",
    "The JSON file is corrupt. What should the tool do?|Report the file and the parse error, then exit non-zero|Start from an empty list and continue silently|Delete the file and recreate it on the next save|Retry the parse until the file eventually succeeds|0|Silently starting empty means the next save overwrites the user's data.",
    "Why give `main` a parameter such as `main(argv=None)`?|Tests can pass arguments instead of editing sys.argv|It runs faster because argparse caches the list|argparse requires the parameter to be present|It makes the function global to the whole module|0|An explicit argument list keeps the entry point testable without a terminal.",
  ],
};
