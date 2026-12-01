import type { ExerciseHelpEntry } from "./practice-data";

/** Exercise help for DSA Intermediate, keyed by lesson. */
export const dsaIntermediateHelp: Record<string, ExerciseHelpEntry> = {
  "dsa-intermediate/hashing-in-depth": {
    hint: "Sort each word to get a group key. For consecutive runs, only start counting at a value whose predecessor is absent.",
    solution: `~~~python
def group_anagrams(words):
    groups = {}
    for word in words:
        key = tuple(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())

def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 in values:
            continue
        length = 1
        while value + length in values:
            length += 1
        best = max(best, length)
    return best

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
print(longest_consecutive([100, 4, 200, 1, 3, 2]))   # 4
print(longest_consecutive([]))                        # 0
~~~
Grouping is O(total characters) with sorted keys. The consecutive-run scan is O(n) because each run is walked once: the predecessor check guarantees that only the first value of a run starts a walk. Without it, every value would walk its whole run and a single long run would cost O(n²).`,
  },
  "dsa-intermediate/prefix-sums": {
    hint: "Seed the prefix map with the empty prefix, apply the difference trick with two point updates, and use inclusion–exclusion for the rectangle.",
    solution: `~~~python
def subarray_sum(nums, k):
    counts = {0: 1}
    running = total = 0
    for value in nums:
        running += value
        total += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return total

def range_add(n, updates):
    diff = [0] * (n + 1)
    for left, right, value in updates:
        diff[left] += value
        diff[right + 1] -= value
    result = []
    running = 0
    for index in range(n):
        running += diff[index]
        result.append(running)
    return result

def build_2d(grid):
    rows, cols = len(grid), len(grid[0])
    prefix = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            prefix[r + 1][c + 1] = (
                grid[r][c]
                + prefix[r][c + 1]
                + prefix[r + 1][c]
                - prefix[r][c]
            )
    return prefix

def rect_sum(prefix, r1, c1, r2, c2):
    return (
        prefix[r2 + 1][c2 + 1]
        - prefix[r1][c2 + 1]
        - prefix[r2 + 1][c1]
        + prefix[r1][c1]
    )

print(subarray_sum([1, -1, 0], 0))          # 3
print(range_add(6, [(1, 3, 5), (2, 5, 2)])) # [0, 5, 7, 7, 2, 2]
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
prefix = build_2d(grid)
print(rect_sum(prefix, 1, 1, 2, 2))          # 28
~~~
All three are linear in the input size: the subarray count does one pass with O(1) map operations, the difference array does O(n + m), and the 2D build is O(rows × cols) with O(1) queries.`,
  },
  "dsa-intermediate/sliding-window": {
    hint: "For the longest substring, shrink until the last-seen index is behind the window start. For the minimum window, track how many required characters are still missing. For at-most counts, add right - left + 1.",
    solution: `~~~python
from collections import Counter

def longest_without_repeats(text):
    last_seen = {}
    left = best = 0
    for right, char in enumerate(text):
        if char in last_seen and last_seen[char] >= left:
            left = last_seen[char] + 1
        last_seen[char] = right
        best = max(best, right - left + 1)
    return best

def min_window(source, target):
    need = Counter(target)
    missing = len(target)
    left = 0
    best = None
    for right, char in enumerate(source):
        if need[char] > 0:
            missing -= 1
        need[char] -= 1
        while missing == 0:
            window = source[left:right + 1]
            if best is None or len(window) < len(best):
                best = window
            need[source[left]] += 1
            if need[source[left]] > 0:
                missing += 1
            left += 1
    return best or ""

def at_most(nums, limit):
    left = total = 0
    for right in range(len(nums)):
        limit -= nums[right]
        while limit < 0:
            limit += nums[left]
            left += 1
        total += right - left + 1
    return total

print(longest_without_repeats("abcabcbb"))   # 3
print(min_window("ADOBECODEBANC", "ABC"))    # BANC
print(at_most([1, 2, 3], 5))                  # 5
~~~
Each is O(n) because both pointers only move forward. The at-most counter adds the number of valid starts for every right edge, which is why it never enumerates the subarrays.`,
  },
  "dsa-intermediate/stacks-in-depth": {
    hint: "Keep a parallel minimum stack, store indices for temperatures, add a zero sentinel for the histogram, and pop the right operand before the left in RPN.",
    solution: `~~~python
class MinStack:
    def __init__(self):
        self.items = []
        self.mins = []

    def push(self, value):
        self.items.append(value)
        self.mins.append(value if not self.mins else min(value, self.mins[-1]))

    def pop(self):
        self.mins.pop()
        return self.items.pop()

    def get_min(self):
        return self.mins[-1]

def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []
    for day, temp in enumerate(temps):
        while stack and temps[stack[-1]] < temp:
            previous = stack.pop()
            answer[previous] = day - previous
        stack.append(day)
    return answer

def largest_rectangle(heights):
    stack = []
    best = 0
    for index, height in enumerate(heights + [0]):
        start = index
        while stack and stack[-1][1] > height:
            position, bar = stack.pop()
            best = max(best, bar * (index - position))
            start = position
        stack.append((start, height))
    return best

def eval_rpn(tokens):
    stack = []
    for token in tokens:
        if token in {"+", "-", "*", "/"}:
            right = stack.pop()
            left = stack.pop()
            if token == "+":
                stack.append(left + right)
            elif token == "-":
                stack.append(left - right)
            elif token == "*":
                stack.append(left * right)
            else:
                stack.append(int(left / right))
        else:
            stack.append(int(token))
    return stack[-1]

stack = MinStack()
for value in (5, 2, 7, 1):
    stack.push(value)
print(stack.get_min())   # 1
stack.pop()
print(stack.get_min())   # 2
print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))
# [1, 1, 4, 2, 1, 1, 0, 0]
print(largest_rectangle([2, 1, 5, 6, 2, 3]))   # 10
print(eval_rpn(["4", "13", "5", "/", "+"]))    # 6
~~~
Each monotonic pass is O(n) because every index is pushed and popped once. The RPN division uses int(left / right) to truncate towards zero, which differs from Python's floor division for negative intermediate values.`,
  },
  "dsa-intermediate/queues-and-deques": {
    hint: "Keep candidate indices in a deque with decreasing values, evict expired indices from the front, and snapshot the queue length for level order.",
    solution: `~~~python
from collections import deque

def window_maximum(nums, k):
    queue = deque()
    result = []
    for index, value in enumerate(nums):
        while queue and nums[queue[-1]] <= value:
            queue.pop()
        queue.append(index)
        if queue[0] <= index - k:
            queue.popleft()
        if index >= k - 1:
            result.append(nums[queue[0]])
    return result

class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.head = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == len(self.data):
            return False
        self.data[(self.head + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None
        value = self.data[self.head]
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return value

print(window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3))
# [3, 3, 5, 5, 6, 7]
q = CircularQueue(2)
print(q.enqueue(1), q.enqueue(2), q.enqueue(3))   # True True False
print(q.dequeue(), q.dequeue(), q.dequeue())       # 1 2 None
~~~
The window scan is O(n) because each index is appended once and removed once; the space is O(k). The circular queue keeps a fixed array and wraps with modulo, so no element ever shifts.`,
  },
  "dsa-intermediate/linked-lists": {
    hint: "Save next before rewiring, use a dummy node for deletion and merging, and move fast two steps for middle and cycle detection.",
    solution: `~~~python
class ListNode:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def build(values):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.value)
        head = head.next
    return out

def reverse(head):
    previous = None
    while head:
        following = head.next
        head.next = previous
        previous = head
        head = following
    return previous

def merge(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.value <= b.value:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.value if slow else None

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

def remove_nth(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next

print(to_list(reverse(build([1, 2, 3]))))                    # [3, 2, 1]
print(to_list(merge(build([1, 3]), build([2, 4]))))          # [1, 2, 3, 4]
print(middle(build([1, 2, 3, 4, 5])))                        # 3
print(to_list(remove_nth(build([1, 2, 3, 4, 5]), 2)))        # [1, 2, 3, 5]
print(has_cycle(build([1, 2, 3])))                            # False
~~~
Every function is O(n) time. Reversal, merging, middle and removal use O(1) extra space; only the test helper builds lists. Use is rather than == when comparing nodes for a cycle.`,
  },
  "dsa-intermediate/binary-trees": {
    hint: "Level order needs a queue and a length snapshot. Height and diameter come from one post-order walk that returns height and updates a separate best.",
    solution: `~~~python
from collections import deque

class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def level_order(root):
    if root is None:
        return []
    out = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.value)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        out.append(level)
    return out

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

def diameter(root):
    best = 0

    def walk(node):
        nonlocal best
        if node is None:
            return 0
        left = walk(node.left)
        right = walk(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    walk(root)
    return best

def is_balanced(root):
    def check(node):
        if node is None:
            return 0
        left = check(node.left)
        if left == -1:
            return -1
        right = check(node.right)
        if right == -1:
            return -1
        if abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return check(root) != -1

root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(level_order(root))   # [[1], [2, 3], [4, 5]]
print(height(root))        # 2
print(diameter(root))      # 3
print(is_balanced(root))   # True
~~~
All four are O(n) time. Diameter and balance use O(height) stack space. The diameter candidate is left + right; the value returned to the parent is 1 + max(left, right).`,
  },
  "dsa-intermediate/binary-search-trees": {
    hint: "Validate with an interval per node, use in-order for kth smallest, and replace a two-child node with its in-order successor.",
    solution: `~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def is_bst(root):
    stack = [(root, float("-inf"), float("inf"))]
    while stack:
        node, low, high = stack.pop()
        if node is None:
            continue
        if not (low < node.value < high):
            return False
        stack.append((node.left, low, node.value))
        stack.append((node.right, node.value, high))
    return True

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root

def kth_smallest(root, k):
    stack = []
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.value
        node = node.right
    return None

def delete(root, value):
    if root is None:
        return None
    if value < root.value:
        root.left = delete(root.left, value)
    elif value > root.value:
        root.right = delete(root.right, value)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left:
            successor = successor.left
        root.value = successor.value
        root.right = delete(root.right, successor.value)
    return root

root = None
for value in (5, 3, 8, 2, 4, 7, 9):
    root = insert(root, value)
print(is_bst(root))          # True
print(kth_smallest(root, 3)) # 4
root = delete(root, 8)
print(kth_smallest(root, 4)) # 5
~~~
Validation is O(n), search and insert are O(height), and kth smallest stops after k in-order steps. Deletion of a two-child node copies the successor value and removes the successor from the right subtree, preserving the order.`,
  },
  "dsa-intermediate/heaps": {
    hint: "Keep a min-heap of size k for kth largest, push (value, list index, item index) for merging, and use nlargest for top-k frequency.",
    solution: `~~~python
import heapq
from collections import Counter

def kth_largest(nums, k):
    heap = []
    for value in nums:
        heapq.heappush(heap, value)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

def merge_sorted(lists):
    heap = []
    for list_index, values in enumerate(lists):
        if values:
            heapq.heappush(heap, (values[0], list_index, 0))
    out = []
    while heap:
        value, list_index, item_index = heapq.heappop(heap)
        out.append(value)
        next_index = item_index + 1
        if next_index < len(lists[list_index]):
            heapq.heappush(
                heap,
                (lists[list_index][next_index], list_index, next_index),
            )
    return out

def top_k_frequent(words, k):
    counts = Counter(words)
    return heapq.nlargest(k, counts, key=counts.get)

def run_shortest_job_first(jobs):
    jobs = sorted(jobs)
    heap = []
    time = 0
    order = []
    index = 0
    while index < len(jobs) or heap:
        if not heap and time < jobs[index][0]:
            time = jobs[index][0]
        while index < len(jobs) and jobs[index][0] <= time:
            _, duration, name = jobs[index]
            heapq.heappush(heap, (duration, name))
            index += 1
        duration, name = heapq.heappop(heap)
        time += duration
        order.append(name)
    return order

print(kth_largest([3, 2, 1, 5, 6, 4], 2))                  # 5
print(merge_sorted([[1, 4], [2, 5], [3, 6]]))               # [1, 2, 3, 4, 5, 6]
print(top_k_frequent(["a", "b", "a", "c", "b", "a"], 2)) # ['a', 'b']
print(run_shortest_job_first([(0, 3, "build"), (1, 2, "docs"), (1, 1, "test")]))
# ['build', 'test', 'docs']
~~~
kth_largest is O(n log k) and O(k) space. Merging k lists of total length N is O(N log k). The scheduler is O(n log n) including the initial sort, and the heap only ever holds available jobs.`,
  },
  "dsa-intermediate/graphs-basics": {
    hint: "Add both directions for an undirected graph, start a traversal from every unvisited node, and colour neighbours with 1 - colour[node] for bipartite.",
    solution: `~~~python
from collections import deque

def build_graph(n, edges, directed=False):
    graph = {node: [] for node in range(n)}
    for a, b in edges:
        graph[a].append(b)
        if not directed:
            graph[b].append(a)
    return graph

def count_components(graph):
    seen = set()
    count = 0
    for start in graph:
        if start in seen:
            continue
        count += 1
        stack = [start]
        seen.add(start)
        while stack:
            node = stack.pop()
            for neighbour in graph[node]:
                if neighbour not in seen:
                    seen.add(neighbour)
                    stack.append(neighbour)
    return count

def is_bipartite(graph):
    colour = {}
    for start in graph:
        if start in colour:
            continue
        colour[start] = 0
        queue = deque([start])
        while queue:
            node = queue.popleft()
            for neighbour in graph[node]:
                if neighbour not in colour:
                    colour[neighbour] = 1 - colour[node]
                    queue.append(neighbour)
                elif colour[neighbour] == colour[node]:
                    return False
    return True

def has_edge(matrix, a, b):
    return matrix[a][b] == 1

graph = build_graph(6, [(0, 1), (1, 2), (3, 4)])
print(graph)
print(count_components(graph))   # 3
print(is_bipartite(graph))       # True
square = build_graph(4, [(0, 1), (1, 2), (2, 3), (3, 0)])
print(is_bipartite(square))      # True
triangle = build_graph(3, [(0, 1), (1, 2), (2, 0)])
print(is_bipartite(triangle))    # False
matrix = [[0, 1], [1, 0]]
print(has_edge(matrix, 0, 1))    # True
~~~
Components and bipartite checks are O(V + E) time and O(V) space. The matrix edge lookup is O(1) at the cost of O(V²) memory.`,
  },
  "dsa-intermediate/bfs-dfs": {
    hint: "BFS with a parent map reconstructs a path. Directed cycles need gray nodes on the current path. Kahn's algorithm detects cycles through an incomplete order.",
    solution: `~~~python
from collections import deque

def shortest_path(graph, start, goal):
    queue = deque([start])
    parent = {start: None}
    while queue:
        node = queue.popleft()
        if node == goal:
            path = []
            while node is not None:
                path.append(node)
                node = parent[node]
            return path[::-1]
        for neighbour in graph[node]:
            if neighbour not in parent:
                parent[neighbour] = node
                queue.append(neighbour)
    return None

def has_cycle(graph):
    WHITE, GRAY, BLACK = 0, 1, 2
    colour = {node: WHITE for node in graph}

    def visit(node):
        colour[node] = GRAY
        for neighbour in graph[node]:
            if colour[neighbour] == GRAY:
                return True
            if colour[neighbour] == WHITE and visit(neighbour):
                return True
        colour[node] = BLACK
        return False

    return any(colour[node] == WHITE and visit(node) for node in graph)

def topological_order(graph):
    indegree = {node: 0 for node in graph}
    for node in graph:
        for neighbour in graph[node]:
            indegree[neighbour] += 1
    queue = deque(node for node in graph if indegree[node] == 0)
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph[node]:
            indegree[neighbour] -= 1
            if indegree[neighbour] == 0:
                queue.append(neighbour)
    return order if len(order) == len(graph) else None

def count_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1" or (r, c) in seen:
                continue
            count += 1
            stack = [(r, c)]
            seen.add((r, c))
            while stack:
                x, y = stack.pop()
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if (
                        0 <= nx < rows and 0 <= ny < cols
                        and grid[nx][ny] == "1"
                        and (nx, ny) not in seen
                    ):
                        seen.add((nx, ny))
                        stack.append((nx, ny))
    return count

graph = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
print(shortest_path(graph, "a", "d"))   # ['a', 'b', 'd']
print(has_cycle({"a": ["b"], "b": ["a"]}))   # True
print(has_cycle({"a": ["b"], "b": []}))      # False
print(topological_order(graph))           # ['a', 'b', 'c', 'd']
print(topological_order({"a": ["b"], "b": ["a"]}))   # None
print(count_islands([["1", "0"], ["0", "1"]]))      # 2
~~~
All traversals are O(V + E) time; the grid version is O(rows × cols) because each cell has at most four edges. The parent map, colours and indegree table each use O(V) space.`,
  },
  "dsa-intermediate/project-practice-set": {
    hint: "Accumulate counts per pattern, divide for averages, and rank patterns by the share of attempts that needed the solution.",
    solution: `~~~python
from dataclasses import dataclass, field

@dataclass
class Attempt:
    problem: str
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False
    date: str = ""

def average_minutes_by_pattern(attempts):
    totals, counts = {}, {}
    for attempt in attempts:
        totals[attempt.pattern] = totals.get(attempt.pattern, 0) + attempt.minutes
        counts[attempt.pattern] = counts.get(attempt.pattern, 0) + 1
    return {
        pattern: round(totals[pattern] / counts[pattern], 1)
        for pattern in totals
    }

def weakest_pattern(attempts):
    totals, needed = {}, {}
    for attempt in attempts:
        totals[attempt.pattern] = totals.get(attempt.pattern, 0) + 1
        if attempt.needed_solution:
            needed[attempt.pattern] = needed.get(attempt.pattern, 0) + 1
    if not needed:
        return None
    return max(needed, key=lambda pattern: needed[pattern] / totals[pattern])

def review_queue(attempts):
    flagged = [a for a in attempts if a.needed_solution]
    return [a.problem for a in sorted(flagged, key=lambda a: a.date, reverse=True)]

attempts = [
    Attempt("Group Anagrams", "hashing", 21, True, date="2026-01-02"),
    Attempt("Minimum Window Substring", "sliding window", 34, False, True, "2026-01-05"),
    Attempt("Course Schedule", "graphs", 27, True, True, "2026-01-07"),
    Attempt("Daily Temperatures", "stack", 18, True, date="2026-01-08"),
]
print(average_minutes_by_pattern(attempts))
print(weakest_pattern(attempts))   # a pattern with a 100% help rate
print(review_queue(attempts))
~~~
All three reports are O(n) over the attempts. Weakest is ranked by the share needing help, not by raw count, so a pattern attempted once and failed once is not hidden by a pattern attempted ten times and failed three.`,
  },
};
