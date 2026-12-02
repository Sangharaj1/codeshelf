export type ExerciseHelpEntry = { hint: string; solution: string };

/** Keyed by `python/<lessonSlug>`. */
export const pythonHelp: Record<string, ExerciseHelpEntry> = {
  "python/getting-started": {
    hint: "Keep `greet(name)` pure and put `input()` inside `main()`. The guard then decides whether `main` runs at all.",
    solution: `~~~python
def greet(name):
    return f"Hello, {name}!"

def main():
    name = input("Your name: ").strip() or "friend"
    print(greet(name))

if __name__ == "__main__":
    main()
~~~

Importing this file defines both functions and prints nothing, because __name__ is the module name rather than "__main__". A second script can then call greet("Ada") directly. Check the interpreter with \`which python\` (or \`where python\`) after activation: it must resolve inside .venv, and \`pip freeze\` should list only what you installed in that environment.`,
  },
  "python/values-and-types": {
    hint: "Strip whitespace, remove the currency symbol and thousands separators, then build a `Decimal` from the remaining text and catch `InvalidOperation`.",
    solution: `~~~python
from decimal import Decimal, InvalidOperation

def parse_amount(text):
    cleaned = text.strip().replace("$", "").replace(",", "")
    if not cleaned:
        raise ValueError("amount is empty")
    try:
        amount = Decimal(cleaned)
    except InvalidOperation as err:
        raise ValueError(f"not an amount: {text!r}") from err
    if amount <= 0:
        raise ValueError("amount must be positive")
    return amount.quantize(Decimal("0.01"))

print(parse_amount("1,299.50"))
print(parse_amount("$7.25"))

for bad in ["abc", ""]:
    try:
        parse_amount(bad)
    except ValueError as err:
        print("rejected:", err)
~~~

Building the Decimal from a string avoids the float step entirely, so 0.10 is exactly one tenth. quantize fixes the scale to two decimal places for display and storage, and the chained ValueError keeps the original parse error inspectable.`,
  },
  "python/control-flow-and-functions": {
    hint: "Split on whitespace, strip punctuation from each token, use `max(..., key=len, default='')` and a set for the unique count.",
    solution: `~~~python
def summarise(text, *, ignore_case=True):
    words = [word.strip(".,!?;:") for word in text.split()]
    words = [word for word in words if word]
    keyed = [word.lower() for word in words] if ignore_case else words
    return {
        "words": len(words),
        "characters": len(text),
        "longest": max(words, key=len, default=""),
        "unique": len(set(keyed)),
    }

print(summarise(""))
print(summarise("The cat and the hat."))
print(summarise("The cat and the hat.", ignore_case=False))
~~~

The default in max handles empty input without a separate branch, and the comprehension drops the empty tokens that stripping punctuation can leave behind. The keyword-only flag is enforced by the asterisk, so a positional True at the call site is a TypeError rather than a silent behaviour change.`,
  },
  "python/collections-and-comprehensions": {
    hint: "Accumulate with `dict.get(name, 0) + total`, then use `max(spend, key=spend.get)` and a sorted comprehension for the filtered list.",
    solution: `~~~python
from collections import Counter

orders = [
    {"customer": "ada", "total": 42},
    {"customer": "grace", "total": 120},
    {"customer": "ada", "total": 80},
]

spend = {}
for order in orders:
    spend[order["customer"]] = spend.get(order["customer"], 0) + order["total"]

print(spend)
print(max(spend, key=spend.get))

big = sorted(
    ((name, total) for name, total in spend.items() if total > 100),
    key=lambda pair: pair[1],
    reverse=True,
)
print(big)
print(Counter(order["customer"] for order in orders))
~~~

One pass builds the totals, so the cost is O(n) rather than scanning the list once per customer. The generator inside sorted avoids building an intermediate list, and Counter answers the order-count question in the same style.`,
  },
  "python/strings-and-text": {
    hint: "Collapse runs of non-alphanumerics with `re.sub`, trim hyphens, then cut to the limit and trim again. For counts, `re.findall` and `Counter`.",
    solution: `~~~python
import re
from collections import Counter

def slugify(title, limit=60):
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return slug[:limit].rstrip("-")

def word_counts(text, top=5):
    words = re.findall(r"[a-z']+", text.lower())
    return Counter(words).most_common(top)

print(slugify("  Python: Strings & Text!  "))
print(slugify("x" * 100))

counts = word_counts("The cat and the hat. The end.")
print(counts)
for word, count in counts:
    print(f"{word:<6}{count:>3}")
~~~

The second strip after slicing matters: cutting at 60 characters can leave a hyphen at the end, which produces a double hyphen when the slug is joined to a URL. The regex character class decides what counts as a word, so punctuation never reaches the counter.`,
  },
  "python/classes-and-objects": {
    hint: "Keep `_balance` private, expose it through a property, validate in both operations, and record `(kind, amount)` tuples for the statement.",
    solution: `~~~python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance
        self._history = []

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amount
        self._history.append(("deposit", amount))
        return self._balance

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("withdrawal must be positive")
        if amount > self._balance:
            raise ValueError("insufficient funds")
        self._balance -= amount
        self._history.append(("withdraw", amount))
        return self._balance

    def statement(self):
        return ", ".join(f"{kind} {amount}" for kind, amount in self._history)

account = BankAccount("Ada", 100)
account.deposit(50)
account.withdraw(30)
print(account.balance)
print(account.statement())

try:
    account.withdraw(1000)
except ValueError as err:
    print("rejected:", err)
~~~

The balance can only change through the two checked methods, because the property has no setter. Failed operations raise before appending, so the history never records a transaction that did not happen.`,
  },
  "python/files-errors-and-modules": {
    hint: "Use `csv.reader` with `enumerate(..., start=2)` so the line number matches the file, and open both files with `newline=''`.",
    solution: `~~~python
import csv
import tempfile
from pathlib import Path

class InvalidRow(ValueError):
    pass

def clean_csv(source, destination):
    kept, skipped = [], []
    with source.open(encoding="utf-8", newline="") as fh:
        reader = csv.reader(fh)
        header = next(reader, None)
        if header != ["name", "email"]:
            raise InvalidRow(f"unexpected header: {header}")
        for number, row in enumerate(reader, start=2):
            if len(row) != 2:
                skipped.append(number)
                continue
            name, email = (field.strip() for field in row)
            if not name or "@" not in email:
                skipped.append(number)
                continue
            kept.append({"name": name, "email": email})
    with destination.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=["name", "email"])
        writer.writeheader()
        writer.writerows(kept)
    return kept, skipped

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    source = root / "people.csv"
    source.write_text(
        "name,email\\nada,ada@example.com\\nbroken\\ngrace,grace@example.com\\n",
        encoding="utf-8",
    )
    kept, skipped = clean_csv(source, root / "clean.csv")
    print(len(kept), skipped)
    print((root / "clean.csv").read_text(encoding="utf-8"))
~~~

enumerate starts at 2 because line 1 is the header, so the reported number is the line a person would see in an editor. Bad rows are collected rather than raised one at a time, which lets the run finish and report everything. A missing source file raises FileNotFoundError before any output is written, which is the correct loud failure.`,
  },
  "python/testing-and-debugging": {
    hint: "Parse unit suffixes in one pass, reject a trailing number with no unit, then test each unit, a combination and every rejected form.",
    solution: `~~~python
import unittest

def parse_duration(text):
    text = text.strip()
    if not text:
        raise ValueError("empty duration")
    units = {"h": 3600, "m": 60, "s": 1}
    total = 0
    number = ""
    for char in text:
        if char.isdigit():
            number += char
        elif char in units and number:
            total += int(number) * units[char]
            number = ""
        else:
            raise ValueError(f"invalid duration: {text!r}")
    if number:
        raise ValueError(f"missing unit: {text!r}")
    return total

class TestParseDuration(unittest.TestCase):
    def test_single_units(self):
        for text, expected in [("45s", 45), ("2m", 120), ("1h", 3600)]:
            with self.subTest(text=text):
                self.assertEqual(parse_duration(text), expected)

    def test_combination(self):
        self.assertEqual(parse_duration("1h30m"), 5400)

    def test_rejects(self):
        for text in ["", "soon", "1h30", "h"]:
            with self.subTest(text=text):
                with self.assertRaises(ValueError):
                    parse_duration(text)

if __name__ == "__main__":
    unittest.main(argv=["test"], exit=False)
~~~

The trailing-number check is the case most implementations miss: "1h30" looks parsed until you notice the 30 was never assigned a unit. subTest keeps each input isolated, so a failure names the exact string instead of stopping the loop.`,
  },
  "python/standard-library-tour": {
    hint: "Split each line into timestamp, level and message with `split(maxsplit=2)`, count with `Counter`, and slice the timestamp to the hour.",
    solution: `~~~python
import argparse
from collections import Counter
from datetime import datetime

def summarise(lines):
    levels = Counter()
    hours = Counter()
    for line in lines:
        parts = line.strip().split(maxsplit=2)
        if len(parts) < 3:
            continue
        when, level, _message = parts
        levels[level] += 1
        hours[datetime.fromisoformat(when).strftime("%H:00")] += 1
    busiest = hours.most_common(1)
    return levels, busiest[0] if busiest else ("none", 0)

def build_parser():
    parser = argparse.ArgumentParser(description="Summarise a log file")
    parser.add_argument("path")
    parser.add_argument("--level", help="only count this level")
    return parser

sample = [
    "2026-01-02T09:15:00 INFO started",
    "2026-01-02T09:45:00 ERROR bad row",
    "2026-01-02T10:05:00 INFO finished",
]
print(summarise(sample))
print(build_parser().parse_args(["app.log", "--level", "ERROR"]))
~~~

fromisoformat handles the offset-free timestamp and strftime reduces it to the hour, so the counter groups by clock hour without string slicing. The parser is built separately from the file reading, which is what lets a test call summarise with a list of lines.`,
  },
  "python/project-expense-tracker": {
    hint: "Filter with `item.day.startswith(month)`, and check the index against the list length before popping.",
    solution: `~~~python
from dataclasses import dataclass

@dataclass
class Expense:
    day: str
    category: str
    cents: int
    note: str = ""

def filter_month(expenses, month):
    return [item for item in expenses if item.day.startswith(month)]

def delete_at(expenses, index):
    if index < 0 or index >= len(expenses):
        raise IndexError(f"no expense at index {index}")
    return expenses.pop(index)

expenses = [
    Expense("2026-01-04", "food", 1250, "lunch"),
    Expense("2026-01-19", "travel", 320),
    Expense("2026-02-02", "food", 400, "coffee"),
]

print([item.category for item in filter_month(expenses, "2026-01")])
print(delete_at(expenses, 0))
print(len(expenses))

for index in [5, -1]:
    try:
        delete_at(expenses, index)
    except IndexError as err:
        print("rejected:", err)
~~~

startswith is enough for a YYYY-MM prefix because the stored day is ISO formatted, so no date parsing is needed for the filter. The explicit bounds check turns Python's negative-index behaviour into a clear error instead of silently deleting the last expense.`,
  },
};
