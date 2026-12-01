import type { Course } from "@/lib/types";

export const dsa: Course = {
  slug: "dsa",
  title: "Data Structures & Algorithms",
  glyph: "dsa",
  category: "Computer Science",
  level: "Intermediate",
  blurb:
    "The vocabulary of efficient code, and the patterns behind most interview questions.",
  description:
    "Choosing the right structure turns a slow program into a fast one with the same logic. This course covers complexity analysis, arrays, hash maps, stacks, queues, recursion, trees and graphs, and the problem-solving patterns that recur everywhere.",
  tags: ["algorithms", "interviews", "complexity", "problem-solving"],
  outcomes: [
    "Analyse time and space complexity of your own code",
    "Pick the right data structure for a problem",
    "Apply two pointers, hashing and sliding window patterns",
    "Traverse trees and graphs with BFS and DFS",
  ],
  lessons: [
    {
      slug: "complexity",
      title: "Complexity analysis",
      minutes: 16,
      summary: "Big-O without the maths anxiety.",
      content: `Big-O describes how the work grows as the input grows. It ignores constants and small terms, because at scale the growth shape dominates.

## The common shapes

| Complexity | Name | Example |
| --- | --- | --- |
| O(1) | constant | array index, hash lookup |
| O(log n) | logarithmic | binary search, balanced tree |
| O(n) | linear | one pass over a list |
| O(n log n) | linearithmic | good sorting |
| O(n²) | quadratic | nested loops over the same data |
| O(2ⁿ) | exponential | naive subset enumeration |

## Reading code

~~~python
def find_duplicate(items):          # O(n) time, O(n) space
    seen = set()
    for item in items:
        if item in seen:
            return item
        seen.add(item)
    return None

def has_duplicate_slow(items):      # O(n²) time, O(1) space
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False
~~~

The first is faster for large inputs; the second uses no extra memory. Both are correct — the choice is a trade-off, not a rule.

## Loops and nesting

- Two sequential loops over n: O(n) + O(n) = O(n).
- A loop inside a loop, both over n: O(n²).
- A loop that halves its range each time: O(log n).
- A loop over n with an inner binary search: O(n log n).

## Space complexity

Count the extra memory you allocate, not the input. A recursive function uses stack space proportional to its depth — that is why deep recursion overflows.

~~~python
def fib(n):                       # O(2^n) time
    return n if n < 2 else fib(n - 1) + fib(n - 2)

def fib_fast(n, memo=None):       # O(n) time, O(n) space
    memo = memo or {}
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_fast(n - 1, memo) + fib_fast(n - 2, memo)
    return memo[n]
~~~

## Measure when it matters

~~~python
import time

start = time.perf_counter()
work()
print(f"{(time.perf_counter() - start) * 1000:.1f} ms")
~~~

Complexity tells you what to expect; a profiler tells you where the time actually goes. Both are useful, and the profiler wins when they disagree.

> If n is under a thousand, almost anything is fast enough. Optimise when you can name the input size that hurts.

## What to notice

- Big-O keeps the growth shape and drops constants, so two sequential loops over n are still O(n).
- A loop that halves its range each pass is O(log n); a loop inside a loop over the same data is O(n²).
- Space complexity counts extra allocation plus recursion depth, which is why deep recursion overflows the stack.
- When the profiler disagrees with your complexity estimate, the profiler is right about where the time goes.

## Exercise

For each of these, state the time complexity and justify it: binary search, building a set from a list, checking every pair in a list, and merging two sorted lists.`,
    },
    {
      slug: "arrays-and-two-pointers",
      title: "Arrays and two pointers",
      minutes: 20,
      summary: "Indexing, in-place techniques and the window pattern.",
      content: `## Arrays

Arrays give O(1) access by index, O(n) search, and O(n) insertion or deletion at the front (everything shifts).

~~~python
nums = [3, 1, 4, 1, 5]
nums[0]          # O(1)
nums.append(9)   # amortised O(1)
nums.insert(0, 0)  # O(n)
~~~

## Two pointers

When the data is sorted, two indexes moving toward each other solve many problems in O(n).

~~~python
def pair_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return (nums[left], nums[right])
        if total < target:
            left += 1
        else:
            right -= 1
    return None

pair_sum_sorted([1, 3, 4, 6, 9], 10)   # (1, 9)
~~~

## In-place modification

~~~python
def remove_duplicates(nums):
    """Sorted array, remove duplicates in place, return new length."""
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write
~~~

The slow pointer marks the end of the result; the fast pointer scans. This is the pattern that removes the need for a second array.

## Sliding window

For "longest or shortest subarray satisfying a condition", grow a window with the right edge and shrink it with the left.

~~~python
def longest_unique_substring(text):
    last_seen = {}
    start = 0
    best = 0

    for end, char in enumerate(text):
        if char in last_seen and last_seen[char] >= start:
            start = last_seen[char] + 1
        last_seen[char] = end
        best = max(best, end - start + 1)

    return best

longest_unique_substring("abcabcbb")   # 3
~~~

## Reversing and rotating

~~~python
def reverse(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
~~~

Rotating an array by k is three reversals: reverse the whole, reverse the first k, reverse the rest. No extra memory.

> Before writing a nested loop over an array, ask: does sorting help? Would two pointers work? A window? Most O(n²) array solutions have an O(n) variant.

## What to notice

- Index access is O(1), but inserting or deleting at the front is O(n) because every later element shifts.
- Two pointers need sorted input; each step moves exactly one pointer, so the whole scan stays O(n).
- The slow/fast pointer pair rewrites the array in place, which removes the need for a second array.
- A sliding window grows with the right edge and shrinks with the left, and each index moves at most twice.

## Exercise

Given a sorted array and a target, return the indices of two numbers that add up to the target. Then find the longest subarray whose sum is at most a given value. Both in O(n).`,
    },
    {
      slug: "hashing-and-stacks",
      title: "Hash maps, sets, stacks and queues",
      minutes: 19,
      summary: "The two structures that answer most interview questions.",
      content: `## Hash maps

A hash map gives average O(1) insertion, lookup and deletion. It trades memory for speed — the trade that ends most O(n²) loops.

~~~python
def two_sum(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return (seen[needed], i)
        seen[value] = i
    return None

two_sum([2, 7, 11, 15], 9)   # (0, 1)
~~~

One pass, O(n) time and O(n) space, instead of checking every pair.

~~~python
from collections import Counter

Counter("mississippi").most_common(2)   # [('s', 4), ('i', 4)]
~~~

Hash map keys must be hashable — immutable in Python. Lists are not; tuples are.

## Sets

~~~python
seen = set()
for item in items:
    if item in seen:
        print("duplicate:", item)
    seen.add(item)
~~~

Sets answer "have I seen this" faster than any list.

## Stacks — last in, first out

~~~python
stack = []
stack.append("a")
stack.append("b")
stack.pop()     # "b"

def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for char in text:
        if char in "([{":
            stack.append(char)
        elif char in pairs:
            if not stack or stack.pop() != pairs[char]:
                return False
    return not stack

is_balanced("{[()]}")   # True
is_balanced("(]")       # False
~~~

Stacks also power undo, expression evaluation and depth-first traversal.

## Queues — first in, first out

~~~python
from collections import deque

queue = deque(["a", "b"])
queue.append("c")
queue.popleft()     # "a"
~~~

\`list.pop(0)\` is O(n); \`deque.popleft()\` is O(1). For breadth-first search the difference is decisive.

## Monotonic stack

For "next greater element", keep a stack of indices whose answer is still unknown:

~~~python
def next_greater(nums):
    result = [-1] * len(nums)
    stack = []
    for i, value in enumerate(nums):
        while stack and nums[stack[-1]] < value:
            result[stack.pop()] = value
        stack.append(i)
    return result

next_greater([2, 1, 3])   # [3, 3, -1]
~~~

> Whenever a problem says "has this been seen", use a set or map. Whenever it says "most recent" or "matching opener", use a stack. That covers a surprising share of problems.

## What to notice

- A hash map replaces the inner loop of a pair search with a lookup, which is how two-sum becomes O(n).
- Keys must be hashable, meaning immutable in Python: a list cannot be a key, a tuple can.
- \`list.pop(0)\` is O(n) while \`deque.popleft()\` is O(1) — for breadth-first search that difference decides the runtime.
- A monotonic stack solves "next greater element" in one pass because each index is pushed and popped at most once.

## Exercise

Implement a function that returns the first non-repeating character in a string in O(n), and a function that evaluates a postfix expression such as \`3 4 + 2 *\` using a stack.`,
    },
    {
      slug: "trees-and-graphs",
      title: "Trees, graphs and search",
      minutes: 20,
      summary: "Recursion on trees, then BFS and DFS on graphs.",
      content: `## Binary trees

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node.left), depth(node.right))

def in_order(node, out=None):
    out = [] if out is None else out
    if node:
        in_order(node.left, out)
        out.append(node.value)
        in_order(node.right, out)
    return out
~~~

In-order traversal of a binary **search** tree yields sorted values. Search, insert and delete are O(log n) when the tree is balanced, O(n) when it degenerates into a list.

## Recursion: the checklist

1. What is the base case?
2. Does every recursive call get closer to it?
3. What does the function return for a subtree?
4. Is the recursion depth safe for the input size?

## Graphs

A graph is nodes plus edges — the model for networks, dependencies, maps and social connections.

~~~python
graph = {
    "a": ["b", "c"],
    "b": ["d"],
    "c": ["d"],
    "d": [],
}

def bfs(graph, start):
    from collections import deque
    visited = {start}
    queue = deque([start])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)

    return order

def dfs(graph, start, visited=None):
    visited = visited or set()
    visited.add(start)
    for neighbour in graph[start]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
    return visited
~~~

Both are O(V + E). BFS finds the shortest path in an unweighted graph; DFS is simpler for reachability and cycle detection.

## Shortest path

For unweighted graphs, BFS with a parent map. For weighted graphs, Dijkstra with a priority queue (\`heapq\`).

~~~python
import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        cost, node = heapq.heappop(heap)
        if cost > dist.get(node, float("inf")):
            continue
        for neighbour, weight in graph[node].items():
            new_cost = cost + weight
            if new_cost < dist.get(neighbour, float("inf")):
                dist[neighbour] = new_cost
                heapq.heappush(heap, (new_cost, neighbour))
    return dist
~~~

## Topological order

Dependencies (courses, builds, tasks) need an order where every prerequisite comes first. Kahn's algorithm: repeatedly take nodes with no incoming edges.

> Draw the graph before writing code. Half of all graph bugs are modelling bugs — the edges point the wrong way or a node is missing.

## What to notice

- In-order traversal of a binary search tree returns sorted values, and search stays O(log n) only while the tree stays balanced.
- BFS and DFS are both O(V + E); BFS gives the shortest path when every edge costs the same.
- The \`visited\` set is what stops a traversal from looping forever on a cycle.
- Dijkstra needs the priority queue — a plain queue is only correct for unweighted graphs.

## Exercise

Implement BFS returning the shortest path between two nodes, then detect a cycle in a directed graph using DFS with a recursion stack.`,
    },
  ],
};
