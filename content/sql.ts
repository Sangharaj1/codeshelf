import type { Course } from "@/lib/types";

export const sql: Course = {
  slug: "sql",
  title: "SQL & Databases",
  glyph: "sql",
  category: "Data & Databases",
  level: "Beginner",
  blurb:
    "Query, model and trust your data. The one skill every backend developer needs.",
  description:
    "SQL is declarative: you describe the result you want, and the database decides how to compute it. This course covers querying, joins, aggregation, schema design and the indexing that keeps queries fast as data grows.",
  tags: ["databases", "postgres", "backend", "data"],
  outcomes: [
    "Write SELECT queries with filtering, sorting and joins",
    "Aggregate data with GROUP BY and conditional expressions",
    "Design normalised schemas with the right keys and constraints",
    "Read a query plan and add indexes that actually help",
  ],
  lessons: [
    {
      slug: "select-basics",
      title: "Tables, SELECT and filtering",
      minutes: 15,
      summary: "The relational model and the query you will write most.",
      content: `A relational database stores data in tables: named columns with types, and rows of values. Each table has a primary key that uniquely identifies a row.

~~~sql
CREATE TABLE courses (
  id          integer PRIMARY KEY,
  slug        text NOT NULL UNIQUE,
  title       text NOT NULL,
  level       text NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  minutes     integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);

INSERT INTO courses (id, slug, title, level, minutes)
VALUES
  (1, 'python', 'Python', 'beginner', 85),
  (2, 'rust', 'Rust', 'advanced', 90),
  (3, 'sql', 'SQL', 'beginner', 70);
~~~

## Reading data

~~~sql
SELECT title, level, minutes
FROM courses;

SELECT *
FROM courses
WHERE level = 'beginner'
ORDER BY minutes DESC
LIMIT 10;
~~~

Order of evaluation is not the order you write it: \`FROM\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`SELECT\` → \`ORDER BY\` → \`LIMIT\`.

## Operators

~~~sql
WHERE minutes >= 60
WHERE level IN ('beginner', 'advanced')
WHERE title ILIKE '%py%'          -- case-insensitive pattern
WHERE minutes BETWEEN 30 AND 90
WHERE slug IS NOT NULL
WHERE NOT (level = 'advanced')
~~~

Comparisons with \`NULL\` never return true — \`NULL = NULL\` is \`NULL\`. Use \`IS NULL\` and \`IS NOT NULL\`.

## Expressions and aliases

~~~sql
SELECT
  title,
  minutes / 60.0 AS hours,
  minutes >= 80 AS is_long,
  upper(level) AS level_label
FROM courses;
~~~

Integer division truncates; divide by \`60.0\` for a decimal. \`COALESCE(value, fallback)\` replaces nulls.

## Insert, update, delete

~~~sql
INSERT INTO courses (id, slug, title, level, minutes)
VALUES (4, 'go', 'Go', 'intermediate', 60)
RETURNING id;

UPDATE courses
SET minutes = minutes + 5
WHERE slug = 'go';

DELETE FROM courses WHERE id = 4;
~~~

Always write the \`WHERE\` clause first on UPDATE and DELETE, and run it as a SELECT to check which rows it matches before you execute.

> \`SELECT *\` is fine for exploring; list the columns you need in application code. Schemas change, and a wildcard turns a new column into a surprise.

## What to notice

- \`NULL = NULL\` evaluates to \`NULL\`, not true, so absence is tested with \`IS NULL\` and \`IS NOT NULL\`.
- Evaluation starts at \`FROM\` and ends at \`LIMIT\`, which is why a \`SELECT\` alias is not available inside \`WHERE\`.
- Integer division truncates, so \`minutes / 60\` loses the remainder and \`minutes / 60.0\` keeps it.
- Write the \`WHERE\` clause first on \`UPDATE\` and \`DELETE\`, run it as a \`SELECT\` to check the rows, then execute.

## Exercise

Create a \`books\` table with title, author, year and pages. Insert five rows, then write queries for books after 2015, books between 200 and 400 pages, and titles containing "guide".`,
    },
    {
      slug: "joins",
      title: "Joins and relationships",
      minutes: 18,
      summary: "Combining tables without duplicating or losing rows.",
      content: `Relationships are represented by foreign keys: a column in one table referencing the primary key of another.

~~~sql
CREATE TABLE authors (
  id    integer PRIMARY KEY,
  name  text NOT NULL
);

CREATE TABLE books (
  id        integer PRIMARY KEY,
  title     text NOT NULL,
  author_id integer NOT NULL REFERENCES authors(id)
);
~~~

## INNER JOIN

Returns only rows with a match on both sides.

~~~sql
SELECT b.title, a.name AS author
FROM books b
JOIN authors a ON a.id = b.author_id
ORDER BY a.name, b.title;
~~~

The aliases \`b\` and \`a\` keep the query readable as tables grow.

## LEFT JOIN

Keeps every row from the left table, filling the right side with nulls when there is no match. Use it to find missing relationships:

~~~sql
SELECT a.name, count(b.id) AS book_count
FROM authors a
LEFT JOIN books b ON b.author_id = a.id
GROUP BY a.name
ORDER BY book_count DESC;
~~~

Authors with zero books appear with \`0\`, not disappear.

## Many-to-many

A junction table holds the pairs:

~~~sql
CREATE TABLE book_tags (
  book_id integer NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  tag_id  integer NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (book_id, tag_id)
);

SELECT b.title, t.label
FROM books b
JOIN book_tags bt ON bt.book_id = b.id
JOIN tags t ON t.id = bt.tag_id
WHERE t.label = 'database';
~~~

The composite primary key prevents duplicate pairs.

## Self joins

An employee table with \`manager_id\` referencing itself:

~~~sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;
~~~

## The classic mistake

Joining without a condition produces a cartesian product: every row against every row. With 10,000 rows on each side that is 100 million results.

~~~sql
-- wrong: no join condition
SELECT * FROM books, authors;
~~~

Also check that you are not multiplying rows unintentionally — joining two one-to-many relations at once duplicates the parent row. Aggregate in a subquery first.

> When a result has more rows than expected, count the rows in each table separately. Duplication almost always comes from a join, not from the WHERE clause.

## What to notice

- \`JOIN\` keeps only matched rows; \`LEFT JOIN\` keeps every row from the left table and fills the right side with nulls.
- A join with no \`ON\` condition is a cartesian product — every row against every row.
- A composite primary key on the junction table makes duplicate pairs impossible.
- When a result has more rows than expected, look for a one-to-many join before blaming the filter.

## Exercise

Model students, courses and enrolments. Write a query listing each course with its student count, including courses with no students, and one listing students enrolled in more than two courses.`,
    },
    {
      slug: "aggregation",
      title: "Grouping and aggregation",
      minutes: 17,
      summary: "COUNT, SUM, GROUP BY, HAVING and conditional aggregates.",
      content: `## Aggregate functions

~~~sql
SELECT
  count(*)        AS total,
  count(level)    AS with_level,   -- ignores NULLs
  avg(minutes)    AS avg_minutes,
  min(minutes)    AS shortest,
  max(minutes)    AS longest,
  sum(minutes)    AS total_minutes
FROM courses;
~~~

\`count(*)\` counts rows; \`count(column)\` counts non-null values; \`count(DISTINCT column)\` counts unique non-null values.

## GROUP BY

~~~sql
SELECT level, count(*) AS courses, round(avg(minutes)) AS avg_minutes
FROM courses
GROUP BY level
ORDER BY courses DESC;
~~~

Every selected column must either be in \`GROUP BY\` or be wrapped in an aggregate. That rule is what makes the result unambiguous.

## HAVING filters groups

\`WHERE\` filters rows before grouping; \`HAVING\` filters groups after.

~~~sql
SELECT level, count(*) AS courses
FROM courses
WHERE minutes > 30
GROUP BY level
HAVING count(*) >= 2;
~~~

## Conditional aggregation

Count subsets in one pass with \`FILTER\` (Postgres) or a \`CASE\` expression (everywhere):

~~~sql
SELECT
  count(*) FILTER (WHERE level = 'beginner') AS beginners,
  count(*) FILTER (WHERE level = 'advanced') AS advanced,
  count(*) AS total
FROM courses;

SELECT
  sum(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS revenue,
  sum(CASE WHEN status = 'refunded' THEN amount ELSE 0 END) AS refunds
FROM orders;
~~~

This replaces five separate queries with one.

## Window functions

Window functions compute across rows without collapsing them — running totals, ranks, previous values.

~~~sql
SELECT
  title,
  minutes,
  rank() OVER (ORDER BY minutes DESC) AS size_rank,
  round(avg(minutes) OVER (PARTITION BY level)) AS level_avg
FROM courses;

SELECT
  customer_id,
  ordered_at,
  sum(amount) OVER (
    PARTITION BY customer_id
    ORDER BY ordered_at
  ) AS running_total
FROM orders;
~~~

\`row_number()\` is the standard way to pick "the latest row per group":

~~~sql
SELECT * FROM (
  SELECT o.*, row_number() OVER (PARTITION BY customer_id ORDER BY ordered_at DESC) AS rn
  FROM orders o
) ranked
WHERE rn = 1;
~~~

> Aggregation is the difference between a dashboard that loads in 40ms and one that pulls 50,000 rows into application code. Push the computation into the database.

## What to notice

- \`count(*)\` counts rows, \`count(column)\` skips nulls, and \`count(DISTINCT column)\` counts unique non-null values.
- Every selected column must appear in \`GROUP BY\` or inside an aggregate.
- \`WHERE\` filters rows before grouping while \`HAVING\` filters the groups afterwards.
- \`FILTER\` or a \`CASE\` aggregate computes several counts in one pass, and window functions aggregate without collapsing the rows.

## Exercise

From an orders table with customer_id, amount, status and created_at, produce monthly revenue, the number of paying customers per month, and each customer's largest single order.`,
    },
    {
      slug: "schema-and-indexes",
      title: "Schema design, indexes and transactions",
      minutes: 19,
      summary: "Constraints that protect your data and indexes that keep it fast.",
      content: `## Constraints are documentation that the database enforces

~~~sql
CREATE TABLE users (
  id          bigserial PRIMARY KEY,
  email       citext NOT NULL UNIQUE,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE orders (
  id          bigserial PRIMARY KEY,
  user_id     bigint NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  amount_cents integer NOT NULL CHECK (amount_cents > 0),
  status      text NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'paid', 'refunded')),
  created_at  timestamptz NOT NULL DEFAULT now()
);
~~~

- \`NOT NULL\` — absence must be explicit if allowed
- \`UNIQUE\` — no duplicate emails
- \`CHECK\` — status can never be a typo
- \`REFERENCES\` — no orphan orders
- \`ON DELETE RESTRICT\` — do not silently destroy history

## Normalisation, briefly

Store each fact once. If a customer's name lives in every order row, updating it means updating thousands of rows and one missed row means inconsistent data. Reference the customer by id instead.

Do not over-normalise either: a denormalised snapshot of the price at purchase time is correct, because the product price may change later.

## Indexes

An index is a sorted structure that turns a full table scan into a lookup.

~~~sql
CREATE INDEX idx_orders_user_created
  ON orders (user_id, created_at DESC);
~~~

Rules of thumb:

- Index foreign keys — joins and cascades use them.
- Index columns used in \`WHERE\`, \`JOIN\` and \`ORDER BY\`.
- Column order matters in composite indexes: the leftmost column must be usable first.
- Partial indexes are cheap and precise: \`CREATE INDEX ... WHERE status = 'pending'\`.
- Every index slows writes and uses disk. Index what you query, not everything.

## Reading a plan

~~~sql
EXPLAIN ANALYZE
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 10;
~~~

Look for \`Seq Scan\` on a large table (missing index), and compare estimated with actual rows (stale statistics: run \`ANALYZE\`).

## Transactions

A transaction is all-or-nothing:

~~~sql
BEGIN;
UPDATE accounts SET balance_cents = balance_cents - 5000 WHERE id = 1;
UPDATE accounts SET balance_cents = balance_cents + 5000 WHERE id = 2;
COMMIT;
~~~

If anything fails, \`ROLLBACK\` leaves the data untouched. Use \`SELECT ... FOR UPDATE\` when reading a value you are about to change, to avoid two transactions racing.

## Migrations

Change schemas through versioned migration files, never by hand in production. Add columns as nullable or with defaults, backfill, then tighten constraints — and keep each step deployable on its own.

> A correct schema with a few good indexes beats a clever one. Constraints catch bugs that application code forgets, on every path, forever.

## What to notice

- \`CHECK\` and \`REFERENCES\` reject bad data on every write path, including the ones application code forgets.
- Column order in a composite index matters: the leftmost column is the one the planner can use first.
- Every index costs disk and slows writes, so index the columns you filter, join and sort on — not everything.
- \`SELECT ... FOR UPDATE\` stops two transactions reading the same value before both change it, and every schema change goes through a migration.

## Exercise

Design a schema for a course platform (users, courses, enrolments, progress) with keys and constraints. Write two queries, inspect their plans, add the index each needs, and confirm with \`EXPLAIN ANALYZE\` that the scan became an index scan.`,
    },
  ],
};
