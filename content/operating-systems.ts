import type { Course } from "@/lib/types";

export const operatingSystems: Course = {
  slug: "operating-systems",
  title: "Operating Systems",
  glyph: "os",
  category: "Computer Science",
  level: "Intermediate",
  blurb:
    "Processes, scheduling, virtual memory and deadlock — the layer between your program and the hardware.",
  description:
    "What the OS does for every program you run: it isolates processes, schedules the CPU, gives each process an imaginary private memory space, and arbitrates access to files and devices. These are the interview answers, explained from the mechanism up.",
  tags: ["processes", "memory", "scheduling", "interview"],
  outcomes: [
    "Explain the difference between a process and a thread and what a context switch costs",
    "Compare scheduling policies by throughput, latency and fairness",
    "Trace a virtual address through a page table and a TLB to a physical frame",
    "State the four deadlock conditions and the standard ways to break them",
  ],
  lessons: [
    {
      slug: "processes-and-threads",
      title: "Processes, threads and context switches",
      minutes: 17,
      summary: "What the OS keeps for each program, and what threads share.",
      content: `A **program** is a file on disk. A **process** is that program in execution, with its own address space, registers, open file descriptors and credentials. The kernel tracks each one in a process control block (PCB).

## Process states

\`new → ready → running → waiting → ready → … → terminated\`

Only one process per CPU core is *running*; the rest are *ready* or blocked in *waiting* for I/O.

## Creating a process

On POSIX systems the pattern is fork, then exec:

~~~c
pid_t pid = fork();
if (pid == 0) {
    execl("/bin/ls", "ls", "-l", NULL);   /* child replaces itself */
    _exit(127);                            /* exec failed */
}
int status;
waitpid(pid, &status, 0);                  /* parent reaps the child */
~~~

\`fork\` copies the address space (copy-on-write makes it cheap), \`exec\` replaces it with a new program, and \`waitpid\` collects the exit status. A child that exits before being reaped is a **zombie**; a long-running child whose parent dies is reparented to init.

## Threads

Threads live inside one process and share its address space, heap, globals and file descriptors. Each thread has its own stack, registers and program counter.

| | Process | Thread |
| --- | --- | --- |
| Address space | private | shared |
| Creation cost | high (new page tables) | low |
| Communication | IPC: pipes, sockets, shared memory | direct memory access |
| Crash isolation | one dies, others survive | one segfault kills the process |
| Context switch | flush TLB, swap page tables | registers only |

## Why sharing is dangerous

Two threads incrementing the same counter is not two additions; it is a read, a modify and a write that can interleave:

~~~c
pthread_mutex_lock(&lock);
counter++;
pthread_mutex_unlock(&lock);
~~~

Without the mutex, one increment can be lost. A **race condition** is a correctness bug that depends on timing — it will pass a thousand tests and fail in production.

## Context switching

Saving registers, switching stacks, and (for processes) swapping page tables and losing TLB entries. A switch costs on the order of a few microseconds; thousands per second is fine, hundreds of thousands is overhead you can measure. That is why servers use thread pools and event loops instead of a thread per request.

> Concurrency is dealing with many things at once; parallelism is doing many things at once. A single core is concurrent, never parallel.

## What to notice

- \`fork\` copies the address space, \`exec\` replaces it with a new program, and \`waitpid\` reaps the exit status.
- Threads share the address space, heap, globals and descriptors, but each keeps its own stack, registers and program counter.
- A process context switch also swaps page tables and loses TLB entries, which is why threads are the cheaper unit.
- A race condition depends on timing, so it can pass a thousand tests and still fail in production — the mutex is the fix, not more testing.

## Exercise

Write a C program that forks three children, has each sleep for a different number of seconds, and prints "child N finished" as each exits. The parent waits for all three and prints the total elapsed time. Then change it to use three threads and explain which version shares more state — and which is harder to crash the whole process.`,
    },
    {
      slug: "scheduling",
      title: "CPU scheduling",
      minutes: 16,
      summary: "FCFS, shortest job first, round robin and what fair scheduling really means.",
      content: `The scheduler decides which ready thread runs next. Every policy is a trade-off between **throughput**, **latency** (how long a job waits), **response time** and **fairness**.

The metrics you will be asked about:

- **Turnaround time** = completion − arrival
- **Waiting time** = turnaround − burst time
- **Response time** = first run − arrival

## First come, first served

Run in arrival order until each finishes. Simple, non-preemptive, and prone to the **convoy effect**: one long job makes every short job behind it wait.

~~~text
P1 (20ms) P2 (1ms) P3 (1ms)  →  average waiting time 14ms
P2 P3 P1                     →  average waiting time 0.7ms
~~~

## Shortest job first

Run the shortest burst first: provably minimal average waiting time when all jobs are available. In practice burst lengths are unknown, so the scheduler predicts the next burst from history (exponential averaging). Preemptive SJF is **shortest remaining time first**.

## Round robin

Each thread gets a **quantum** (1–100 ms), then goes to the back of the queue. Response time is bounded and no job starves, but the quantum must be much larger than a context switch or you spend the day switching.

~~~text
quantum 4ms, jobs A(7) B(3) C(2)
A B C A B A A  →  first response for C is 8ms
~~~

## Priority and aging

Higher priority runs first. Strict priority **starves** low-priority work, so real schedulers add **aging**: a waiting thread's effective priority rises over time.

## What Linux actually does

CFS (and its successor EEVDF) tracks **virtual runtime**: each runnable task accumulates time weighted by its nice value, and the scheduler always picks the task with the smallest vruntime. Lower nice values get more weight, so they accumulate vruntime more slowly and run more often. There are no fixed quanta — the time slice is derived from the number of runnable tasks and their weights.

## Real-time and I/O

Interactive workloads want low latency, batch workloads want throughput, and real-time tasks need a deadline guarantee. Linux exposes SCHED_FIFO and SCHED_RR policies for that, and they can starve everything else — which is why you need privileges to use them.

> You cannot optimise all metrics at once. Decide whether the machine is optimising for a human waiting on a click or for a batch finishing by morning.

## What to notice

- FCFS is non-preemptive and suffers the convoy effect: one long job delays every short job behind it.
- Shortest job first provably minimises average waiting time, but only because it assumes burst lengths you have to predict from history.
- Round robin bounds response time, provided the quantum is much larger than a context switch.
- Linux's CFS picks the smallest virtual runtime weighted by nice value, so there is no fixed quantum to tune.

## Exercise

Given five processes with arrival times and burst times, draw the Gantt chart and compute average waiting and turnaround time under FCFS, non-preemptive SJF and round robin with a 3 ms quantum. State which policy has the best average waiting time and which gives the best worst-case response time.`,
    },
    {
      slug: "memory-and-paging",
      title: "Virtual memory and paging",
      minutes: 19,
      summary: "How every process gets its own clean address space, and what a page fault costs.",
      content: `Each process sees a private, contiguous address space — even though physical RAM is shared and fragmented. The mapping is done by the **memory management unit** using page tables.

## Pages and frames

Virtual memory is split into pages (usually 4 KB); physical memory into frames of the same size. A virtual address becomes:

~~~text
| page number | offset |
~~~

The page number indexes the page table to find a frame; the offset stays the same. With 4 KB pages, the low 12 bits are the offset.

## Multi-level tables

A single flat table for a 48-bit address space would need millions of entries per process. Instead tables are nested, and only the parts a process actually uses exist. A miss high in the tree means the pages below are unused and need no storage at all.

## The TLB

Walking three levels of page table for every memory access would double or triple memory latency, so the CPU caches recent translations in the **translation lookaside buffer**. A TLB hit costs nothing; a miss costs a page walk. This is why a context switch between processes is expensive: the TLB must be flushed or tagged, and the new process starts cold.

## Page faults

A fault is not an error. If the page is mapped but not resident, the kernel:

1. finds a free frame (or evicts one),
2. reads the page from disk or a file,
3. updates the page table,
4. restarts the instruction.

That costs microseconds for a cached file page and milliseconds for a swap-in. **Demand paging** means the first touch pays the cost; \`mmap\` on a file lets the OS load pages lazily as you read them.

## Replacement policies

- **FIFO** — evict the oldest; suffers Belady's anomaly.
- **LRU** — evict the least recently used; good, but exact LRU needs hardware support.
- **Clock / second-chance** — approximates LRU with a reference bit; what real kernels use.
- **Working set** — the pages a process touched recently. If the sum of working sets exceeds RAM, the system **thrashes**: it spends its time paging instead of computing.

## Copy-on-write

\`fork\` marks pages read-only and shared. When either side writes, the kernel copies that page. That is why forking a large process is cheap until it modifies memory — and why forking a 4 GB Python process with pandas data can suddenly cost 4 GB.

> Virtual memory buys isolation and overcommit, and charges you in page faults. A machine at 100% memory is not full; a machine at 100% memory with a growing fault rate is thrashing.

## What to notice

- With 4 KB pages the low 12 bits of a virtual address are the offset and the rest is the page number.
- A TLB miss costs a page walk, and switching processes flushes or tags the TLB — that is the real price of a process switch.
- A page fault is normal: allocate or evict a frame, load the page, update the table, then restart the instruction.
- Copy-on-write makes \`fork\` cheap until either side writes, which is exactly when a large process suddenly costs its full size.

## Exercise

A system has 4 KB pages and a 32-bit virtual address space. Compute the number of page table entries for a single-level table, then explain what a multi-level table saves. Finally, describe what happens — step by step — when a process reads an address whose page is on disk, and why the instruction has to be restarted afterwards.`,
    },
    {
      slug: "deadlock-and-io",
      title: "Deadlock, files and I/O",
      minutes: 18,
      summary: "Four conditions for deadlock, how kernels break them, and how I/O actually blocks.",
      content: `## The four Coffman conditions

Deadlock needs all four at once:

1. **Mutual exclusion** — a resource is held exclusively.
2. **Hold and wait** — a thread holds one resource while requesting another.
3. **No preemption** — resources cannot be taken back.
4. **Circular wait** — a cycle of threads each waiting on the next.

Break any one and deadlock becomes impossible.

## Prevention

- **Ordered locks** — every thread acquires locks in the same global order (by id, by table). This breaks circular wait and is the cheapest fix in application code.
- **Acquire all at once** — take every lock up front, or none.
- **Try-lock with timeout** — on failure, release everything and retry.

## Avoidance and detection

**Banker's algorithm** simulates allocations against maximum future claims and only grants a request if the system stays in a safe state. It needs declared maximums, which is why it lives in textbooks more than in servers. Real systems usually detect cycles in the wait-for graph — the database engine that aborts one transaction is doing exactly this.

## Files and descriptors

A process refers to files through small integers. The kernel table maps them to open file descriptions and inodes.

~~~bash
ls -l /proc/self/fd          # what this process has open
ulimit -n                    # descriptor limit
~~~

Three descriptors are open from the start: 0 stdin, 1 stdout, 2 stderr. Leaking descriptors — opening files in a loop without closing them — ends in "too many open files", and it is one of the most common production failures.

## Blocking, non-blocking and readiness

- **Blocking** — \`read\` sleeps until data arrives. Simple; one thread per connection.
- **Non-blocking** — \`read\` returns \`EAGAIN\` when nothing is ready. You must poll.
- **Readiness notification** — \`epoll\` (Linux), \`kqueue\` (BSD/macOS) tell you which descriptors are ready, so one thread can serve tens of thousands of connections. This is what Node.js, nginx and Python's asyncio are built on.

**Buffering** matters too: a 4 KB write to a file goes to the page cache and returns immediately; \`fsync\` is what makes it durable, and it is orders of magnitude slower. That is why databases batch commits.

> Most deadlocks in real code are not exotic — they are two functions taking the same two locks in opposite orders.

## What to notice

- Deadlock needs all four Coffman conditions at once, so breaking any single one makes it impossible.
- Acquiring locks in one global order breaks circular wait and is the cheapest fix available in application code.
- \`epoll\` and \`kqueue\` report readiness, which is how one thread serves tens of thousands of connections.
- \`write\` returns once the data is in the page cache while \`fsync\` makes it durable, and leaked descriptors end in "too many open files".

## Exercise

Two threads each lock \`accountA\` then \`accountB\`, but one takes A→B and the other B→A. Explain why this deadlocks, then rewrite the transfer so deadlock is impossible. Finally, describe what happens to an open file descriptor when a process calls \`fork\` and then \`exec\`, and why a server that leaks descriptors eventually rejects new connections.`,
    },
  ],
};
