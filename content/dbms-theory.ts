import type { Course } from "@/lib/types";

export const dbmsTheory: Course = {
  slug: "dbms-theory",
  title: "DBMS Theory",
  glyph: "db",
  category: "Data & Databases",
  level: "Intermediate",
  blurb:
    "Why databases behave the way they do: keys, normal forms, transactions and how rows are stored.",
  description:
    "The theory behind the SQL you write. This course covers the relational model and integrity, normalisation up to BCNF, ACID transactions and isolation levels, and the page and index structures that decide whether a query takes milliseconds or minutes.",
  tags: ["databases", "normalization", "transactions", "indexes"],
  outcomes: [
    "Model a schema with candidate keys, foreign keys and integrity constraints",
    "Normalise a messy table to third normal form and know when to stop",
    "Explain ACID, name the read anomalies each isolation level allows, and retry serialization failures",
    "Reason about pages, B+ trees and index selectivity when a query is slow",
  ],
  lessons: [
    {
      slug: "relational-model",
      title: "The relational model and keys",
      minutes: 16,
      summary: "Relations, tuples, candidate keys and what NULL really means.",
      content: `A relational database is a set of relations. A relation is a table with a fixed set of named, typed attributes (columns); its rows are tuples. The schema is the definition, the instance is the data currently stored.

That set-based origin explains two rules people trip over: row order is not guaranteed, and duplicate rows are not meaningful — which is why every table needs a key to tell rows apart.

## Keys

- **Candidate key** — a minimal set of columns that uniquely identifies a row. Email alone, or (tenant_id, username) together.
- **Primary key** — the candidate key the schema declares; it is unique, not null, and usually gets an index.
- **Composite key** — a key made of several columns, common in junction tables.
- **Foreign key** — a column referencing another table's candidate key. It is the only mechanism that keeps relationships honest.
- **Surrogate vs natural** — an auto-increment id is stable and small; a natural key such as an email changes when the user does. Most schemas use a surrogate primary key plus a unique constraint on the natural key.

~~~sql
CREATE TABLE members (
  id         bigserial PRIMARY KEY,
  email      text NOT NULL UNIQUE,
  joined_at  date NOT NULL DEFAULT current_date
);

CREATE TABLE loans (
  id         bigserial PRIMARY KEY,
  member_id  bigint NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  book_isbn  text NOT NULL,
  due_on     date NOT NULL,
  returned_at date
);
~~~

## Integrity rules

1. **Entity integrity** — primary keys are unique and never null.
2. **Referential integrity** — every foreign key value matches an existing parent row, or is null if the column allows it.
3. **Domain integrity** — values come from the declared type and satisfy CHECK constraints.
4. **User-defined rules** — anything else you can express, for example "due_on must be after the loan date".

~~~sql
ALTER TABLE loans
  ADD CONSTRAINT due_after_loan CHECK (due_on >= current_date);
~~~

## NULL is not a value

NULL means "unknown", so comparisons involving it produce UNKNOWN, not true or false. A WHERE clause keeps only rows where the condition is true.

~~~sql
SELECT * FROM loans WHERE returned_at = NULL;    -- never matches
SELECT * FROM loans WHERE returned_at IS NULL;   -- correct
~~~

\`count(*)\` counts rows, \`count(column)\` skips NULLs, and \`UNIQUE\` permits any number of NULLs because two unknowns are not known to be equal. Add \`NOT NULL\` unless the absence genuinely carries meaning.

## Relational algebra in SQL

Selection (σ) is WHERE, projection (π) is the column list, join (⋈) is JOIN, and union/intersection/difference map to UNION, INTERSECT and EXCEPT. A query is a composition of these operations, which is exactly why the optimiser can rewrite it: the same result can be computed many ways, and the plan chooses the cheapest.

> A table without a key is a spreadsheet. Declare the key, then let the database enforce it.

## What to notice

- A relation is a set, so row order and duplicate rows are meaningless — a key is how two rows are told apart.
- A candidate key must be minimal, which is why most schemas use a small surrogate id plus a \`UNIQUE\` constraint on the natural key.
- \`= NULL\` never matches, because NULL means unknown and the comparison returns unknown rather than true.
- \`UNIQUE\` permits several NULLs, since two unknowns are not known to be equal — add \`NOT NULL\` when absence is not meaningful.

## Exercise

Model a library: members, books (isbn, title, author), copies (each physical copy has a barcode) and loans. Give every table a primary key, add the foreign keys and constraints that stop a loan pointing at a missing copy, and write two queries: all overdue loans with the member's email, and every book that has never been borrowed.`,
    },
    {
      slug: "normalization",
      title: "Normalisation: 1NF to BCNF",
      minutes: 18,
      summary: "The update anomalies normal forms exist to prevent.",
      content: `Normalisation is the process of removing redundancy so that one fact lives in one place. Without it, the same fact appears in many rows and eventually disagrees with itself.

## The anomalies

Take one wide table:

~~~text
orders(order_id, customer_name, customer_address, product, price, quantity)
~~~

- **Insert anomaly** — you cannot record a customer until they order something.
- **Update anomaly** — a customer moves house and you must update every order row, or leave stale addresses behind.
- **Delete anomaly** — deleting the last order erases the only record of the customer.

## First normal form (1NF)

Every column holds a single atomic value: no lists, no repeating groups, no comma-separated tags.

~~~text
orders(order_id, customer_id, product_ids)   -- violates 1NF
orders(order_id, customer_id, product_id, quantity)
~~~

## Second normal form (2NF)

1NF plus no non-key column depends on only part of a composite key. In \`order_items(order_id, product_id, quantity, product_name)\`, \`product_name\` depends on \`product_id\` alone, so it belongs in \`products\`.

## Third normal form (3NF)

2NF plus no transitive dependencies: a non-key column must not depend on another non-key column. \`orders(order_id, customer_id, customer_name)\` has \`customer_name\` depending on \`customer_id\`, which depends on the key — move the name to \`customers\`.

The informal summary is right: **every non-key attribute depends on the key, the whole key, and nothing but the key.**

## BCNF

For every functional dependency X → Y, X must be a candidate key. 3NF allows an exception when Y is a key attribute; BCNF does not. A classic violation: \`enrolments(student, course, teacher)\` where each course is taught by one teacher, so \`course → teacher\`, but \`course\` is not a key. Split into \`course_teacher(course, teacher)\` and \`enrolments(student, course)\`.

## When to denormalise

Normalisation optimises for correct writes. Reads often want the opposite:

- **Reporting tables** — a nightly aggregate is cheaper than joining six tables per dashboard query.
- **Historical snapshots** — the price on an order line must stay the price at purchase time, even if the product price changes.
- **Hot read paths** — a denormalised counter column, maintained in the same transaction, avoids a count over millions of rows.

Denormalise deliberately, keep one source of truth, and write down how the copy is kept in sync.

## Practical checklist

1. List the attributes and the functional dependencies you can justify.
2. Split until every table has a key and no partial or transitive dependencies remain.
3. Add foreign keys for everything you split apart.
4. Only then consider a denormalised read model, as a separate, derived structure.

> Normal forms are not a score to maximise. They are a checklist for the question "can this fact ever be wrong in two places at once?"

## What to notice

- The insert, update and delete anomalies are the real argument for normalisation: one fact stored twice eventually disagrees with itself.
- 1NF means one atomic value per column, so a comma-separated list belongs in its own table.
- 3NF is the sentence worth memorising: every non-key attribute depends on the key, the whole key, and nothing but the key.
- BCNF tightens that to every determinant being a candidate key; 3NF tolerates an exception when the dependent column is itself part of a key.
- Denormalise on purpose, keep one source of truth, and document how the copy stays in sync.

## Exercise

Normalise this to 3NF and list the resulting tables with their keys:

~~~text
shipments(shipment_id, carrier_name, carrier_phone, warehouse_city,
          item_sku, item_name, item_price, quantity, shipped_at)
~~~

Then write the join that reports total value per carrier, and explain which table you would denormalise if the carrier phone number were needed on every label.`,
    },
    {
      slug: "transactions-acid",
      title: "Transactions, ACID and isolation",
      minutes: 20,
      summary: "What the database promises when two people write at once.",
      content: `A transaction groups statements into one unit: either all of them take effect, or none do.

~~~sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;
~~~

## ACID, precisely

- **Atomicity** — a crash between the two updates leaves the transfer invisible. Implemented with a write-ahead log and undo records.
- **Consistency** — constraints hold at commit time: no negative balances, no orphan rows.
- **Isolation** — concurrent transactions do not see each other's half-finished work.
- **Durability** — after COMMIT returns, the change survives a power cut. The log is flushed to disk before the acknowledgement.

## The read anomalies

| Anomaly | What happens |
| --- | --- |
| Dirty read | You read a value another transaction has written but not committed |
| Non-repeatable read | You read the same row twice and get different values |
| Phantom read | You run the same range query twice and new rows appear |

## Isolation levels

| Level | Dirty read | Non-repeatable | Phantom |
| --- | --- | --- | --- |
| Read uncommitted | possible | possible | possible |
| Read committed (Postgres default) | no | possible | possible |
| Repeatable read | no | no | possible by the standard |
| Serializable | no | no | no |

Real engines add detail worth knowing: PostgreSQL's repeatable read is snapshot isolation, so it also prevents phantoms for reads, but concurrent updates to the same row raise a serialization failure. MySQL InnoDB's repeatable read uses next-key locks and does allow some phantoms.

Under MVCC each transaction reads a consistent snapshot instead of blocking readers with locks. Writers still conflict, and the engine either blocks one or aborts it:

~~~text
ERROR: could not serialize access due to concurrent update
~~~

That is not a bug — it is the isolation guarantee working. Retry the whole transaction.

~~~python
for attempt in range(3):
    try:
        with conn.transaction():
            transfer(conn, 1, 2, 500)
        break
    except SerializationFailure:
        continue
~~~

## Deadlocks

Two transactions each hold a lock the other wants. The database detects the cycle and kills one. Reduce the chance by touching rows in a consistent order (order by id), keeping transactions short, and never waiting on user input inside one.

> Choose the weakest isolation level that prevents the anomalies your code cannot tolerate. Serializable everywhere is simple to reason about and expensive to run.

## What to notice

- Atomicity comes from the write-ahead log and its undo records, while durability comes from flushing that log before COMMIT returns.
- Read committed is PostgreSQL's default and it still allows a row to change between two reads in the same transaction.
- Serializable resolves conflicts by failing one transaction with a serialization error, so the correct response is to retry the whole transaction.
- Deadlocks shrink when transactions touch rows in a consistent order and never wait on a user inside a transaction.

## Exercise

Write a transfer function that moves money between two accounts inside one transaction, checks that the source balance stays non-negative, and retries on serialization failure. Then explain which isolation level you chose and why read committed is not enough for the balance check.`,
    },
    {
      slug: "storage-and-indexes",
      title: "Pages, B+ trees and index strategy",
      minutes: 19,
      summary: "What a row actually is on disk, and why an index changes everything.",
      content: `A database reads data in fixed-size **pages**, typically 8 KB. A sequential scan touches every page of the table; an index turns that into a handful of page reads.

## Rows live in pages

A heap table stores rows in pages with a slot directory. A 200-byte row fits about 40 per 8 KB page, so a million rows is roughly 25,000 pages — 200 MB. Reading all of them takes far longer than reading four.

The takeaway: **cost is measured in pages touched, not rows returned.**

## B+ trees

The default index is a balanced tree whose internal nodes hold keys and pointers and whose leaves hold the entries, linked in order:

- Height stays around 3–4 for tens of millions of rows, because each node fans out to hundreds of children.
- Range queries (\`BETWEEN\`, \`ORDER BY\`, prefix \`LIKE 'abc%'\`) walk the leaf chain.
- Inserts and deletes keep the tree balanced, which is why every index adds write cost.

A hash index only supports equality lookups, so it cannot help \`ORDER BY\` or ranges.

## Clustered vs secondary

InnoDB stores rows inside the primary key's B+ tree — the table *is* the index, and a secondary index stores the primary key as its pointer, costing an extra lookup. PostgreSQL keeps the heap separate and every index stores the physical row location.

A **covering index** includes every column a query needs, so the engine answers from the index alone:

~~~sql
CREATE INDEX idx_orders_user_status
  ON orders (user_id, status) INCLUDE (amount_cents);

SELECT amount_cents FROM orders WHERE user_id = 42 AND status = 'paid';
~~~

## Selectivity and column order

- A column with few distinct values (a boolean flag) is a poor leading column: the index cannot narrow much.
- Composite indexes are usable left to right. \`(user_id, created_at)\` serves \`WHERE user_id = ?\` and \`WHERE user_id = ? ORDER BY created_at\`, but not \`WHERE created_at > ?\` alone.
- Partial indexes are small and precise: \`CREATE INDEX ... ON jobs (run_at) WHERE status = 'queued'\`.

## Reading the plan

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 10;
~~~

Look for \`Seq Scan\` on a large table, a row estimate wildly different from the actual count (run \`ANALYZE\`), and \`Buffers: read\` far above \`hit\`. Those three numbers explain most slow queries.

> Indexes trade write speed and disk for read speed. Add one because a query needs it, and verify with the plan that it is used.

## What to notice

- Query cost is measured in pages touched, not rows returned, and an index is what turns thousands of page reads into a handful.
- A B+ tree stays three or four levels deep because each node fans out to hundreds of children, and its linked leaves make ranges cheap.
- Composite indexes are usable left to right, so \`(user_id, created_at)\` cannot serve a query that filters on \`created_at\` alone.
- A covering index answers from the index without touching the table, and a partial index stays small by indexing only the rows you query.

## Exercise

Given \`events(id, user_id, kind, created_at, payload)\` with two million rows, propose indexes for these queries and justify each one:

1. \`WHERE user_id = ? ORDER BY created_at DESC LIMIT 20\`
2. \`WHERE kind = 'signup' AND created_at >= ?\`
3. \`WHERE payload->>'plan' = 'pro'\`

Then write the \`EXPLAIN ANALYZE\` you would run to confirm the first query uses an index scan rather than a sequential scan.`,
    },
  ],
};
