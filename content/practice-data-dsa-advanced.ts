import type { ExerciseHelpEntry } from "./practice-data";

/** Exercise help for DSA Advanced, keyed by lesson. */
export const dsaAdvancedHelp: Record<string, ExerciseHelpEntry> = {
  "dsa-advanced/backtracking": {
    hint: "Sort first so duplicate candidates sit together, skip a repeated value at the same depth, and pass i + 1 when each candidate may be used once. For partitions, check the substring before recursing.",
    solution: `~~~python
def combination_sum2(candidates, target):
    candidates.sort()
    result, path = [], []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            if candidates[i] > remaining:
                break
            path.append(candidates[i])
            backtrack(i + 1, remaining - candidates[i])
            path.pop()

    backtrack(0, target)
    return result

def partition(s):
    result, path = [], []

    def is_palindrome(left, right):
        while left < right:
            if s[left] != s[right]:
                return False
            left += 1
            right -= 1
        return True

    def backtrack(start):
        if start == len(s):
            result.append(path[:])
            return
        for end in range(start, len(s)):
            if is_palindrome(start, end):
                path.append(s[start:end + 1])
                backtrack(end + 1)
                path.pop()

    backtrack(0)
    return result

print(combination_sum2([10, 1, 2, 7, 6, 1, 5], 8))
# [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
print(partition("aab"))   # [['a', 'a', 'b'], ['aa', 'b']]
~~~
Both solutions prune before recursing: the sorted candidate list breaks on the first value that is too large, and the palindrome check rejects a split before any deeper call.`,
  },
  "dsa-advanced/greedy": {
    hint: "Merge sorts by start and extends the last range. Erasing overlaps sorts by end and counts the ranges that start before the last kept end.",
    solution: `~~~python
def merge_intervals(intervals):
    intervals = sorted(intervals)
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda pair: pair[1])
    removed = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            last_end = end
        else:
            removed += 1
    return removed

print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))
# [[1, 6], [8, 10], [15, 18]]
print(erase_overlap_intervals([[1, 2], [2, 3], [3, 4], [1, 3]]))   # 1
~~~
Merging needs start order because a later interval can extend the current range. Erasing needs end order because keeping the range that ends earliest is the greedy choice, exactly as in interval scheduling.`,
  },
  "dsa-advanced/dp-thinking": {
    hint: "Keep the last three values for tribonacci and rotate them. For Kadane, each step decides between extending the previous run and starting fresh at the current value.",
    solution: `~~~python
def tribonacci(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    first, second, third = 0, 1, 1
    for _ in range(3, n + 1):
        first, second, third = second, third, first + second + third
    return third

def max_subarray(nums):
    best = current = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best

print([tribonacci(n) for n in range(9)])              # [0, 1, 1, 2, 4, 7, 13, 24, 44]
print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6
print(max_subarray([-3, -1, -2]))                     # -1
~~~
The Kadane state is the best sum of a subarray that ends exactly at the current index. The answer is the maximum of that state over all positions, not the final value.`,
  },
  "dsa-advanced/dp-one-dimensional": {
    hint: "For a circle, either the first house or the last house is excluded, so take the better of two linear runs. For combinations, loop coins on the outside and capacities forwards.",
    solution: `~~~python
def rob_line(houses):
    take = skip = 0
    for value in houses:
        take, skip = skip + value, max(skip, take)
    return max(take, skip)

def rob_circle(houses):
    if len(houses) == 1:
        return houses[0]
    return max(rob_line(houses[:-1]), rob_line(houses[1:]))

def coin_change_ways(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for value in range(coin, amount + 1):
            dp[value] += dp[value - coin]
    return dp[amount]

print(rob_circle([2, 3, 2]))       # 3
print(rob_circle([1, 2, 3, 1]))    # 4
print(coin_change_ways([1, 2, 5], 5))   # 4
~~~
The two linear runs cover both possibilities: excluding the last house or excluding the first. The coin loop order is what makes 1 + 2 and 2 + 1 one combination instead of two.`,
  },
  "dsa-advanced/dp-two-dimensional": {
    hint: "For the triangle, start from the bottom row and update each entry with the smaller of the two children. For palindromes, reuse the two-ended table and count every true cell.",
    solution: `~~~python
def min_triangle_path(triangle):
    dp = triangle[-1][:]
    for row in range(len(triangle) - 2, -1, -1):
        for col in range(row + 1):
            dp[col] = triangle[row][col] + min(dp[col], dp[col + 1])
    return dp[0]

def count_palindromic_substrings(text):
    n = len(text)
    dp = [[False] * n for _ in range(n)]
    total = 0
    for end in range(n):
        for start in range(end + 1):
            if text[start] == text[end] and (end - start <= 2 or dp[start + 1][end - 1]):
                dp[start][end] = True
                total += 1
    return total

print(min_triangle_path([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]))   # 11
print(count_palindromic_substrings("aaa"))   # 6
print(count_palindromic_substrings("abc"))   # 3
~~~
The triangle version keeps one row because each entry only needs the two entries below it. The palindrome table is O(n²) time and space; every true cell is one palindromic substring.`,
  },
  "dsa-advanced/knapsack": {
    hint: "Turn the signed-target question into subset sum: the positive subset must equal (total + target) / 2. For unbounded knapsack, run the capacity loop forwards and try every item at each capacity.",
    solution: `~~~python
def target_sum(nums, target):
    total = sum(nums)
    if total < abs(target) or (total + target) % 2:
        return 0
    goal = (total + target) // 2
    if goal < 0:
        return 0
    dp = [0] * (goal + 1)
    dp[0] = 1
    for value in nums:
        for cap in range(goal, value - 1, -1):
            dp[cap] += dp[cap - value]
    return dp[goal]

def unbounded_knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for cap in range(1, capacity + 1):
        for weight, value in zip(weights, values):
            if weight <= cap:
                dp[cap] = max(dp[cap], dp[cap - weight] + value)
    return dp[capacity]

print(target_sum([1, 1, 1, 1, 1], 3))   # 5
print(target_sum([1], 2))               # 0
print(unbounded_knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))   # 9
~~~
The signed sum is a partition: if the positive numbers total P and the negatives total N, then P - N = target and P + N = total, so P = (total + target) / 2. The backwards capacity loop keeps each number usable once.`,
  },
  "dsa-advanced/lis-lcs": {
    hint: "A common substring ends at both indices, so keep a row of match lengths and track the maximum. A palindromic deletion count is the string length minus its longest palindromic subsequence, which is the LCS with the reversed string.",
    solution: `~~~python
def longest_common_substring(a, b):
    previous = [0] * (len(b) + 1)
    best = 0
    for i in range(1, len(a) + 1):
        current = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                current[j] = previous[j - 1] + 1
                best = max(best, current[j])
        previous = current
    return best

def lcs_length(a, b):
    previous = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        current = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                current[j] = previous[j - 1] + 1
            else:
                current[j] = max(previous[j], current[j - 1])
        previous = current
    return previous[-1]

def min_deletions_to_palindrome(text):
    return len(text) - lcs_length(text, text[::-1])

print(longest_common_substring("abcde", "abfde"))   # 2
print(min_deletions_to_palindrome("aebcbda"))       # 2
print(min_deletions_to_palindrome("abc"))           # 2
~~~
The substring version resets to zero on a mismatch because a contiguous run cannot skip characters. The deletion count keeps the longest palindromic subsequence, and everything else must go.`,
  },
  "dsa-advanced/tries": {
    hint: "Walk the trie while exactly one child exists and the current node is not a word end. For autocomplete, walk the prefix then collect words depth-first with children visited in sorted order.",
    solution: `~~~python
def build(words):
    root = {}
    for word in words:
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True
    return root

def longest_common_prefix(words):
    if not words:
        return ""
    root = build(words)
    prefix = []
    node = root
    while "#" not in node and len([key for key in node if key != "#"]) == 1:
        char = next(key for key in node if key != "#")
        prefix.append(char)
        node = node[char]
    return "".join(prefix)

def autocomplete(root, prefix, limit):
    node = root
    for char in prefix:
        node = node.get(char)
        if node is None:
            return []

    found = []

    def walk(current, text):
        if len(found) >= limit:
            return
        if "#" in current:
            found.append(text)
        for key in sorted(current):
            if key != "#":
                walk(current[key], text + key)
                if len(found) >= limit:
                    return

    walk(node, prefix)
    return found

root = build(["ape", "apple", "app", "bat"])
print(longest_common_prefix(["flower", "flow", "flight"]))   # fl
print(autocomplete(root, "ap", 2))   # ['ape', 'app']
~~~
The prefix stops at the first node with more than one child, because the words diverge there. Autocomplete visits children in sorted order, so the first results are alphabetical.`,
  },
  "dsa-advanced/union-find": {
    hint: "Create a parent entry for each land cell, then union it with the land cell below and to the right. For the redundant edge, return the first edge whose endpoints already share a root.",
    solution: `~~~python
def count_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    parent = {}

    def find(cell):
        while parent[cell] != cell:
            parent[cell] = parent[parent[cell]]
            cell = parent[cell]
        return cell

    def union(a, b):
        root_a, root_b = find(a), find(b)
        if root_a != root_b:
            parent[root_b] = root_a

    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == "1":
                parent[(row, col)] = (row, col)

    for row in range(rows):
        for col in range(cols):
            if grid[row][col] != "1":
                continue
            for dr, dc in ((1, 0), (0, 1)):
                nr, nc = row + dr, col + dc
                if nr < rows and nc < cols and grid[nr][nc] == "1":
                    union((row, col), (nr, nc))

    return len({find(cell) for cell in parent})

def redundant_connection(edges):
    parent = list(range(len(edges) + 1))

    def find(node):
        while parent[node] != node:
            parent[node] = parent[parent[node]]
            node = parent[node]
        return node

    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a == root_b:
            return [a, b]
        parent[root_b] = root_a
    return []

grid = [["1", "1", "0"], ["0", "1", "0"], ["1", "0", "1"]]
print(count_islands(grid))                              # 3
print(redundant_connection([[1, 2], [1, 3], [2, 3]]))   # [2, 3]
~~~
Counting roots at the end works because each union reduces the number of distinct roots by one. The redundant edge is the first one whose endpoints are already connected, which is exactly the edge that closes the cycle.`,
  },
  "dsa-advanced/dijkstra-and-topological": {
    hint: "Run Dijkstra from k and take the maximum distance; if any node is still infinite, return -1. For course completion, build an indegree array and run Kahn's algorithm.",
    solution: `~~~python
import heapq

def network_delay_time(times, n, k):
    graph = {node: [] for node in range(1, n + 1)}
    for source, target, weight in times:
        graph[source].append((target, weight))
    distances = {node: float("inf") for node in graph}
    distances[k] = 0
    heap = [(0, k)]
    while heap:
        distance, node = heapq.heappop(heap)
        if distance > distances[node]:
            continue
        for neighbour, weight in graph[node]:
            candidate = distance + weight
            if candidate < distances[neighbour]:
                distances[neighbour] = candidate
                heapq.heappush(heap, (candidate, neighbour))
    slowest = max(distances.values())
    return -1 if slowest == float("inf") else slowest

def can_finish(num_courses, prerequisites):
    graph = {course: [] for course in range(num_courses)}
    indegree = [0] * num_courses
    for course, prerequisite in prerequisites:
        graph[prerequisite].append(course)
        indegree[course] += 1
    queue = [course for course in range(num_courses) if indegree[course] == 0]
    seen = 0
    while queue:
        node = queue.pop()
        seen += 1
        for neighbour in graph[node]:
            indegree[neighbour] -= 1
            if indegree[neighbour] == 0:
                queue.append(neighbour)
    return seen == num_courses

print(network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2))   # 2
print(network_delay_time([[1, 2, 1]], 2, 2))                          # -1
print(can_finish(2, [(1, 0)]))                                        # True
print(can_finish(2, [(1, 0), (0, 1)]))                                # False
~~~
The delay is the largest shortest distance, because the signal arrives everywhere when the slowest node receives it. Kahn's emitted count is the cycle test: a graph with a cycle cannot finish every course.`,
  },
  "dsa-advanced/bit-manipulation": {
    hint: "Clear the lowest set bit once per counted bit. For the reversal, shift the result left and take the low bit of n thirty-two times.",
    solution: `~~~python
def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

def reverse_bits(n):
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result

print(hamming_weight(11))          # 3
print(hamming_weight(0))           # 0
print(reverse_bits(43261596))      # 964176192
~~~
The counting loop runs once per set bit and needs no width assumption. The reversal fixes the width at 32 because the problem defines the representation; without a fixed width the answer would depend on how many leading zeros you count.`,
  },
  "dsa-advanced/project-interview-set": {
    hint: "Accumulate minutes and counts per pattern, then divide. For the review queue, filter attempts that needed the solution and sort by minutes descending.",
    solution: `~~~python
def average_minutes_by_pattern(attempts):
    totals = {}
    for attempt in attempts:
        stats = totals.setdefault(attempt.pattern, [0, 0])
        stats[0] += attempt.minutes
        stats[1] += 1
    return {
        pattern: round(total / count, 1)
        for pattern, (total, count) in totals.items()
    }

def review_queue(attempts):
    flagged = [attempt for attempt in attempts if attempt.needed_solution]
    return [attempt.problem for attempt in sorted(flagged, key=lambda a: a.minutes, reverse=True)]

from dataclasses import dataclass

@dataclass
class Attempt:
    problem: int
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False

log = [
    Attempt(1, "backtracking", 28, True),
    Attempt(2, "backtracking", 41, True, True),
    Attempt(3, "greedy", 19, False),
    Attempt(4, "dp", 52, False, True),
]

print(average_minutes_by_pattern(log))
# {'backtracking': 34.5, 'greedy': 19.0, 'dp': 52.0}
print(review_queue(log))   # [4, 2]
~~~
The averages expose slow patterns, while the queue exposes problems that were only finished with help. Together they decide what to re-solve next.`,
  },
};
