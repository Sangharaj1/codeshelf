export type ExerciseHelpEntry = { hint: string; solution: string };

/** Keyed by `python-intermediate/<lessonSlug>`. */
export const pythonIntermediateHelp: Record<string, ExerciseHelpEntry> = {
  "python-intermediate/iterators-and-generators": {
    hint: "Accumulate into a small list, yield it when it reaches the size, and flush the remainder after the loop. `take` can use `islice`.",
    solution: `~~~python
from itertools import islice

def chunks(iterable, size):
    if size <= 0:
        raise ValueError("size must be positive")
    batch = []
    for item in iterable:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch

def take(iterable, n):
    yield from islice(iterable, n)

evens = (n for n in range(1_000_000) if n % 2 == 0)
first_three = take(chunks(evens, 1000), 3)
print(sum(sum(batch) for batch in first_three))
~~~

Only one batch of 1,000 is alive at a time, and take stops pulling after three of them, so the million-element range is never materialised.`,
  },
  "python-intermediate/closures-and-decorators": {
    hint: "The outer function takes the settings, the middle takes the function, the inner wraps the call in a loop and re-raises on the final attempt.",
    solution: `~~~python
import functools
import time

def retry(times=3, exceptions=(ValueError,), delay=0.0):
    def decorate(function):
        @functools.wraps(function)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return function(*args, **kwargs)
                except exceptions:
                    if attempt == times:
                        raise
                    if delay:
                        time.sleep(delay)
        return wrapper
    return decorate

calls = {"count": 0}

@retry(times=3, delay=0.01)
def flaky():
    calls["count"] += 1
    if calls["count"] < 3:
        raise ValueError("not yet")
    return "ok"

print(flaky(), calls["count"])
~~~

The decorator lists only the exceptions it understands, so KeyboardInterrupt and programming errors propagate instead of being retried. The final attempt re-raises the original error rather than a generic one.`,
  },
  "python-intermediate/context-managers": {
    hint: "Use a class or @contextmanager for the transaction; for temporary_setting, save \`mapping.get(key, sentinel)\` and restore in \`finally\`.",
    solution: `~~~python
import sqlite3
from contextlib import contextmanager

@contextmanager
def transaction(connection):
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise

@contextmanager
def temporary_setting(mapping, key, value):
    missing = object()
    previous = mapping.get(key, missing)
    mapping[key] = value
    try:
        yield mapping
    finally:
        if previous is missing:
            mapping.pop(key, None)
        else:
            mapping[key] = previous

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE t (value INTEGER)")

try:
    with transaction(connection):
        connection.execute("INSERT INTO t VALUES (1)")
        raise RuntimeError("boom")
except RuntimeError:
    pass
print(connection.execute("SELECT COUNT(*) FROM t").fetchone()[0])

config = {"debug": False}
with temporary_setting(config, "debug", True):
    print(config["debug"])
print(config)
~~~

The sentinel distinguishes "key absent" from "key present with value None", and the finally block restores the mapping even when the body raises.`,
  },
  "python-intermediate/type-hints": {
    hint: "Annotate the dataclass fields, the return types and the Protocol method. \`Catalog\` needs no inheritance to satisfy \`Repository\`.",
    solution: `~~~python
from dataclasses import dataclass, field
from typing import Iterable, Protocol

@dataclass(frozen=True)
class Product:
    name: str
    price: int
    tags: tuple[str, ...] = ()

class Repository(Protocol):
    def get(self, name: str) -> Product | None: ...

class Catalog:
    def __init__(self, products: Iterable[Product] = ()) -> None:
        self._products = list(products)

    def add(self, product: Product) -> None:
        self._products.append(product)

    def get(self, name: str) -> Product | None:
        return next((p for p in self._products if p.name == name), None)

    def by_tag(self, tag: str) -> list[Product]:
        return [p for p in self._products if tag in p.tags]

def total(products: Iterable[Product]) -> int:
    return sum(product.price for product in products)

def describe(repository: Repository, name: str) -> str:
    product = repository.get(name)
    return "missing" if product is None else product.name

catalog = Catalog([Product("pen", 250, ("office",)), Product("book", 900)])
print(total(catalog.by_tag("office")), describe(catalog, "pen"))
~~~

\`describe\` accepts a \`Repository\`, and \`Catalog\` satisfies it structurally, so no inheritance is needed. mypy or pyright will check the annotations without changing runtime behaviour.`,
  },
  "python-intermediate/functional-toolkit": {
    hint: "Filter completed orders, group by customer with a defaultdict, then sort the totals by value. A tuple key handles ties.",
    solution: `~~~python
from collections import defaultdict

orders = [
    {"customer": "ada", "amount": 120, "status": "completed"},
    {"customer": "ada", "amount": 30, "status": "completed"},
    {"customer": "grace", "amount": 80, "status": "completed"},
    {"customer": "alan", "amount": 210, "status": "pending"},
]

revenue = sum(order["amount"] for order in orders if order["status"] == "completed")
print(revenue)

by_customer = defaultdict(list)
for order in orders:
    if order["status"] == "completed":
        by_customer[order["customer"]].append(order["amount"])

totals = {name: sum(values) for name, values in by_customer.items()}
top = sorted(totals.items(), key=lambda pair: (-pair[1], pair[0]))[:3]
print(top)

average_over_50 = [
    name for name, values in by_customer.items() if sum(values) / len(values) > 50
]
print(average_over_50)
~~~

One pass builds the per-customer lists, and the sort key is a tuple so equal totals fall back to the name. The comprehension reads as the question it answers.`,
  },
  "python-intermediate/modules-and-packaging": {
    hint: "Move logic into \`src/tool/core.py\`, re-export it from \`__init__.py\`, and give \`cli.py\` a \`main(argv=None)\` returning an exit code.",
    solution: `~~~text
tool/
  pyproject.toml
  src/tool/
    __init__.py
    core.py
    cli.py
  tests/test_core.py
~~~

~~~python
# src/tool/core.py
def normalise(text: str) -> str:
    return " ".join(text.split()).lower()

# src/tool/__init__.py
from tool.core import normalise

__all__ = ["normalise"]

# src/tool/cli.py
import argparse

from tool.core import normalise

def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="tool")
    parser.add_argument("text")
    args = parser.parse_args(argv)
    print(normalise(args.text))
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
~~~

~~~toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "tool"
version = "0.1.0"
requires-python = ">=3.11"

[project.scripts]
tool = "tool.cli:main"
~~~

Run \`pip install -e .\`, then \`tool " Hello  World "\` and \`python -m tool.cli " Hello  World "\`. Tests import \`tool\` by name, which proves the installed package is what they exercise.`,
  },
  "python-intermediate/http-and-apis": {
    hint: "Retry only URLError and 5xx, sleep with a growing delay, and validate the payload shape before returning it.",
    solution: `~~~python
import json
import time
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

class ApiError(RuntimeError):
    def __init__(self, message: str, status: int | None = None) -> None:
        super().__init__(message)
        self.status = status

def get_json(url, *, timeout=3.0, attempts=3):
    for attempt in range(1, attempts + 1):
        try:
            with urlopen(url, timeout=timeout) as response:
                payload = json.load(response)
            break
        except HTTPError as err:
            if err.code < 500 or attempt == attempts:
                raise ApiError(f"request failed with {err.code}", err.code) from err
            time.sleep(0.2 * attempt)
        except URLError as err:
            if attempt == attempts:
                raise ApiError(f"transport failed: {err.reason}") from err
            time.sleep(0.2 * attempt)

    if not isinstance(payload, dict) or not isinstance(payload.get("items"), list):
        raise ApiError("unexpected payload shape")
    return payload

print(get_json.__name__, get_json.__defaults__)
~~~

A 4xx raises immediately because it will fail identically on every attempt, while a 5xx is retried with backoff. The shape check keeps malformed data out of the rest of the program.`,
  },
  "python-intermediate/threads-and-processes": {
    hint: "Use ThreadPoolExecutor for the fetch map and compare it with ProcessPoolExecutor on a hashing loop; expect threads to lose on CPU work.",
    solution: `~~~python
import hashlib
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from urllib.request import urlopen

def status(url):
    try:
        with urlopen(url, timeout=3) as response:
            return url, response.status
    except Exception as err:
        return url, str(err)

def download_all(urls, workers=8):
    with ThreadPoolExecutor(max_workers=workers) as pool:
        return dict(pool.map(status, urls))

def sha256_many(blobs):
    return [hashlib.sha256(blob).hexdigest() for blob in blobs]

blobs = [bytes([n]) * 200_000 for n in range(8)]

start = time.perf_counter()
sha256_many(blobs)
serial = time.perf_counter() - start

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(hashlib.sha256, blobs))
threaded = time.perf_counter() - start

if __name__ == "__main__":
    start = time.perf_counter()
    with ProcessPoolExecutor(max_workers=4) as pool:
        list(pool.map(hashlib.sha256, blobs))
    print(round(serial, 2), round(threaded, 2), round(time.perf_counter() - start, 2))
~~~

Threads barely improve the hashing loop because the GIL serialises bytecode. Processes do scale, but each worker re-imports the module, which is why the pool is under the main guard.`,
  },
  "python-intermediate/asyncio": {
    hint: "A semaphore caps concurrency; \`asyncio.gather\` with a list of tasks plus \`wait_for\` bounds the batch. Cancel the rest when a status is 500.",
    solution: `~~~python
import asyncio
import time

async def fetch(url, delay=0.05, status=200):
    await asyncio.sleep(delay)
    return url, status

async def crawl(urls, limit=5, timeout=1.0):
    semaphore = asyncio.Semaphore(limit)

    async def guarded(url):
        async with semaphore:
            return await fetch(url)

    tasks = [asyncio.create_task(guarded(url)) for url in urls]
    try:
        results = await asyncio.wait_for(asyncio.gather(*tasks), timeout=timeout)
    except BaseException:
        for task in tasks:
            task.cancel()
        raise

    for url, status in results:
        if status >= 500:
            for task in tasks:
                task.cancel()
            raise RuntimeError(f"{url} returned {status}")
    return results

async def main():
    urls = [f"/page/{n}" for n in range(12)]
    start = time.perf_counter()
    results = await crawl(urls)
    print(len(results), round(time.perf_counter() - start, 2))
    print(results[0])

asyncio.run(main())
~~~

The semaphore keeps at most five requests in flight, and wait_for bounds the whole batch rather than each request. Tasks are cancelled on timeout or on the first server error, so no work continues after the decision to stop.`,
  },
  "python-intermediate/testing-with-pytest": {
    hint: "Use a tmp_path fixture, parametrise the invalid titles, and patch the clock to a fixed timestamp.",
    solution: `~~~text
import json
from datetime import datetime, timezone

import pytest

class TaskStore:
    def __init__(self, path):
        self.path = path

    def _load(self):
        return json.loads(self.path.read_text(encoding="utf-8"))

    def _save(self, rows):
        self.path.write_text(json.dumps(rows), encoding="utf-8")

    def add(self, title):
        cleaned = title.strip()
        if not cleaned or len(cleaned) > 80:
            raise ValueError("title must be 1-80 characters")
        rows = self._load()
        rows.append({"title": cleaned, "at": datetime.now(timezone.utc).isoformat()})
        self._save(rows)

    def all(self):
        return self._load()

    def complete(self, index):
        rows = self._load()
        if index < 0 or index >= len(rows):
            raise IndexError(index)
        rows[index]["done"] = True
        self._save(rows)

@pytest.fixture
def store(tmp_path):
    path = tmp_path / "tasks.json"
    path.write_text("[]", encoding="utf-8")
    return TaskStore(path)

@pytest.mark.parametrize("title", ["", "   ", "x" * 81])
def test_rejects_invalid_titles(store, title):
    with pytest.raises(ValueError):
        store.add(title)

def test_complete_out_of_range(store):
    with pytest.raises(IndexError):
        store.complete(3)

def test_uses_injected_clock(store, monkeypatch):
    monkeypatch.setattr(
        "datetime.datetime",
        type("Fixed", (datetime,), {"now": classmethod(lambda cls, tz=None: datetime(2026, 1, 1, tzinfo=tz))}),
    )
    store.add("ship")
    assert store.all()[0]["at"].startswith("2026-01-01")
~~~

The fixture gives each test a fresh file, and parametrisation reports the failing title by value. The clock test is deliberately awkward: injecting a \`now\` callable into \`TaskStore\` is cleaner than monkeypatching the module.`,
  },
  "python-intermediate/sqlite3": {
    hint: "Keep every statement parameterised, wrap delete plus audit in one \`with connection\`, and add an index on the search column.",
    solution: `~~~python
import sqlite3
from datetime import datetime, timezone

def connect(path="notes.db"):
    connection = sqlite3.connect(path)
    connection.row_factory = sqlite3.Row
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            body TEXT NOT NULL,
            created_at TEXT NOT NULL,
            pinned INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS audit (note_id INTEGER, action TEXT, at TEXT);
        CREATE INDEX IF NOT EXISTS idx_notes_title ON notes (title);
        """
    )
    return connection

def add(connection, title, body):
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with connection:
        cursor = connection.execute(
            "INSERT INTO notes (title, body, created_at) VALUES (?, ?, ?)",
            (title, body, now),
        )
    return cursor.lastrowid

def search(connection, term):
    pattern = f"%{term}%"
    return connection.execute(
        "SELECT id, title FROM notes WHERE title LIKE ? OR body LIKE ?", (pattern, pattern)
    ).fetchall()

def pin(connection, note_id):
    with connection:
        connection.execute("UPDATE notes SET pinned = 1 WHERE id = ?", (note_id,))

def delete(connection, note_id):
    with connection:
        connection.execute("INSERT INTO audit VALUES (?, 'delete', ?)",
                           (note_id, datetime.now(timezone.utc).isoformat()))
        cursor = connection.execute("DELETE FROM notes WHERE id = ?", (note_id,))
    if cursor.rowcount == 0:
        raise LookupError(note_id)

connection = connect(":memory:")
note_id = add(connection, "Groceries", "milk and bread")
print(search(connection, "milk"))
pin(connection, note_id)
delete(connection, note_id)
print(connection.execute("SELECT COUNT(*) FROM audit").fetchone()[0])
~~~

Delete and audit share one transaction, so a failure in either rolls both back. The LIKE pattern is bound as a value, and the index on title is what the query planner can use for prefix searches.`,
  },
  "python-intermediate/project-task-manager": {
    hint: "Add parameterised statements to the store, pass the database path from an option with an environment default, and test search with a quote in the term.",
    solution: `~~~python
import sqlite3

def update_title(connection, task_id, title):
    with connection:
        cursor = connection.execute(
            "UPDATE tasks SET title = ? WHERE id = ?", (title.strip(), task_id)
        )
    if cursor.rowcount == 0:
        raise LookupError(task_id)

def delete_task(connection, task_id):
    with connection:
        cursor = connection.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    if cursor.rowcount == 0:
        raise LookupError(task_id)

def search(connection, term):
    pattern = f"%{term}%"
    return connection.execute(
        "SELECT id, title FROM tasks WHERE title LIKE ? ORDER BY id", (pattern,)
    ).fetchall()

def stats(connection):
    row = connection.execute(
        "SELECT SUM(done = 0) AS open, SUM(done = 1) AS done FROM tasks"
    ).fetchone()
    return {"open": row[0] or 0, "done": row[1] or 0}

connection = sqlite3.connect(":memory:")
connection.execute(
    "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)"
)
with connection:
    connection.executemany(
        "INSERT INTO tasks (title) VALUES (?)",
        [("write report",), ("it's a quote",), ("book room",)],
    )
print(search(connection, "it's"))
update_title(connection, 1, "write the report")
delete_task(connection, 3)
print(stats(connection))

try:
    delete_task(connection, 99)
except LookupError as err:
    print("missing:", err)
~~~

The quote in the search term is data, so binding finds it without breaking the statement. The CLI reads the database path from \`--db\`, then \`TASKS_DB\`, then \`tasks.db\`, which is what lets a test point at a temporary file.`,
  },
};
