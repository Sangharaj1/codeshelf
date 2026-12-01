import type { Course } from "@/lib/types";

export const systemDesign: Course = {
  slug: "system-design",
  title: "System Design Basics",
  glyph: "sys",
  category: "Computer Science",
  level: "Intermediate",
  blurb:
    "Scaling, caching, queues and replicas — the vocabulary of a design interview.",
  description:
    "How a single-server app becomes a system: stateless services behind a load balancer, caches that do not lie, queues that survive retries, and databases that read from replicas and shard when they must.",
  tags: ["architecture", "scaling", "caching", "interview"],
  outcomes: [
    "Explain horizontal scaling and what has to become stateless for it to work",
    "Choose a caching strategy and name how stale data is bounded",
    "Design a retry-safe background job with idempotency and a dead-letter queue",
    "Reason about read replicas, replication lag and shard keys",
  ],
  lessons: [
    {
      slug: "scaling-basics",
      title: "Scaling out and staying stateless",
      minutes: 16,
      summary: "Why one server becomes three, and what breaks first.",
      content: `## Vertical before horizontal

**Vertical scaling** means a bigger machine: more CPU, more RAM, faster disk. It is simple and has no code changes, but it has a ceiling and a single point of failure.

**Horizontal scaling** means more machines behind a load balancer. Almost unlimited, but every piece of shared state becomes a problem to solve.

## Stateless services

A server is stateless when any instance can handle any request:

- sessions live in a cookie plus a shared store, not in process memory
- uploaded files go to object storage, not local disk
- caches are shared or disposable
- background jobs are claimed from a queue, not a cron loop on one box

~~~text
client → load balancer → [app 1] [app 2] [app 3]
                             ↓        ↓        ↓
                       shared: postgres, redis, object storage
~~~

Sticky sessions are the usual shortcut: the load balancer pins a user to one instance. It works until that instance is redeployed — then every pinned user loses their session at once.

## The load balancer

It terminates connections and distributes them: round robin, least connections, or hashing on a key. It also does health checks and stops sending traffic to an instance that fails them.

~~~nginx
upstream app {
    least_conn;
    server 10.0.1.11:3000 max_fails=3 fail_timeout=10s;
    server 10.0.1.12:3000 max_fails=3 fail_timeout=10s;
}
~~~

Health checks must be meaningful. A process that returns 200 while its database connection pool is exhausted is worse than one that fails the check, because traffic keeps arriving.

## What breaks first

1. **The database** — every app instance multiplies connections. Add pooling, then replicas.
2. **Sessions and caches** — in-memory state means users randomly log out.
3. **Background jobs** — three instances run the nightly job three times.
4. **Deploys** — rolling restarts need graceful shutdown: stop accepting new requests, finish in-flight ones, then exit.

## Capacity, roughly

Estimate before designing: daily active users × actions per user ÷ 86,400 gives requests per second; multiply by average response size for bandwidth. A design that needs 50 rps and one that needs 50,000 rps are different problems, and interviews reward saying which one you are solving.

> Scaling out is easy once the service is stateless. Most of the work is moving state somewhere shared.

## What to notice

- A service is stateless when any instance can serve any request, which means sessions, uploads and caches move to shared storage.
- Sticky sessions look like a shortcut until that instance redeploys and every pinned user loses their session at the same moment.
- A health check must reflect real capacity: a 200 from a process with an exhausted pool keeps traffic arriving at a broken instance.
- The database breaks first, because every app instance multiplies the connections it opens.

## Exercise

An app keeps sessions in memory, writes uploads to \`./uploads\` and runs a cleanup cron inside the web process. Describe the three changes needed to run four instances behind a load balancer, and explain what happens to a user mid-upload during a rolling deploy if you skip graceful shutdown.`,
    },
    {
      slug: "caching",
      title: "Caching without lying",
      minutes: 18,
      summary: "Cache-aside, TTLs, invalidation and the stampede.",
      content: `A cache trades freshness for speed. Every cache design answers two questions: **how stale can this be?** and **what invalidates it?**

## Layers

- **Browser** — \`Cache-Control\`, \`ETag\`; the cheapest hit is the one that never leaves the device.
- **CDN** — caches static assets and cacheable API responses at the edge.
- **Application cache** — Redis or Memcached, shared across instances.
- **Database** — buffer pool and query cache; often the reason a "cold" query is slow only once.

## Cache-aside (lazy loading)

The most common pattern:

~~~python
def get_course(slug):
    key = f"course:{slug}"
    cached = redis.get(key)
    if cached is not None:
        return json.loads(cached)

    course = db.query_one("SELECT * FROM courses WHERE slug = %s", [slug])
    if course is None:
        redis.setex(key, 60, json.dumps({"missing": True}))   # negative cache
        return None

    redis.setex(key, 300, json.dumps(course))
    return course
~~~

On write, update the database first, then delete the key. Deleting is safer than writing the new value: two concurrent writers can otherwise store an older value last.

## Write-through and write-behind

- **Write-through** — write cache and database together. Consistent, slower writes.
- **Write-behind** — write the cache, flush to the database asynchronously. Fast, and a crash can lose data.

## Invalidation

Options, honestly ranked:

1. **TTL only** — bounded staleness, no coordination. Choose the bound from the product: a course title can be five minutes old; a balance cannot.
2. **Delete on write** — precise, but every writer must remember, so put it in the same function as the update.
3. **Versioned keys** — include a version in the key and bump it to invalidate everything at once.

## The stampede

A popular key expires and a thousand requests all miss and hit the database together. Fixes:

- a short lock so only one request recomputes ("single flight")
- jittered TTLs so keys do not expire in sync
- serve stale-while-revalidate: return the old value and refresh in the background

## What not to cache

Per-user authorization decisions, anything that must be exact (inventory counts, account balances), and data that changes on every request. Caching a wrong answer is worse than being slow, because the wrong answer is fast and convincing.

> A cache is a copy of the truth. Decide how long the copy may differ, and write that number down.

## What to notice

- Every cache design answers two questions: how stale the copy may be, and what invalidates it.
- On write, update the database and then delete the key — writing the new value lets two concurrent writers store the older one last.
- A negative cache entry stops repeated misses for missing rows, which is half of what a stampede needs.
- A stampede is fixed with a single-flight lock, jittered TTLs or stale-while-revalidate, not with a bigger database.

## Exercise

A product page takes 900 ms because it runs four queries. Add cache-aside with a five-minute TTL, show the read and write paths, and describe what happens at 10:00:00 when a popular product's key expires and 5,000 requests arrive in the same second. Name two ways to prevent that.`,
    },
    {
      slug: "queues-and-async",
      title: "Queues, retries and idempotency",
      minutes: 18,
      summary: "Moving work off the request path without losing it.",
      content: `A request should do the minimum needed to answer. Sending an email, resizing an image or calling a third-party API belongs in a background job.

## The shape

~~~text
web request → enqueue(job) → 202 Accepted
                    ↓
              worker pool → job runs → success | retry | dead letter
~~~

The queue is durable storage, not memory: if the worker crashes mid-job, the message returns to the queue.

## Delivery guarantees

- **At most once** — may lose a message. Rarely what you want.
- **At least once** — may deliver twice. The realistic default for SQS, RabbitMQ and Redis streams.
- **Exactly once** — a property of the whole system, not of the broker. You build it with idempotent consumers.

## Idempotency

A consumer must survive running the same job twice. Either make the operation naturally idempotent (\`SET status = 'sent' WHERE id = ?\`) or record processed keys:

~~~sql
INSERT INTO processed_jobs (job_id) VALUES ($1)
ON CONFLICT (job_id) DO NOTHING
RETURNING job_id;
~~~

If the insert returns no row, the job already ran — acknowledge and move on. For payments, an idempotency key generated at the API boundary and stored alongside the charge is the standard pattern.

## Retries

Retry only transient failures: timeouts, 429, 503. A validation error will fail forever. Use exponential backoff with jitter:

~~~python
delay = min(60, 2 ** attempt) + random.uniform(0, 1)
~~~

Cap attempts (five is typical), then send the message to a **dead-letter queue** with the error attached. A DLQ that nobody monitors is a silent data loss mechanism — alert on its depth.

## Ordering

Queues do not guarantee order once you have concurrent consumers. If order matters, partition by key: all events for one order go to the same partition and are processed by one consumer, which is how Kafka preserves per-key order.

## The transactional outbox

Writing to the database and publishing to a queue are two systems; one can succeed while the other fails. The outbox pattern commits the event into a table in the same transaction, and a relay publishes it afterwards:

~~~sql
BEGIN;
UPDATE orders SET status = 'paid' WHERE id = 42;
INSERT INTO outbox (topic, payload) VALUES ('order.paid', '{"id": 42}');
COMMIT;
~~~

> At-least-once delivery plus idempotent consumers is how real systems get "effectively once". Do not wait for a broker that promises magic.

## What to notice

- At-least-once delivery is the realistic default, so the consumer — not the broker — has to be idempotent.
- \`INSERT ... ON CONFLICT DO NOTHING RETURNING\` is a cheap "already processed" check that survives a retried job.
- Retry only transient failures, with exponential backoff and jitter, then park the message in a dead-letter queue you alert on.
- The transactional outbox commits the state change and the event in one transaction, so the two cannot disagree.

## Exercise

Design the email flow for a signup: the request must return in under 200 ms, the provider occasionally times out, and a user must never receive the welcome email twice. Describe the queue, the retry policy, the idempotency key and what happens after five failures.`,
    },
    {
      slug: "databases-at-scale",
      title: "Replicas, sharding and consistency",
      minutes: 19,
      summary: "What happens when one database is no longer enough.",
      content: `## Read replicas

The primary accepts writes and streams its log to replicas, which serve reads.

~~~text
writes → primary ──replication──> replica 1 (reads)
                        └────────> replica 2 (reads, analytics)
~~~

That scales reads roughly linearly and gives you a failover candidate. It introduces **replication lag**: a read replica may be seconds behind, so a user who just saved a profile can load the old one.

Fixes, in order of simplicity:

1. Read your own writes from the primary for a short window after a write (a sticky cookie or a per-user timestamp).
2. Send reads that must be fresh to the primary; send everything else to replicas.
3. Show optimistic UI and reconcile.

## Connection pooling

Each Postgres connection costs memory and a backend process. Hundreds of app instances × 10 connections each overwhelms the server. Use a pooler (PgBouncer) or a serverless-friendly proxy, and size the pool from the database's capacity, not from the app's instance count.

## Sharding

When writes or data size exceed one machine, split rows across shards by a **shard key**:

- **Hash the key** — even distribution, but range queries across keys scatter.
- **Range by key** — efficient ranges, risk of hotspots (all new users land on the last shard).
- **Directory lookup** — a table maps key to shard; flexible, one more thing to keep available.

Choosing the key is the hard part: it must be present in almost every query, distribute evenly, and not create a celebrity hotspot. \`user_id\` works for a social app until one account has 50 million followers.

Sharding costs you cross-shard joins, distributed transactions and resharding. Exhaust indexing, caching, replicas and archiving first.

## CAP, stated carefully

During a network partition you must choose between consistency and availability. It says nothing about normal operation. Most systems are **consistent** in the ACID sense on the primary and **eventually consistent** across replicas and caches — and that is a product decision, not a slogan.

## Reading the numbers

- rows × row size = table size; compare with RAM before assuming an index will stay cached
- write rate × replication factor = network egress
- p99 latency matters more than average; averages hide the users who leave

> Add a replica when reads are the bottleneck, a cache when the same reads repeat, and a shard only when writes no longer fit on one machine.

## What to notice

- Replication lag means a replica may return the value from before the user's own write, so read-your-writes needs the primary for a moment.
- Size the connection pool from the database's capacity, not from the number of app instances.
- A shard key must appear in almost every query, distribute evenly and avoid hotspots such as one enormous tenant.
- Exhaust indexing, caching, replicas and archiving first, because sharding costs cross-shard joins, distributed transactions and resharding.

## Exercise

A SaaS product has 5,000 tenants, 200 ms average query time on the largest tenant's table, and a dashboard that reads 40 times per page load. Propose an order of changes — index, cache, replica, partition — justify each, and explain which query would break if you sharded by \`tenant_id\` and needed a global "total users" count.`,
    },
  ],
};
