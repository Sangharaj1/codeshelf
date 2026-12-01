import type { Course } from "@/lib/types";

export const numpyPandas: Course = {
  slug: "numpy-pandas",
  title: "NumPy & Pandas",
  glyph: "np",
  category: "Data & Databases",
  level: "Beginner",
  blurb:
    "Move from loops to vectorised arrays and dataframes — the daily tools of data work.",
  description:
    "NumPy arrays and broadcasting, then pandas Series and DataFrames: loading, filtering, grouping, merging and cleaning real tables. Every example runs, so you can experiment as you read.",
  tags: ["python", "numpy", "pandas", "data"],
  outcomes: [
    "Use NumPy arrays, slicing and boolean masks instead of Python loops",
    "Load and filter a DataFrame, and understand dtypes and missing values",
    "Aggregate with groupby and combine tables with merge",
    "Clean a messy dataset and produce a trustworthy summary",
  ],
  lessons: [
    {
      slug: "numpy-arrays",
      title: "Arrays and vectorised thinking",
      minutes: 18,
      summary: "ndarray, shape, dtype, broadcasting and masks.",
      content: `A NumPy array is a fixed-type block of memory plus shape metadata. Operations run in compiled loops over that block, which is why they are tens of times faster than a Python loop.

~~~python
import numpy as np

scores = np.array([72, 88, 91, 65, 79])
print(scores.shape, scores.dtype)      # (5,) int64 — int32 in the browser build
print(scores.mean())                   # 79.0
print(scores + 5)                      # [77 93 96 70 84]
print(scores[scores >= 80])            # [88 91]
~~~

## Creating arrays

~~~python
np.zeros((2, 3))            # 2x3 of 0.0
np.ones(4)                  # [1. 1. 1. 1.]
np.arange(0, 10, 2)         # [0 2 4 6 8]
np.linspace(0, 1, 5)        # [0. 0.25 0.5 0.75 1.]
np.full(3, 7)               # [7 7 7]
~~~

Every array has a **shape** and a **dtype**. Mixing ints and floats promotes to float; \`astype(np.int64)\` converts deliberately. A wrong dtype is the most common source of silent nonsense — a numeric column stored as text sorts alphabetically.

## Indexing

~~~python
grid = np.array([[1, 2, 3], [4, 5, 6]])
print(grid[0, 1])        # 2
print(grid[:, 1])        # [2 5]  — column
print(grid[1, :2])       # [4 5]  — row slice
~~~

Slicing returns a **view**, not a copy. Mutating the slice mutates the original — that is a feature (no hidden copies) and a trap. Use \`.copy()\` when you want independence.

## Boolean masks

~~~python
scores = np.array([72, 88, 91, 65, 79])
passed = scores >= 80
print(passed)                  # [False  True  True False False]
print(scores[passed])          # [88 91]
print(scores[passed].mean())   # 89.5
print((scores > 70) & (scores < 90))   # use & | ~, not and/or/not
~~~

## Broadcasting

Operations align shapes from the right, stretching dimensions of size 1:

~~~python
matrix = np.array([[1, 2, 3], [4, 5, 6]])   # shape (2, 3)
weights = np.array([1, 10, 100])            # shape    (3,)
print(matrix * weights)
# [[  1  20 300]
#  [  4  50 600]]
~~~

A column vector (shape \`(2, 1)\`) broadcasts down instead. Broadcasting avoids building repeated data by hand; when shapes do not align, NumPy raises instead of guessing.

## Aggregations and axes

~~~python
print(matrix.sum())          # 21
print(matrix.sum(axis=0))    # [5 7 9]   — down the columns
print(matrix.sum(axis=1))    # [6 15]    — across the rows
print(matrix.argmax())       # flat index of the largest value
~~~

The axis is the one being collapsed, which is the opposite of how most people read a table.

> If you are writing \`for i in range(len(a))\` to add two arrays, you are paying Python prices for C work.

## What to notice

- Every array carries a shape and a dtype, and a numeric column stored as text sorts alphabetically instead of numerically.
- Slicing returns a view, so mutating the slice mutates the original — call \`.copy()\` when you want independence.
- Boolean masks combine with \`&\`, \`|\` and \`~\`, because \`and\` and \`or\` cannot reduce an array to one truth value.
- The axis you pass to \`sum\` is the one being collapsed, which is the opposite of how most people read a table.

## Exercise

Given a NumPy array of daily temperatures for 14 days, compute the mean, the three hottest days, the number of days above the mean, and a normalised copy scaled to 0–1. Use masks and broadcasting, no loops, and print the result with one decimal place.`,
    },
    {
      slug: "pandas-basics",
      title: "Series, DataFrames and filtering",
      minutes: 18,
      summary: "The table type everything else is built on.",
      content: `A pandas **Series** is a labelled array. A **DataFrame** is a dict of Series sharing one index — a table with column names.

~~~python
import pandas as pd
from io import StringIO

csv = StringIO("""title,level,minutes,students
Python,beginner,85,1200
SQL,beginner,70,980
React,intermediate,95,760
Rust,advanced,90,310
""")

df = pd.read_csv(csv)
print(df.shape)          # (4, 4)
print(df.dtypes)
print(df.head(2))
print(df["title"].tolist())
~~~

## Selecting

~~~python
df["title"]                    # Series
df[["title", "minutes"]]       # DataFrame
df.loc[1, "title"]             # row 1, column title
df.iloc[0]                     # first row by position
~~~

Use \`loc\` for labels and \`iloc\` for positions. Chained assignment like \`df[df.minutes > 80]["level"] = "x"\` silently edits a copy; assign in one step with \`.loc[mask, "column"] =\`.

## Filtering

~~~python
beginner = df[df["level"] == "beginner"]
long_courses = df[df["minutes"] > 80]
both = df[(df["level"] == "beginner") & (df["students"] > 900)]
multi = df[df["level"].isin(["beginner", "advanced"])]
~~~

Parenthesise each condition and use \`&\`, \`|\`, \`~\`. \`and\`/\`or\` raise here because a column is not a single truth value.

## Sorting and deriving columns

~~~python
df = df.sort_values("students", ascending=False)
df["hours"] = df["minutes"] / 60
df["popular"] = df["students"] > 800
print(df[["title", "hours", "popular"]])
~~~

Assignments are vectorised: no loop, no \`apply\`.

## Missing values

~~~python
df.loc[2, "students"] = None
print(df["students"].isna().sum())        # 1
print(df["students"].fillna(0).sum())     # 3250.0
print(df.dropna(subset=["students"]).shape)
~~~

\`NaN\` propagates through arithmetic. Decide explicitly: fill, drop, or treat it as meaningful. \`astype(int)\` on a column with NaN fails — fill or convert to a nullable dtype first.

## Reading real files

\`pd.read_csv(path)\` handles headers, delimiters and dtypes (\`dtype={"zip": str}\` prevents leading zeros being eaten), \`pd.read_json\`, \`pd.read_parquet\` for columnar data, and \`pd.read_sql(query, connection)\` straight from a database.

> Check \`shape\`, \`dtypes\` and \`isna().sum()\` on every dataset before analysing it. Most wrong answers were wrong at load time.

## What to notice

- \`loc\` selects by label and \`iloc\` by position, and mixing them is how off-by-one bugs enter analysis code.
- Chained assignment edits a temporary copy, so write \`.loc[mask, "column"] = value\` in one step.
- \`NaN\` propagates through arithmetic, and \`astype(int)\` fails on it — fill or use a nullable dtype first.
- Check shape, dtypes and \`isna().sum()\` before analysing, because most wrong answers were wrong at load time.

## Exercise

Load a CSV of courses with title, level, minutes and students. Print the shape and dtypes, filter to beginner courses with more than 800 students, add a \`hours\` column rounded to one decimal, sort by hours descending, and report how many rows have a missing student count.`,
    },
    {
      slug: "grouping-and-joins",
      title: "Group by, aggregate and merge",
      minutes: 18,
      summary: "Splitting, summarising and combining tables.",
      content: `## groupby

\`groupby\` splits rows by key, applies an aggregation, and combines the results.

~~~python
import pandas as pd
from io import StringIO

df = pd.read_csv(StringIO("""title,level,minutes,students
Python,beginner,85,1200
SQL,beginner,70,980
React,intermediate,95,760
Rust,advanced,90,310
Go,intermediate,60,540
"""))

print(df.groupby("level")["students"].sum())
print(df.groupby("level").agg(
    courses=("title", "count"),
    avg_minutes=("minutes", "mean"),
    total_students=("students", "sum"),
).round(1))
~~~

Named aggregation gives you the output column names, which beats renaming afterwards.

## Multiple keys and resets

~~~python
summary = (
    df.groupby(["level", "title"])["minutes"]
      .max()
      .reset_index()
      .sort_values("minutes", ascending=False)
)
~~~

The result of a groupby has the grouping columns as index. \`reset_index()\` turns them back into columns, \`as_index=False\` does it in one step.

## Pivot

~~~python
print(df.pivot_table(index="level", values="students", aggfunc="sum"))
~~~

\`pivot_table\` is \`groupby\` with the result reshaped into a grid — the right tool for a cross-tab.

## merge

\`merge\` is a SQL join:

~~~python
courses = df[["title", "level"]]
ratings = pd.DataFrame({
    "title": ["Python", "SQL", "Haskell"],
    "rating": [4.8, 4.5, 4.2],
})

inner = courses.merge(ratings, on="title", how="inner")   # only matches
left = courses.merge(ratings, on="title", how="left")     # keep all courses
print(left["rating"].isna().sum())                        # 3 unmatched
~~~

- \`how="inner"\` — matches only
- \`how="left"\` — keep everything from the left table
- \`how="outer"\` — everything from both
- \`validate="one_to_one"\` (or \`many_to_one\`) — raises if the keys are not unique

That \`validate\` argument is the single best defence against duplicated rows: a merge on a non-unique key silently multiplies your data.

## Duplicates

~~~python
dup = pd.DataFrame({"title": ["SQL", "SQL"], "rating": [4.5, 3.9]})
print(dup.merge(dup, on="title").shape)   # (4, 3) — two rows became four
~~~

Check \`df.duplicated(subset=["title"]).sum()\` before joining.

> A merge that produces more rows than the left table has is almost always a data problem, not a pandas problem.

## What to notice

- Named aggregation inside \`.agg\` produces the output column names directly, which removes the rename step.
- A groupby keeps the keys in the index until \`reset_index()\` (or \`as_index=False\`) turns them back into columns.
- \`validate="one_to_one"\` converts a duplicated join key into an error instead of silently multiplied rows.
- A merge that returns more rows than the left table has is a data problem, not a pandas problem.

## Exercise

From an orders table (order_id, customer_id, amount, created_at) and a customers table (customer_id, country), compute revenue per country, the number of orders per customer, and the average order value per country sorted descending. Use \`merge\` with \`validate\` and explain what would change if a customer_id appeared twice in the customers table.`,
    },
    {
      slug: "cleaning-and-analysis",
      title: "Cleaning a real dataset",
      minutes: 19,
      summary: "Types, dates, duplicates and the checks that catch wrong answers.",
      content: `Real exports are messy. Cleaning is a repeatable pipeline, not a one-off burst of edits.

## 1. Inspect

~~~python
import pandas as pd
from io import StringIO

raw = pd.read_csv(StringIO("""id,name,signup,spend,plan
1,Ada,2024-01-15,49.99,pro
2,grace,2024-02-01,0,basic
3,Ada,2024-03-10,n/a,pro
4,linus,2024-03-11,120.50,pro
5,linus,2024-03-11,120.50,pro
"""))

print(raw.shape)                 # (5, 5)
print(raw.isna().sum())
print(raw["spend"].dtype)        # object — it contains "n/a"
print(raw.duplicated().sum())    # 1
~~~

## 2. Fix types

~~~python
raw["spend"] = pd.to_numeric(raw["spend"], errors="coerce")
raw["signup"] = pd.to_datetime(raw["signup"])
raw["name"] = raw["name"].str.strip().str.title()
raw["plan"] = raw["plan"].str.lower().astype("category")
~~~

\`errors="coerce"\` turns unparseable values into \`NaN\` instead of raising, which is what you want for an import — but log how many were coerced. \`.str\` accessors vectorise string cleaning; a Python loop here is a thousand times slower.

## 3. Handle missing values deliberately

~~~python
print(raw["spend"].isna().mean())          # 0.2 — one of five rows
raw["spend"] = raw["spend"].fillna(0)
~~~

Filling with 0 is right for "no spend yet" and wrong for "unknown". The choice is a business decision, and it belongs in the code with a comment.

## 4. Remove duplicates

~~~python
raw = raw.drop_duplicates(subset=["name", "signup"], keep="first")
print(raw.shape)                            # (4, 5)
~~~

Define what "the same row" means; dropping on every column misses rows that differ in an id only.

## 5. Validate the result

~~~python
assert raw["id"].is_unique
assert raw["spend"].ge(0).all()
assert raw["signup"].notna().all()

print(raw.dtypes)
print(raw.describe(include="all").T)
~~~

Assertions turn a silent mistake into a crash at import time. Three lines here are worth an hour of debugging a chart later.

## 6. Summarise with dates

~~~python
monthly = (
    raw.set_index("signup")
       .resample("MS")["spend"]
       .sum()
)
print(monthly)
print(raw.groupby("plan", observed=True)["spend"].mean().round(2))
~~~

Set a datetime index, then \`resample("MS")\` (month start) or \`"W"\` (weekly) and aggregate. \`.dt.month\`, \`.dt.dayofweek\` and \`.dt.year\` give components without loops.

## 7. Export

~~~python
raw.to_csv("clean.csv", index=False)
raw.to_parquet("clean.parquet")
~~~

Parquet keeps dtypes and compresses well; CSV is universal and loses types. Choose per consumer.

> A cleaning pipeline is code you can re-run. If the cleaning happened in a notebook cell and was never saved, the numbers cannot be reproduced.

## What to notice

- \`errors="coerce"\` turns unparseable values into \`NaN\` rather than raising, so record how many were coerced.
- Filling missing spend with 0 is right for "nothing yet" and wrong for "unknown" — that choice is a business decision.
- \`drop_duplicates(subset=...)\` only works once you have defined what makes two rows the same.
- Assertions at import turn a silent mistake into a crash, and a datetime index with \`resample\` gives monthly totals without a loop.

## Exercise

Take a CSV where one column is numeric text with "n/a", one holds dates as strings, names differ in case and whitespace, and three rows are exact duplicates. Write the full cleaning pipeline with assertions, then produce revenue per month and average spend per plan, and explain which missing values you filled and why.`,
    },
  ],
};
