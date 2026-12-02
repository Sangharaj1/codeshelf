import type { Course } from "@/lib/types";

export const dsaIntermediate: Course = {
  slug: "dsa-intermediate",
  title: "DSA Intermediate",
  glyph: "dsa",
  category: "Computer Science",
  level: "Intermediate",
  blurb:
    "Prefix sums, windows, monotonic stacks, linked lists, trees, heaps and graph traversal — the patterns behind most interview rounds.",
  description:
    "The second of three DSA levels. Build on the beginner course with prefix sums and difference arrays, deeper sliding windows, monotonic stacks and deques, linked lists, binary trees and search trees, heaps, graph representations and BFS/DFS. It closes with an 18-problem practice set covering the patterns interviewers expect at this level.",
  cheatSheetIntro:
    "Every pattern, template and complexity bound from DSA Intermediate on one printable page.",
  audience:
    "Learners who have finished DSA Beginner or already know arrays, strings, recursion, sorting and basic graph traversal, and are preparing for internship or entry-level coding rounds.",
  tags: ["algorithms", "interviews", "trees", "graphs", "python"],
  outcomes: [
    "Answer range and subarray questions with prefix sums and difference arrays",
    "Apply sliding window, monotonic stack and monotonic deque templates",
    "Manipulate linked lists, binary trees and binary search trees with confidence",
    "Use heaps for top-k, scheduling and k-way merging problems",
    "Model problems as graphs and choose BFS, DFS or topological order correctly",
    "Solve an 18-problem intermediate set and explain each solution's complexity",
  ],
  lessons: [
    {
      slug: "hashing-in-depth",
      title: "Hashing in depth",
      minutes: 20,
      summary: "Collisions, load factor, key design and the frequency patterns built on top.",
      content: `## Why this matters

Hash maps are the default answer to "have I seen this?" and they power caches, indexes, de-duplication and frequency counts. At interview level, the follow-up question is rarely "what is a dict" — it is "why is that average O(1), what happens when it is not, and how would you choose the key?". Understanding the mechanism lets you answer those without hand-waving, and lets you spot when a hash map is the wrong tool.

## What a hash table stores

A hash table is an array of buckets plus a hash function. The function turns a key into an integer, the integer selects a bucket, and the entry is stored there. When two keys select the same bucket you have a **collision**; the table resolves it by chaining entries in a list or by probing for the next free slot.

Python's \`dict\` and \`set\` use open addressing with a strong hash and resize before the table becomes too full. The **load factor** — entries divided by buckets — is kept low so that probes stay short. That is the real reason lookup is average O(1): the expected number of probes is bounded by a constant, not because hashing is magic.

~~~python
class ChainedMap:
    def __init__(self, buckets=8):
        self.buckets = [[] for _ in range(buckets)]

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for position, (existing, _) in enumerate(bucket):
            if existing == key:
                bucket[position] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key, default=None):
        for existing, value in self.buckets[self._index(key)]:
            if existing == key:
                return value
        return default

table = ChainedMap()
table.put("a", 1)
table.put("b", 2)
table.put("a", 3)
print(table.get("a"), table.get("b"), table.get("z"))   # 3 2 None
~~~

Real implementations do the same thing with better probing and resizing; the shape — hash, bucket, compare, resolve — is identical.

## Keys must be stable

A key has to produce the same hash for as long as it is in the table. That is why mutable objects are unhashable: if a list could be a key, appending to it after insertion would change its hash and make the entry unreachable in its old bucket. Tuples of immutable values are hashable; lists, dicts and sets are not.

~~~python
try:
    {[1, 2]: "list key"}
except TypeError as error:
    print(type(error).__name__)   # TypeError

print({("London", "UK"): 51.5}[("London", "UK")])   # 51.5
~~~

If you need a composite key, use a tuple. For grouping, a sorted tuple or a count tuple is usually the right choice.

## Frequency maps and grouping

The two workhorses are counting and grouping. \`dict.get(key, 0) + 1\` counts without a membership check; \`setdefault\` appends to a group without a branch. \`Counter\` wraps the counting case and adds \`most_common\`.

~~~python
from collections import Counter, defaultdict

text = "mississippi"
counts = Counter(text)
print(counts.most_common(2))        # [('s', 4), ('i', 4)]

groups = defaultdict(list)
for word in ["eat", "tea", "tan", "ate", "nat", "bat"]:
    groups[tuple(sorted(word))].append(word)
print(list(groups.values()))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
~~~

An anagram key can also be a 26-length count tuple. Sorting each word costs O(k log k) for a word of length k; counting costs O(k). For long words the count tuple wins, and it avoids relying on a particular alphabet only if you build it from characters.

## Set patterns beyond membership

A set turns "is this adjacent value present?" into a lookup. The longest-consecutive-sequence problem is the classic: only start counting from a value whose predecessor is absent, so each run is walked once.

~~~python
def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 not in values:
            length = 1
            while value + length in values:
                length += 1
            best = max(best, length)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))   # 4
print(longest_consecutive([]))                       # 0
~~~

Without the predecessor check, every value would walk its whole run and the algorithm would be O(n²) on a single long run.

## When a hash map is the wrong tool

- You need sorted order or range queries: use sorting, \`bisect\` or a tree.
- You need the k smallest keys repeatedly: a heap is better.
- The key is huge and you only need approximate membership: a Bloom filter trades certainty for space.
- Memory is tight and the key space is small and dense: an array indexed by the key is faster.

> Average O(1) comes from a good hash and a bounded load factor. Say that out loud in an interview and the follow-up about collisions answers itself.

## Common mistakes

- Using a list, dict or set as a dictionary key. Convert it to a tuple first.
- Adding or deleting keys while iterating over a dict. Python raises \`RuntimeError\`; iterate over \`list(counts)\`.
- Checking \`if key in counts\` and then indexing instead of using \`get\`. The two-step version is noisier and unsafe under concurrency.
- Assuming dictionary order is sorted. It is insertion order, guaranteed since Python 3.7, not value order.

## What to notice

- Average O(1) depends on a good hash and a low load factor; if every key collides, lookup degrades to O(n).
- Keys must be immutable because their hash must not change while they are stored.
- Choosing the key is the design decision: sorted tuple or count tuple for anagrams, the value itself for membership, a prefix sum for subarray counting.

## Interview corner

### Why is a hash lookup average O(1) but worst-case O(n)?

:::answer
With a good hash and a bounded load factor, each key maps to a bucket containing a constant expected number of entries, so the probe cost is constant on average. If the hash is bad or an adversary forces collisions, every key lands in one bucket and the lookup scans all n entries. Real implementations resize to keep the load factor low, which makes the bad case rare but not impossible.
:::

### How would you choose a key to group anagrams?

:::answer
Either sort the word and use the sorted tuple, which costs O(k log k) per word of length k, or count characters into a fixed tuple, which costs O(k). Both make all anagrams share a key. The sort is simpler and works for arbitrary Unicode; the count tuple is faster and makes the alphabet assumption explicit.
:::

### What is the difference between a dict and a set for "seen" tracking?

:::answer
A set stores keys only and uses less memory per item; a dict stores key-value pairs and is right when you need to remember something about each key, such as an index or a count. Both are hash tables with average O(1) membership, and both require hashable keys.
:::

## Exercise

Write \`group_anagrams(words)\` that groups words that are anagrams of each other, and \`longest_consecutive(nums)\` that returns the length of the longest run of consecutive integers in O(n). Then explain why the consecutive-run solution would be O(n²) without the predecessor check.

## Further reading

- [Python docs: dict](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
- [Python docs: collections](https://docs.python.org/3/library/collections.html)
- [Python docs: hash](https://docs.python.org/3/library/functions.html#hash)`,
    },
    {
      slug: "prefix-sums",
      title: "Prefix sums and difference arrays",
      minutes: 20,
      summary: "Answer range queries in O(1) and count subarrays in one pass.",
      content: `## Why this matters

"Sum of this range", "how many subarrays add up to k", "apply these range updates" — these are not array scans once you precompute prefix sums. The technique is small enough to write from memory and powerful enough to replace a nested loop in a large family of interview questions. It also works with negative numbers, where a sliding window does not.

## The prefix array

Define \`prefix[i]\` as the sum of the first i elements, with \`prefix[0] = 0\`. Then the sum of \`nums[left:right + 1]\` is \`prefix[right + 1] - prefix[left]\`. Building takes one pass, and every later range query is constant time.

~~~python
def build_prefix(nums):
    prefix = [0] * (len(nums) + 1)
    for index, value in enumerate(nums):
        prefix[index + 1] = prefix[index] + value
    return prefix

def range_sum(prefix, left, right):
    return prefix[right + 1] - prefix[left]

nums = [3, 1, 4, 1, 5]
prefix = build_prefix(nums)
print(prefix)                 # [0, 3, 4, 8, 9, 14]
print(range_sum(prefix, 1, 3))  # 6
print(range_sum(prefix, 0, 4))  # 14
~~~

The leading zero is not decoration. It removes a special case for ranges that start at index 0, which is exactly where off-by-one bugs live.

## Counting subarrays that sum to k

A subarray sum is a difference of two prefix sums: \`prefix[j] - prefix[i] = k\`. Rearranged, \`prefix[i] = prefix[j] - k\`. So while scanning, keep a dictionary counting how many earlier prefixes had each value; for each new prefix, add the count of \`running - k\`.

~~~python
def subarray_sum(nums, k):
    counts = {0: 1}
    running = total = 0
    for value in nums:
        running += value
        total += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return total

print(subarray_sum([1, 1, 1], 2))    # 2
print(subarray_sum([1, -1, 0], 0))   # 3
print(subarray_sum([], 0))           # 0
~~~

This is O(n) time and O(n) space, and it handles negative numbers because the prefix values are exact. A sliding window cannot: shrinking a window when the sum is too large assumes adding more elements only increases the sum.

## Two dimensions

The same idea works on a grid. \`prefix[r][c]\` is the sum of the rectangle from \`(0, 0)\` to \`(r - 1, c - 1)\`. Include and exclude rectangles to get any sub-rectangle in O(1):

~~~python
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

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
prefix = build_2d(grid)
print(rect_sum(prefix, 0, 0, 1, 1))   # 12
print(rect_sum(prefix, 1, 1, 2, 2))   # 28
~~~

The four terms are inclusion–exclusion: whole rectangle, minus the strip above, minus the strip to the left, plus the corner subtracted twice.

## Difference arrays for range updates

The inverse trick: when many updates add a value to a range, store the change at the start and its negation after the end. A final prefix pass turns the difference array into the actual values. Each update is O(1), and the whole array is materialised in O(n).

~~~python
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

print(range_add(6, [(1, 3, 5), (2, 5, 2)]))
# [0, 5, 7, 7, 2, 2]
~~~

With m updates and n positions, the naive version is O(nm); the difference array is O(n + m).

## Common mistakes

- Forgetting the leading zero in the prefix array, then special-casing ranges that start at 0 and getting one of them wrong.
- Using \`prefix[right] - prefix[left]\` instead of \`prefix[right + 1] - prefix[left]\`. The first omits the right endpoint.
- Reaching for a sliding window when the values can be negative. Prefix sums are the correct tool for "subarray sum equals k".
- Mixing 1-indexed prefix positions with 0-indexed input positions in the 2D version.

## What to notice

- \`prefix[i]\` is the sum of the first i elements, so a range sum is \`prefix[right + 1] - prefix[left]\`.
- Counting subarrays that sum to k turns the equation into a lookup for \`running - k\` in a map of earlier prefix counts.
- A difference array makes a range update O(1) and reconstructs the result with one prefix pass.

## Interview corner

### Why does the prefix-sum subarray count work with negative numbers while a sliding window does not?

:::answer
Prefix sums compare exact running totals: any subarray ending at j with sum k has a start prefix equal to running - k, whatever the signs. A sliding window shrinks when the sum is too large, which assumes that removing elements makes the sum smaller. With negative values that assumption fails, so the window can skip a valid answer.
:::

### How do you answer a sub-rectangle sum query in O(1)?

:::answer
Build a 2D prefix where each cell stores the sum of everything above and to its left, then use inclusion–exclusion: total rectangle minus the strip above minus the strip to the left plus the corner counted twice. The build is O(rows × cols) and each query is four lookups.
:::

### When is a difference array better than updating the array directly?

:::answer
When there are many range updates and few final reads. Each update becomes two point changes in the difference array, O(1) instead of O(length of range), and one prefix pass at the end produces the final values. Direct updates win when reads are interleaved with writes and must see the current state immediately.
:::

## Exercise

Given an array of integers and an integer k, return the number of contiguous subarrays whose sum equals k. Then write \`range_add\` and use it to apply overlapping salary adjustments. Finally, build a 2D prefix table and answer three rectangle-sum queries on a 4×4 grid.

## Further reading

- [Python docs: list](https://docs.python.org/3/library/stdtypes.html#list)
- [Python docs: itertools.accumulate](https://docs.python.org/3/library/itertools.html#itertools.accumulate)
- [Python docs: collections](https://docs.python.org/3/library/collections.html)`,
    },
    {
      slug: "sliding-window",
      title: "Sliding windows in depth",
      minutes: 22,
      summary: "Variable windows, minimum windows and counting subarrays with at most k.",
      content: `## Why this matters

A huge share of substring and subarray questions ask for a longest, shortest or counted contiguous range. The sliding window turns the obvious O(n²) enumeration into O(n) by never moving the left edge backwards. The template is short, but the details — when to shrink, when to record the answer, what to store in the window — decide whether it is correct.

## The variable-window template

Grow the window with \`right\`. While the window is invalid, shrink it with \`left\`. Record the answer at the point where the window is valid. Each index enters and leaves at most once, so the total work is O(n).

~~~python
def longest_at_most_k_distinct(text, k):
    counts = {}
    left = best = 0
    for right, char in enumerate(text):
        counts[char] = counts.get(char, 0) + 1
        while len(counts) > k:
            counts[text[left]] -= 1
            if counts[text[left]] == 0:
                del counts[text[left]]
            left += 1
        best = max(best, right - left + 1)
    return best

print(longest_at_most_k_distinct("eceba", 2))   # 3
print(longest_at_most_k_distinct("aa", 1))      # 2
print(longest_at_most_k_distinct("abc", 0))     # 0
~~~

The \`while\` matters. One new character can push several old characters out of the allowed distinct count, so a single \`if\` is not enough. Deleting zero counts keeps \`len(counts)\` equal to the number of distinct characters.

## Minimum windows

For "smallest window containing everything", the validity condition is a multiset containment. Maintain how many required characters are still missing; expand until nothing is missing, then shrink while recording the best window.

~~~python
from collections import Counter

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

print(min_window("ADOBECODEBANC", "ABC"))   # BANC
print(min_window("a", "aa"))                # ""
~~~

\`need\` can go negative for characters that appear more often than required. A positive value means the window still owes that character; a negative value means it has a surplus, which is fine.

## Fixed windows and permutations

When the window length is fixed, slide one step: add the incoming element, remove the outgoing one, compare. Comparing two Counters directly is O(alphabet), which is constant for a fixed character set.

~~~python
from collections import Counter

def contains_permutation(text, pattern):
    size = len(pattern)
    if size > len(text):
        return False
    need = Counter(pattern)
    counts = Counter(text[:size])
    if counts == need:
        return True
    for right in range(size, len(text)):
        counts[text[right]] += 1
        outgoing = text[right - size]
        counts[outgoing] -= 1
        if counts[outgoing] == 0:
            del counts[outgoing]
        if counts == need:
            return True
    return False

print(contains_permutation("eidbaooo", "ab"))   # True
print(contains_permutation("eidboaoo", "ab"))   # False
~~~

## Counting subarrays with at most k

"Exactly k" is usually harder than "at most k". For non-negative arrays, count windows with at most k and subtract the count with at most k − 1. The difference is exactly the windows with k occurrences, because every window in the first set is in the second unless it has exactly k.

~~~python
def at_most(nums, k):
    left = total = 0
    for right in range(len(nums)):
        k -= nums[right]
        while k < 0:
            k += nums[left]
            left += 1
        total += right - left + 1
    return total

def exactly(nums, k):
    return at_most(nums, k) - at_most(nums, k - 1)

print(at_most([1, 0, 1, 0, 1], 2))   # 14
print(exactly([1, 0, 1, 0, 1], 2))   # 4
~~~

The count \`right - left + 1\` is the number of valid subarrays ending at \`right\`. That is the key line: it counts all starts at once instead of enumerating them.

## When a window is invalid

Sliding windows assume monotonicity: adding an element cannot make an invalid window valid again, and removing one cannot make a valid window invalid. With negative numbers, "sum at most k" breaks that assumption. Use prefix sums instead. Similarly, "longest subarray with sum exactly k" is a prefix-map problem, not a window problem.

> Write the invariant first: "the window [left, right] is the longest valid window ending at right". Every line of the template then has an obvious job.

## Common mistakes

- Using \`if\` instead of \`while\` when shrinking. Several elements may need to leave before the window is valid.
- Recording the answer before shrinking, when the window at that moment is still invalid.
- Forgetting to delete zero counts, so \`len(counts)\` overstates the distinct characters.
- Applying a window to negative numbers or to "exactly k" sums without checking monotonicity.

## What to notice

- Every index enters and leaves the window once, which is why the template is O(n) despite the inner \`while\`.
- The answer is recorded only after the window becomes valid, and \`right - left + 1\` counts all valid starts ending at \`right\`.
- Counting "exactly k" as "at most k" minus "at most k − 1" works only when the values are non-negative.

## Interview corner

### How do you decide what to store in the window state?

:::answer
Store exactly what the validity condition needs: a frequency map for distinct-character limits, a running sum for sum limits, or a count of missing characters for containment. If checking validity would require scanning the window, the state is wrong — the check must be O(1).
:::

### Why is the inner while loop not making the algorithm O(n²)?

:::answer
The left pointer only moves forward and never resets, so across the whole run it advances at most n times. The inner loop's total work is therefore O(n), even though a single outer iteration may shrink many times. This is the standard amortised argument for two-pointer algorithms.
:::

### When would you use binary search on the window length instead of a sliding window?

:::answer
When validity is monotonic in the length but not maintainable incrementally — for example "is there a subarray of length at least L with average at least k". You binary search the answer and check each candidate with prefix sums. A sliding window is better when the state can be updated in O(1) as the window moves.
:::

## Exercise

Write \`longest_substring_without_repeats(text)\`, then \`min_window(source, target)\`, then \`subarrays_with_sum_at_most(nums, limit)\` that counts subarrays of non-negative integers with sum at most the limit. State the complexity of each and test each on empty input.

## Further reading

- [Python docs: collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
- [Python docs: dict](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "stacks-in-depth",
      title: "Monotonic stacks and parsing",
      minutes: 22,
      summary: "Min stacks, next-greater patterns, histogram rectangles and expression parsing.",
      content: `## Why this matters

A stack is the right model whenever the most recent unfinished thing is the next thing to process: brackets, function calls, undo history, expression evaluation. At intermediate level the important variant is the **monotonic stack**, which answers next-greater and largest-rectangle questions in one pass. The same template appears in stock-span, temperature and histogram problems, so learning it once pays several times.

## The stack as an invariant carrier

A plain stack supports push and pop at one end in O(1). The useful part is what you keep on it. A **min stack** stores the running minimum alongside each value so \`get_min\` is O(1) rather than a scan.

~~~python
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

    def top(self):
        return self.items[-1]

    def get_min(self):
        return self.mins[-1]

stack = MinStack()
for value in (5, 2, 7, 1):
    stack.push(value)
print(stack.get_min())   # 1
stack.pop()
print(stack.get_min())   # 2
print(stack.top())       # 7
~~~

The second stack duplicates the minimum at each depth, so popping restores the previous minimum automatically. The alternative — storing a single minimum — breaks when the minimum itself is popped.

## Next greater element

Keep a stack of indices whose answer is still unknown, in decreasing order of value. When a new value is larger than the value at the top, it is the answer for that index; pop and repeat. Each index is pushed and popped once, so the pass is O(n).

~~~python
def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []
    for day, temp in enumerate(temps):
        while stack and temps[stack[-1]] < temp:
            previous = stack.pop()
            answer[previous] = day - previous
        stack.append(day)
    return answer

print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))
# [1, 1, 4, 2, 1, 1, 0, 0]
~~~

Store indices, not values, whenever the answer needs a distance or a position. The stack's values stay decreasing, which is the invariant that makes the \`while\` correct.

## Largest rectangle in a histogram

Here the stack is increasing and each popped bar knows how far it can extend: from the position of the bar below it on the stack to the current index. A sentinel height of 0 at the end flushes everything.

~~~python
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

print(largest_rectangle([2, 1, 5, 6, 2, 3]))   # 10
print(largest_rectangle([2, 4]))                 # 4
print(largest_rectangle([]))                     # 0
~~~

The \`start\` variable is what makes the merged bar correct: a shorter bar inherits the earliest position of the taller bars it replaces.

## Parsing with a stack

Expression evaluation and nested structures use the stack directly. For reverse Polish notation, push operands and pop two for each operator; the order matters for subtraction and division.

~~~python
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

print(eval_rpn(["2", "1", "+", "3", "*"]))          # 9
print(eval_rpn(["4", "13", "5", "/", "+"]))        # 6
print(eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]))
# 22
~~~

The division uses \`int(left / right)\`, which truncates towards zero as the problem requires; Python's \`//\` floors towards negative infinity and would give a different answer for negatives.

## Common mistakes

- Popping without checking that the stack is non-empty. Guard with \`while stack and ...\`.
- Storing values when the answer needs indices, then being unable to compute distances.
- Using \`<\` versus \`<=\` carelessly with duplicate heights. Strict comparison keeps equal bars separate and still gives the correct rectangle; be consistent.
- Forgetting the final flush. Without the sentinel or a cleanup loop, bars still on the stack at the end never contribute.

## What to notice

- A monotonic stack keeps its values ordered so each index is pushed and popped at most once, giving O(n) instead of a nested scan.
- Storing indices rather than values is what lets you compute distances and widths.
- The min stack works because it stores the minimum for every depth, so a pop restores the previous state.

## Interview corner

### Why does the monotonic stack solve next-greater in O(n)?

:::answer
Each index is pushed once and popped at most once, and every pop resolves exactly one index's answer. The inner while loop therefore performs at most n pops across the entire run, so the total work is linear even though the loop is nested.
:::

### How does the histogram stack know a bar's width?

:::answer
When a bar is popped, the current index is the first position to its right with a smaller height, and the new top of the stack is the nearest smaller bar to its left. The width is the distance between those boundaries. Bars still on the stack at the end are flushed by a sentinel height of zero.
:::

### When is a stack the wrong structure?

:::answer
When you need first-in-first-out order (a queue), random access by key (a hash map), or the smallest element repeatedly (a heap). A stack only gives fast access to the most recent item, which is why it models nesting and undo rather than scheduling.
:::

## Exercise

Implement \`MinStack\`, then \`daily_temperatures\`, then \`largest_rectangle\`. Finally, write \`eval_rpn\` and test it on an expression that includes negative intermediate values, explaining why \`int(a / b)\` and \`a // b\` differ there.

## Further reading

- [Python tutorial: Using lists as stacks](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)
- [Python docs: list methods](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "queues-and-deques",
      title: "Queues, deques and monotonic queues",
      minutes: 20,
      summary: "FIFO costs, circular buffers and the sliding-window maximum.",
      content: `## Why this matters

Queues model fairness and arrival order: print jobs, request buffers, task schedulers and breadth-first search. The implementation detail that matters is cost. A Python list used as a queue is O(n) per removal, which quietly turns an O(n) traversal into O(n²). \`collections.deque\` fixes that, and its ability to pop from both ends enables the monotonic queue, the standard O(n) solution to sliding-window maximum.

## List versus deque

\`list.append\` is O(1) amortised and \`list.pop()\` is O(1), so a list is a fine stack. \`list.pop(0)\` shifts every remaining element, so it is O(n). A deque is a doubly linked list of blocks with O(1) append and popleft, plus O(1) access at both ends.

~~~python
from collections import deque
import time

queue = deque(["a", "b"])
queue.append("c")
print(queue.popleft())   # a
print(list(queue))       # ['b', 'c']

start = time.perf_counter()
for _ in range(20_000):
    queue.append(1)
    queue.popleft()
print(f"deque: {(time.perf_counter() - start) * 1000:.1f} ms")
~~~

Indexing the middle of a deque is O(n), so it is not a general-purpose list replacement. Use it for the ends.

## A circular queue by hand

A fixed-capacity queue can be an array plus a head index and a size. The write position wraps with modulo, and no elements move. This is how ring buffers and bounded producer–consumer queues are built.

~~~python
class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.head = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == len(self.data):
            return False
        position = (self.head + self.size) % len(self.data)
        self.data[position] = value
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None
        value = self.data[self.head]
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return value

q = CircularQueue(3)
for value in (1, 2, 3):
    q.enqueue(value)
print(q.enqueue(4))                # False
print(q.dequeue(), q.dequeue())    # 1 2
q.enqueue(4)
print(q.dequeue(), q.dequeue())    # 3 4
~~~

## Sliding-window maximum

The naive maximum of every window is O(nk). A monotonic deque keeps candidate indices in decreasing value order: remove smaller values from the back because they can never be the maximum while the new value is present, and remove indices that have fallen out of the window from the front.

~~~python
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

print(window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3))
# [3, 3, 5, 5, 6, 7]
print(window_maximum([1], 1))   # [1]
~~~

Each index is appended once and removed once, so the total is O(n) and the extra space is O(k).

## Level-order traversal

BFS uses a queue and processes one level at a time by taking \`len(queue)\` before the inner loop. That snapshot is what separates levels; iterating until the queue is empty gives a flat order instead.

~~~python
from collections import deque

def level_sizes(root):
    if root is None:
        return []
    queue = deque([root])
    sizes = []
    while queue:
        sizes.append(len(queue))
        for _ in range(len(queue)):
            node = queue.popleft()
            if "left" in node:
                queue.append(node["left"])
            if "right" in node:
                queue.append(node["right"])
    return sizes

tree = {"left": {"left": {}}, "right": {}}
print(level_sizes(tree))   # [1, 2, 1]
~~~

## Common mistakes

- Using \`list.pop(0)\` as a queue. Each removal shifts the rest of the list, making the loop quadratic.
- Forgetting to evict out-of-window indices, so the deque reports a maximum from outside the window.
- Comparing \`queue[0] < index - k + 1\` when the window is inclusive; write the condition in terms of the smallest valid index and test it.
- Mutating a deque while iterating over it, which skips or repeats items.

## What to notice

- \`deque.popleft()\` is O(1) while \`list.pop(0)\` is O(n), which is the difference between linear and quadratic BFS.
- A monotonic deque keeps candidates in decreasing order, so the front is always the current window's maximum.
- Taking \`len(queue)\` before processing a level is what makes BFS level-aware.

## Interview corner

### Why not use a heap for the sliding-window maximum?

:::answer
A heap gives the maximum in O(log k), so n windows cost O(n log k), and lazy deletion of out-of-window indices adds bookkeeping. A monotonic deque gives O(1) amortised per step and O(n) overall because it only keeps candidates that could still become the maximum.
:::

### How do you implement a queue with two stacks?

:::answer
Push onto an input stack. To dequeue, if the output stack is empty, pop everything from input onto output (which reverses the order), then pop from output. Each element moves at most twice, so the amortised cost per operation is O(1).
:::

### What does a circular buffer buy you over a growing deque?

:::answer
Fixed memory and no allocation after construction, which matters in embedded systems, audio buffers and bounded queues. The cost is that the capacity is fixed and a full enqueue must either fail or overwrite the oldest entry, so the policy has to be explicit.
:::

## Exercise

Implement \`window_maximum(nums, k)\` and verify it against a brute-force version on random arrays. Then implement a circular queue of capacity 4 and show what happens on the fifth enqueue, and finally write a BFS that returns the nodes level by level.

## Further reading

- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python docs: queue](https://docs.python.org/3/library/queue.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "linked-lists",
      title: "Linked lists and pointer patterns",
      minutes: 24,
      summary: "Reversal, merging, fast and slow pointers, and the dummy-node trick.",
      content: `## Why this matters

Linked lists are the smallest data structure where pointer discipline matters. Interviewers use them to see whether you save the next pointer before rewiring, whether you handle the empty list, and whether you can reason about a two-pointer gap. The same techniques build LRU caches, free lists and adjacency lists, so the practice transfers even in languages where arrays dominate day-to-day work.

## Nodes and traversal

A singly linked list node holds a value and a reference to the next node. The list itself is just a reference to the head. Traversal is O(n) and uses O(1) extra space; indexing is O(n), which is the trade against an array's O(1) index.

~~~python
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

def length(head):
    count = 0
    while head:
        count += 1
        head = head.next
    return count

head = build([1, 2, 3])
print(to_list(head))   # [1, 2, 3]
print(length(head))    # 3
print(to_list(None))   # []
~~~

## Reversing a list

Reversal rewires each \`next\` to point backwards. The one rule that prevents losing the rest of the list: save \`head.next\` before overwriting it. Three pointers — previous, current, next — are enough.

~~~python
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

print(to_list(reverse(build([1, 2, 3, 4]))))   # [4, 3, 2, 1]
print(to_list(reverse(None)))                  # []
~~~

Reversal is O(n) time and O(1) space. A recursive version is shorter but uses O(n) stack space.

## Merging two sorted lists

A dummy node removes the special case for the first element. Keep a tail pointer, attach the smaller front node, and advance that list. When one list runs out, attach the remainder in one step rather than looping.

~~~python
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

print(to_list(merge(build([1, 3, 5]), build([2, 4, 6]))))
# [1, 2, 3, 4, 5, 6]
~~~

Using \`<=\` rather than \`<\` keeps the merge stable.

## Fast and slow pointers

Two pointers moving at different speeds find the middle and detect cycles without knowing the length. For a cycle, the fast pointer eventually laps the slow one; if it reaches the end, there is no cycle.

~~~python
class ListNode:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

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

values = [ListNode(n) for n in (1, 2, 3, 4, 5)]
for current, following in zip(values, values[1:]):
    current.next = following
print(middle(values[0]))    # 3
print(has_cycle(values[0]))  # False
values[-1].next = values[1]
print(has_cycle(values[0]))  # True
~~~

Use \`is\`, not \`==\`, to compare nodes: you are detecting the same object, not equal values.

## Removing the nth node from the end

With a dummy node, advance the fast pointer n + 1 steps, then move both until fast falls off the end. Slow then sits just before the node to delete, which handles the head case without a branch.

~~~python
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

print(to_list(remove_nth(build([1, 2, 3, 4, 5]), 2)))   # [1, 2, 3, 5]
print(to_list(remove_nth(build([1]), 1)))                # []
~~~

## Common mistakes

- Overwriting \`head.next\` before saving the old next pointer, which loses the rest of the list.
- Forgetting the dummy node, then writing a separate branch for removing the head.
- Using \`==\` instead of \`is\` for cycle detection between nodes.
- Assuming a linked list has O(1) indexing. Only the ends are cheap; reaching the middle is O(n).

## What to notice

- Reversal is three pointers and one saved next reference; losing that reference loses the list.
- A dummy node turns head insertion and deletion into the same code path as the middle.
- Fast and slow pointers find the middle and detect cycles in O(n) time and O(1) space.

## Interview corner

### How does Floyd's cycle detection work?

:::answer
Slow moves one node per step and fast moves two. If there is a cycle, both eventually enter it and the fast pointer gains one position per step on the slow one, so they meet. If there is no cycle, fast reaches the end first and the loop stops. The meeting point can also be used to find the cycle's start.
:::

### Why use a dummy node when deleting?

:::answer
It gives every node, including the head, a predecessor. Without it, deleting the head needs a separate branch and the pointer updates differ. With it, the deletion is always \`previous.next = previous.next.next\`, and returning \`dummy.next\` handles the empty result.
:::

### When is an array better than a linked list?

:::answer
When you need index access, cache locality or iteration speed. Arrays win most of the time in practice because contiguous memory is fast. Linked lists win when you already hold a node reference and need O(1) insertion or deletion, as in an LRU cache's move-to-front operation.
:::

## Exercise

Implement \`reverse\`, \`merge\`, \`middle\`, \`has_cycle\` and \`remove_nth\` in one file with tests for empty lists, single nodes and duplicates. Then add a function \`is_palindrome(head)\` that uses fast/slow pointers plus reversal of the second half in O(1) extra space.

## Further reading

- [Python docs: classes](https://docs.python.org/3/tutorial/classes.html)
- [Python docs: data model](https://docs.python.org/3/reference/datamodel.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "binary-trees",
      title: "Binary trees and traversals",
      minutes: 24,
      summary: "Recursive and iterative traversals, level order, height and diameter.",
      content: `## Why this matters

Trees model hierarchies everywhere: the DOM, a file system, an expression, an org chart. Traversal is the loop you write on top of that model, and interviews use trees to test recursion, iteration with an explicit stack, and whether you can keep state across a subtree. The diameter and balance problems in particular separate people who memorise a traversal from people who understand what a recursive call should return.

## A node and the three orders

A binary tree node holds a value and two children. The three depth-first orders differ only in when the node is visited relative to its subtrees: pre-order before, in-order between, post-order after. All are O(n) time and O(height) stack space.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def preorder(node, out=None):
    out = [] if out is None else out
    if node:
        out.append(node.value)
        preorder(node.left, out)
        preorder(node.right, out)
    return out

def inorder(node, out=None):
    out = [] if out is None else out
    if node:
        inorder(node.left, out)
        out.append(node.value)
        inorder(node.right, out)
    return out

def postorder(node, out=None):
    out = [] if out is None else out
    if node:
        postorder(node.left, out)
        postorder(node.right, out)
        out.append(node.value)
    return out

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))
print(preorder(root))    # [4, 2, 1, 3, 6, 5, 7]
print(inorder(root))     # [1, 2, 3, 4, 5, 6, 7]
print(postorder(root))   # [1, 3, 2, 5, 7, 6, 4]
~~~

Mutable default arguments are a classic Python bug. The \`out=None\` pattern avoids sharing one list between calls.

## Traversal without recursion

An explicit stack replaces the call stack. For in-order, push every left descendant, pop and visit, then move to the right child. This is the version to write when the tree may be deep enough to overflow recursion.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def inorder_iterative(root):
    out = []
    stack = []
    node = root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        out.append(node.value)
        node = node.right
    return out

root = Node(4, Node(2, Node(1), Node(3)), Node(6))
print(inorder_iterative(root))   # [1, 2, 3, 4, 6]
~~~

## Level order

Breadth-first traversal uses a queue and processes one level per outer iteration. Snapshot \`len(queue)\` before the inner loop; that is what keeps the levels separate.

~~~python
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

root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(level_order(root))   # [[1], [2, 3], [4, 5]]
~~~

## Height, diameter and balance

Height is the number of edges on the longest path down from a node. A post-order function can return the height while updating a separate best value for the diameter — the longest path between any two nodes, which may not pass through the root.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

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

root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(height(root))     # 2
print(diameter(root))   # 3
~~~

The diameter update uses \`left + right\`, the number of edges through the current node. Returning \`1 + max(left, right)\` gives the parent the height it needs. Mixing those two return values is the usual bug.

A tree is height-balanced when, at every node, the two subtree heights differ by at most one. The same post-order walk can return height and a boolean, or return -1 as a failure sentinel.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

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

print(is_balanced(Node(1, Node(2), Node(3))))                    # True
print(is_balanced(Node(1, Node(2, Node(3, Node(4))))))           # False
~~~

## Common mistakes

- Using a mutable list as a default argument, so results leak between calls.
- Confusing depth (distance from the root) with height (longest path to a leaf).
- Updating the diameter with \`1 + left + right\` instead of \`left + right\` when heights count edges.
- Forgetting the \`None\` base case, which turns every leaf into an error.

## What to notice

- The three depth-first orders are the same recursion with the visit in a different position; all are O(n).
- An explicit stack replaces recursion when depth may exceed the recursion limit.
- A post-order function can return one value to its parent while updating a separate global answer, which is how diameter and balance are computed in one pass.

## Interview corner

### How would you find the lowest common ancestor of two nodes in a binary tree?

:::answer
Recurse into both subtrees. If one side returns a match and the other returns a match, the current node is the ancestor. If only one side returns a match, propagate it upward. A node that equals either target counts as a match. The cost is O(n) time and O(height) stack space.
:::

### Why is level order useful beyond printing?

:::answer
It gives distance from the root in unweighted terms, which is why it underlies minimum-depth, right-side view, zig-zag traversal and connecting siblings. Any question phrased in levels is a queue problem rather than a recursion problem.
:::

### What is the difference between a balanced and a complete binary tree?

:::answer
Balanced limits the height difference between sibling subtrees, usually to one, which keeps operations logarithmic. Complete fills every level except possibly the last, and fills the last from left to right, which is what lets a heap be stored in an array without gaps. A tree can be complete but unbalanced in value, or balanced but sparse.
:::

## Exercise

Write \`level_order\`, \`height\`, \`diameter\` and \`is_balanced\` for the same tree. Then write \`right_side_view(root)\` returning the last value of each level, and explain why it needs a queue rather than recursion.

## Further reading

- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python docs: classes](https://docs.python.org/3/tutorial/classes.html)
- [Python docs: sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit)`,
    },
    {
      slug: "binary-search-trees",
      title: "Binary search trees",
      minutes: 22,
      summary: "Ordered search, validation with bounds, kth smallest and deletion.",
      content: `## Why this matters

A binary search tree keeps data ordered while supporting search, insertion and deletion in O(height). That combination is why databases, file systems and ordered maps use tree variants. Interview questions focus on the property itself: validating a tree, finding the kth smallest value, and inserting or deleting without breaking the order. The pitfalls are subtle, which is exactly why they get asked.

## The ordering property

For every node, all values in its left subtree are smaller and all values in its right subtree are larger. The property applies to whole subtrees, not just to the immediate children — the distinction that breaks naive validation.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def search(root, target):
    while root:
        if target == root.value:
            return True
        root = root.left if target < root.value else root.right
    return False

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root

root = Node(4)
for value in (2, 6, 1, 3, 5, 7):
    insert(root, value)
print(search(root, 5))   # True
print(search(root, 8))   # False
~~~

Search is iterative and O(height). Insertion is recursive here for readability; it is also O(height) plus O(height) stack.

## Validation needs bounds

Checking only \`left.value < node.value < right.value\` accepts invalid trees. A node deep in the right subtree can still be smaller than an ancestor. Carry an allowed interval down the tree instead.

~~~python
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

valid = Node(2, Node(1), Node(3))
invalid = Node(5, Node(1), Node(4, Node(3), Node(6)))
print(is_bst(valid))     # True
print(is_bst(invalid))   # False
~~~

Duplicate handling is a design decision. The strict comparisons above reject duplicates; use \`<=\` and \`>=\` on the appropriate side if duplicates are allowed, and document the choice.

## The kth smallest value

An in-order traversal of a BST is sorted, so the kth node visited is the kth smallest. Stop as soon as the counter reaches zero instead of building the whole list.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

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

root = Node(5, Node(3, Node(2), Node(4)), Node(8, Node(6), Node(9)))
print(kth_smallest(root, 1))   # 2
print(kth_smallest(root, 4))   # 5
print(kth_smallest(root, 9))   # None
~~~

A follow-up often asks for O(1) space. Morris traversal temporarily threads the tree and removes the threads afterwards; mention it rather than pretending the stack version is constant space.

## Deletion

Three cases. A leaf is removed directly. A node with one child is replaced by that child. A node with two children is replaced by its in-order successor (the smallest value in the right subtree), and that successor is then deleted from the right subtree.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root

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

def inorder(node, out=None):
    out = [] if out is None else out
    if node:
        inorder(node.left, out)
        out.append(node.value)
        inorder(node.right, out)
    return out

root = None
for value in (5, 3, 8, 2, 4, 7, 9):
    root = insert(root, value)
root = delete(root, 5)
print(inorder(root))   # [2, 3, 4, 7, 8, 9]
~~~

## Keeping the tree short

A BST built from sorted data degenerates into a linked list, and every operation becomes O(n). Balanced trees (AVL, red-black) restore O(log n) by rotating after insertion and deletion. Python's standard library has no built-in balanced tree; \`bisect\` on a sorted list, a heap, or a third-party sorted container is the practical alternative.

## Common mistakes

- Validating only against immediate children, which accepts trees that violate an ancestor's range.
- Forgetting to return the new subtree root from the recursive insert, so the tree is not linked.
- Deleting a two-child node by copying the predecessor but forgetting to delete the predecessor from the left subtree.
- Assuming O(log n) for a BST that was built from sorted input. State the height, not the average.

## What to notice

- BST operations are O(height): O(log n) balanced, O(n) degenerate.
- Validation must carry a lower and upper bound down the tree, not just compare with the parent.
- In-order traversal is sorted, so kth-smallest is an in-order walk with an early stop.

## Interview corner

### How do you validate a BST in O(n) time and O(height) space?

:::answer
Recurse with an open interval per node: the left child must be below the current value and the right child above it, inheriting the parent's other bound. Checking the interval at each node is O(1), and there are n nodes. An iterative stack version uses the same intervals without recursion depth.
:::

### What is the in-order successor and when do you need it?

:::answer
It is the next value in sorted order: the leftmost node of the right subtree, or the lowest ancestor from which the node is in the left subtree. Deletion uses it to replace a two-child node, and an iterator uses it to advance without rebuilding a list.
:::

### Why can a balanced BST do something a hash map cannot?

:::answer
It keeps keys ordered, so it supports range queries, predecessor and successor, and ordered iteration in O(log n) or O(k). A hash map gives average O(1) exact lookup but no order. That is why databases use B-trees for indexes and hash maps for caches.
:::

## Exercise

Implement \`search\`, \`insert\`, \`delete\` and \`kth_smallest\` for an integer BST. Add \`floor(root, value)\` returning the largest key not greater than the value, and test deletion of a leaf, a one-child node and a two-child node.

## Further reading

- [Python docs: bisect](https://docs.python.org/3/library/bisect.html)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "heaps",
      title: "Heaps and priority queues",
      minutes: 22,
      summary: "heapq, top-k, k-way merging and priority scheduling.",
      content: `## Why this matters

Heaps answer "give me the smallest or largest right now" in O(log n) while keeping the rest of the data unordered. That is exactly what schedulers, top-k reports, Dijkstra and k-way merges need. Python's \`heapq\` is a min-heap over a plain list, which is small enough to learn completely and fast because the sift operations run in C.

## The heap property and the array layout

A binary heap is a complete binary tree stored in an array: the children of index i are at 2i + 1 and 2i + 2, and the parent of i is at (i - 1) // 2. A min-heap keeps every parent no larger than its children, so the minimum is always at index 0.

~~~python
import heapq

values = [5, 1, 4, 2, 8, 3]
heapq.heapify(values)          # O(n)
print(values[0])               # 1
heapq.heappush(values, 0)
print(heapq.heappop(values))   # 0
print(values[:3])              # three smallest, not fully sorted
~~~

\`heapify\` is O(n), not O(n log n), because it sifts down from the middle and most nodes are near the leaves. \`heappush\` and \`heappop\` are O(log n). Iterating the list gives heap order, not sorted order; pop repeatedly for sorted output.

## A max-heap by negation

\`heapq\` has no max-heap. Negate values on the way in and back on the way out. For tuples, negate the field you want maximised, keeping the other fields in their natural order for tie-breaking.

~~~python
import heapq

def largest_k(nums, k):
    heap = []
    for value in nums:
        heapq.heappush(heap, -value)
    return [-heapq.heappop(heap) for _ in range(min(k, len(nums)))]

print(largest_k([3, 1, 4, 1, 5, 9, 2, 6], 3))   # [9, 6, 5]
~~~

When a tuple carries a negated priority and a string, the string is compared only when the priorities tie. That is useful for stable scheduling, as long as the tie field is comparable.

## Top-k without sorting everything

Sorting is O(n log n). Keeping a min-heap of size k is O(n log k), which matters when n is large and k is small. Push every value, then pop when the heap exceeds k; the root is the kth largest.

~~~python
import heapq

def kth_largest(nums, k):
    heap = []
    for value in nums:
        heapq.heappush(heap, value)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))   # 5
print(kth_largest([1], 1))                    # 1

def top_k_frequent(words, k):
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    return heapq.nlargest(k, counts, key=counts.get)

print(top_k_frequent(["a", "b", "a", "c", "b", "a"], 2))   # ['a', 'b']
~~~

\`nlargest\` and \`nsmallest\` use a heap internally and are the clearest choice for a one-off top-k.

## Merging k sorted lists

Put the first element of each list in a heap with its list index and position. Pop the smallest, append it, and push the next element from the same list. The heap never holds more than k items.

~~~python
import heapq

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

print(merge_sorted([[1, 4, 7], [2, 5], [3, 6, 9]]))
# [1, 2, 3, 4, 5, 6, 7, 9]
~~~

The list index in the tuple breaks ties between equal values, so Python never tries to compare the lists themselves. Forgetting that tie-breaker raises \`TypeError\` when two values are equal.

## Priority scheduling

A min-heap of (available_time, task) simulates a single machine choosing the next job. The same pattern appears in rate limiters, event simulators and Dijkstra's frontier.

~~~python
import heapq

def run_shortest_job_first(jobs):
    """jobs: list of (arrival, duration, name). Returns completion order."""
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

print(run_shortest_job_first([(0, 3, "build"), (1, 2, "docs"), (1, 1, "test")]))
# ['build', 'test', 'docs']
~~~

Jobs are admitted as they arrive, then the shortest available one runs. That is the same loop Dijkstra uses: keep a frontier, take the cheapest, and add newly reachable work.

## Common mistakes

- Expecting \`heapq\` to be a max-heap. Negate values or use \`nlargest\`.
- Sorting the heap list and assuming it stays a valid heap. \`sorted(heap)\` returns a new sorted list; the heap is unchanged.
- Pushing tuples that can tie on the first element and then compare unorderable second elements.
- Using a heap for k-way merging but forgetting to push the next item from the same list, which silently drops data.

## What to notice

- A heap gives O(1) access to the extreme and O(log n) push/pop; \`heapify\` builds one in O(n).
- A size-k heap finds the kth largest in O(n log k) and uses O(k) memory, beating a full sort when k is small.
- Heap tuples need a tie-breaker so Python never compares the payload objects.

## Interview corner

### When is a heap better than sorting?

:::answer
When you need only the top k, when data arrives incrementally, or when you need repeated minimum extraction. Sorting costs O(n log n) once; a size-k heap costs O(n log k) and uses O(k) memory. For a single full ordering, sorting wins because it is simpler and cache-friendly.
:::

### How does Dijkstra use a heap?

:::answer
The frontier is a min-heap of (distance, node). Pop the closest unvisited node, relax its edges, and push improved distances. Stale entries are skipped by comparing the popped distance with the best known distance. With a binary heap the total is O((V + E) log V).
:::

### Why is heapify O(n) rather than O(n log n)?

:::answer
It sifts down from the last parent to the root. Most nodes are near the bottom and sift only a level or two; the total work sums to O(n) by the geometric series of node counts per level. Building by repeated insertion is O(n log n) because each insert can sift all the way up.
:::

## Exercise

Implement \`kth_largest\`, \`merge_sorted\` and \`top_k_frequent\` using \`heapq\`. Then implement a simple task scheduler that always runs the shortest available job and returns the order of job ids, and test it when jobs arrive at different times.

## Further reading

- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python docs: collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "graphs-basics",
      title: "Graphs: models and representations",
      minutes: 22,
      summary: "Adjacency lists and matrices, degrees, components and bipartite checks.",
      content: `## Why this matters

A graph is the general model for relationships: roads, dependencies, friendships, links between pages, cells in a grid. Before any traversal, the modelling decision — directed or undirected, weighted or not, list or matrix — decides what the algorithm can do and how fast it runs. Interviewers notice when a candidate draws the graph before coding, because most graph bugs are modelling bugs.

## Vocabulary that changes the algorithm

- **Directed** edges have a direction; **undirected** edges go both ways.
- **Weighted** edges carry a cost; unweighted edges all cost one.
- The **degree** of a node is its number of incident edges; in a directed graph, in-degree and out-degree differ.
- A **path** follows edges; a **cycle** returns to a visited node; a **connected component** is a maximal set of mutually reachable nodes.

Each of these is a modelling fact you must state before choosing BFS, DFS or Dijkstra.

## Adjacency list versus matrix

An adjacency list stores, for each node, only its neighbours. Space is O(V + E), and iterating a node's neighbours is O(degree). A matrix stores V×V entries, space O(V²), with O(1) edge lookup but O(V) neighbour iteration. Lists win for sparse graphs, which most real graphs are; matrices win for dense graphs or repeated edge queries.

~~~python
def build_graph(n, edges, directed=False):
    graph = {node: [] for node in range(n)}
    for a, b in edges:
        graph[a].append(b)
        if not directed:
            graph[b].append(a)
    return graph

graph = build_graph(4, [(0, 1), (1, 2), (2, 3)])
print(graph)
# {0: [1], 1: [0, 2], 2: [1, 3], 3: [2]}

matrix = [[0] * 4 for _ in range(4)]
for a, b in [(0, 1), (1, 2), (2, 3)]:
    matrix[a][b] = matrix[b][a] = 1
print(matrix[1][2])   # 1
~~~

Forgetting the reverse edge in an undirected graph is the single most common modelling bug. It produces a graph that looks correct in one direction and silently fails in the other.

## Degrees and basic statistics

Degrees come straight from the representation. In an undirected graph the sum of degrees is twice the number of edges; in a directed graph the sum of in-degrees equals the number of edges.

~~~python
def degrees(graph, directed=False):
    if directed:
        result = {node: 0 for node in graph}
        for neighbours in graph.values():
            for neighbour in neighbours:
                result[neighbour] += 1
        return result
    return {node: len(neighbours) for node, neighbours in graph.items()}

undirected = {0: [1, 2], 1: [0, 2], 2: [0, 1]}
print(degrees(undirected))        # {0: 2, 1: 2, 2: 2}
directed = {0: [1, 2], 1: [2], 2: []}
print(degrees(directed, True))    # in-degrees {0: 0, 1: 1, 2: 2}
~~~

## Connected components

A component is found by starting a traversal at an unvisited node and marking everything reachable. Repeat for every unvisited node; the number of starts is the number of components.

~~~python
def build_graph(n, edges):
    graph = {node: [] for node in range(n)}
    for a, b in edges:
        graph[a].append(b)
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

print(count_components(build_graph(6, [(0, 1), (1, 2), (3, 4)])))   # 3
print(count_components(build_graph(3, [])))                          # 3
~~~

## Bipartite graphs

A graph is bipartite when its nodes can be split into two sets with every edge crossing between them. BFS colouring decides it: give the start colour 0, give each unvisited neighbour the opposite colour, and fail if an edge connects equal colours. An odd cycle is exactly what makes a graph non-bipartite.

~~~python
from collections import deque

def build_graph(n, edges):
    graph = {node: [] for node in range(n)}
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    return graph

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

print(is_bipartite(build_graph(4, [(0, 1), (1, 2), (2, 3), (3, 0)])))   # True
print(is_bipartite(build_graph(3, [(0, 1), (1, 2), (2, 0)])))            # False
~~~

Disconnected graphs need the outer loop; colouring only one component and returning would miss violations elsewhere.

## Grids are graphs

A grid cell is a node whose neighbours are the cells above, below, left and right (and diagonals if the problem says so). Most "islands" and "flood fill" questions are graph traversals with the grid as the adjacency structure and a visited set to avoid revisiting.

~~~python
def neighbours(grid, row, col):
    rows, cols = len(grid), len(grid[0])
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        r, c = row + dr, col + dc
        if 0 <= r < rows and 0 <= c < cols:
            yield r, c

grid = [["1", "0"], ["1", "1"]]
print(list(neighbours(grid, 0, 0)))   # [(1, 0), (0, 1)]
~~~

## Common mistakes

- Adding only one direction to an undirected graph. The traversal then reaches some nodes and not others.
- Mixing 0-indexed and 1-indexed node labels. Normalise at construction time.
- Using recursion for a graph with 100,000 nodes. Depth equals the path length; use an explicit stack or BFS.
- Treating a self-loop or duplicate edge as impossible. Decide whether to deduplicate and say why.

## What to notice

- Adjacency lists cost O(V + E) space and suit sparse graphs; matrices cost O(V²) but give O(1) edge lookup.
- An undirected edge must be inserted in both directions, or the graph is silently wrong.
- Components and bipartite colouring both need an outer loop over unvisited starts, not a single traversal from node 0.

## Interview corner

### Which representation would you choose for a road network with a million intersections?

:::answer
An adjacency list, because a road network is sparse: each intersection connects to a handful of others. A million-by-million matrix is impossible. If you also need fast edge-weight lookup, store the weight in the neighbour entry, for example as (neighbour, distance) pairs or a dict per node.
:::

### How do you detect whether an undirected graph has a cycle?

:::answer
Run DFS and track each node's parent. An edge to an already visited node that is not the parent closes a cycle. Alternatively, a graph with V nodes and more than V − 1 edges in one connected component must contain a cycle, though that test alone does not locate it.
:::

### What does bipartite mean in practice?

:::answer
It means the nodes split into two groups with no edge inside a group: jobs and machines, students and classes, or a two-colouring. Odd cycles make it impossible. The BFS colouring check is O(V + E) and also produces the two sets.
:::

## Exercise

Build an undirected graph from an edge list, count its components, and test whether it is bipartite. Then convert the same graph to an adjacency matrix and write \`has_edge(matrix, a, b)\` in O(1). Finally, take a 2D grid and list the in-bounds neighbours of each corner cell.

## Further reading

- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python docs: dict](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
- [Python docs: itertools](https://docs.python.org/3/library/itertools.html)`,
    },
    {
      slug: "bfs-dfs",
      title: "BFS, DFS and topological order",
      minutes: 24,
      summary: "Shortest paths, multi-source BFS, cycle detection and dependency ordering.",
      content: `## Why this matters

BFS and DFS are the two ways to explore a graph, and picking the right one is most of the work. BFS answers distance and minimum-move questions in unweighted graphs; DFS answers reachability, cycles and structure. Topological order, which schedules dependencies, falls out of either when the graph is directed and acyclic. These are the algorithms behind build systems, course planners, package managers and map routing.

## BFS: distance by construction

BFS explores in rings. Because it visits every node at distance d before any node at distance d + 1, the first time it reaches a node is via a shortest path. Mark nodes when you enqueue them, not when you dequeue them, or duplicates flood the queue.

~~~python
from collections import deque

def distances(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbour in graph[node]:
            if neighbour not in dist:
                dist[neighbour] = dist[node] + 1
                queue.append(neighbour)
    return dist

graph = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
print(distances(graph, "a"))   # {'a': 0, 'b': 1, 'c': 1, 'd': 2}
print(distances(graph, "d"))   # {'d': 0}
~~~

The same template with a parent map reconstructs the path; that is the beginner course's shortest-path exercise. The cost is O(V + E) time and O(V) space.

## Multi-source BFS

When several starts are equivalent — rotting oranges, nearest exit, fire spread — put all of them in the queue at distance zero. The result is the distance to the nearest source in one traversal instead of one traversal per source.

~~~python
from collections import deque

def nearest_source(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "S":
                dist[r][c] = 0
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return dist

grid = [["S", ".", "S"], [".", ".", "."], [".", ".", "."]]
for row in nearest_source(grid):
    print(row)
# [0, 1, 0]
# [1, 2, 1]
# [2, 3, 2]
~~~

## DFS and cycle detection

DFS goes as deep as possible before backtracking. For a directed graph, three colours distinguish the states: white (unvisited), gray (on the current path) and black (finished). An edge to a gray node is a back edge and proves a cycle.

~~~python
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

print(has_cycle({"a": ["b"], "b": ["c"], "c": ["a"]}))   # True
print(has_cycle({"a": ["b"], "b": [], "c": ["a"]}))      # False
~~~

For an undirected graph, pass the parent and treat an edge back to the parent as expected; any other visited neighbour closes a cycle. Using the directed colour test on an undirected graph reports every edge as a cycle.

## Topological order with Kahn's algorithm

A topological order lists every node before its dependents. Kahn's algorithm repeatedly takes a node with in-degree zero, appends it, and decrements its neighbours' in-degrees. If the result is shorter than the graph, a cycle prevented completion.

~~~python
from collections import deque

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

print(topological_order({"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}))
# ['a', 'b', 'c', 'd']
print(topological_order({"a": ["b"], "b": ["a"]}))   # None
~~~

Kahn's algorithm is also the cleanest cycle detector for a directed graph: if it cannot emit every node, the remaining nodes are in or behind a cycle.

## Counting islands

A grid traversal with a visited set counts connected regions. Mark a cell when you enqueue or push it; otherwise the same cell can be added several times and the count or the runtime suffers.

~~~python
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
                        0 <= nx < rows
                        and 0 <= ny < cols
                        and grid[nx][ny] == "1"
                        and (nx, ny) not in seen
                    ):
                        seen.add((nx, ny))
                        stack.append((nx, ny))
    return count

print(count_islands([["1", "1", "0"], ["0", "1", "0"], ["0", "0", "1"]]))   # 2
print(count_islands([]))                                                              # 0
~~~

## Common mistakes

- Marking a node visited when it is dequeued instead of enqueued. The queue can then hold many copies and the memory blows up.
- Using DFS for shortest paths in an unweighted graph. DFS finds a path, not necessarily a shortest one.
- Running Kahn's algorithm and ignoring the length check, then treating an incomplete order as valid.
- Recursing on a graph with a long path. Python's default limit is about 1000 frames; switch to an explicit stack.

## What to notice

- BFS visits by distance, so the first arrival is shortest when every edge costs one; multi-source BFS starts every source at distance zero.
- DFS with white/gray/black separates a back edge from a cross edge, which is how directed cycles are detected.
- Kahn's algorithm produces a topological order and detects cycles at the same time: a short order means a cycle.

## Interview corner

### Why mark nodes as visited when enqueuing rather than when dequeuing?

:::answer
Enqueuing is the moment the node is committed to being processed. Marking on dequeue lets several neighbours enqueue the same node before the first copy is processed, so the queue grows with duplicates and the complexity can degrade. Marking on enqueue guarantees each node enters the queue at most once.
:::

### How would you find the shortest path in a weighted graph with non-negative weights?

:::answer
Dijkstra with a min-heap. BFS is only correct when every edge costs the same, because it expands by edge count rather than by cost. Dijkstra always expands the cheapest known node and relaxes its edges, giving O((V + E) log V) with a binary heap.
:::

### When is a topological order impossible?

:::answer
When the directed graph contains a cycle: each node in the cycle waits for another node in the same cycle, so no node has in-degree zero at some point. Kahn's algorithm then emits fewer than V nodes, and the remaining nodes are exactly the ones blocked by cycles.
:::

## Exercise

Implement \`distances\`, \`has_cycle\` and \`topological_order\`. Then write \`count_islands\` for a grid of strings and prove its complexity in terms of rows and columns. Finally, adapt \`distances\` to return the actual path using a parent map.

## Further reading

- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "project-practice-set",
      title: "Project: an 18-problem intermediate set",
      minutes: 25,
      summary: "A structured month of intermediate problems with a tracker and sample solutions.",
      content: `## Why this matters

At this level the gap is no longer syntax; it is recognition. You need to see a problem and know within a minute whether it is a window, a prefix map, a monotonic stack, a traversal or a heap. That recognition comes from solving a fixed set and reviewing it, not from reading more chapters. This project gives you 18 real problems, a four-week schedule, a tracker and three calibrated solutions.

## The set

Search the exact titles on LeetCode; the numbers confirm you have the right problem.

**Hashing and prefix sums (4)**

1. Group Anagrams (49)
2. Longest Consecutive Sequence (128)
3. Subarray Sum Equals K (560)
4. Contiguous Array (525)

**Sliding window (2)**

5. Longest Repeating Character Replacement (424)
6. Minimum Window Substring (76)

**Stack and queue (3)**

7. Daily Temperatures (739)
8. Largest Rectangle in Histogram (84)
9. Sliding Window Maximum (239)

**Linked list (3)**

10. Reverse Linked List (206)
11. Merge Two Sorted Lists (21)
12. Remove Nth Node From End of List (19)

**Trees (4)**

13. Binary Tree Level Order Traversal (102)
14. Diameter of Binary Tree (543)
15. Validate Binary Search Tree (98)
16. Kth Largest Element in an Array (215)

**Graphs (2)**

17. Number of Islands (200)
18. Course Schedule (207)

Kth Largest Element is a heap problem even though it appears under trees here; label it by the pattern you use, not by the data structure in the title.

## The schedule

- **Week 1** — 1–5. Write the pattern name before coding. 25 minutes on a timer.
- **Week 2** — 6–10. After each solve, state the invariant in one sentence.
- **Week 3** — 11–15. Re-solve two problems from week 1 without notes.
- **Week 4** — 16–18, then a 75-minute mock of three random problems.

Only read a solution after 25 minutes. After reading, close it and rewrite from scratch. Re-solve every problem you needed help with after 48 hours.

## Requirements

1. One \`practice.py\` with a function per problem, named in snake case.
2. At least three \`assert\` cases per function, including an empty or single-element input.
3. A one-line complexity comment above each function.
4. A completed log with pattern, minutes, solved and whether the solution was needed.
5. A written explanation of the invariant for the three hardest problems.

## Starter code

~~~python
from dataclasses import dataclass

@dataclass
class Attempt:
    problem: str
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False

def weakest_pattern(attempts):
    totals, needed = {}, {}
    for attempt in attempts:
        totals[attempt.pattern] = totals.get(attempt.pattern, 0) + 1
        if attempt.needed_solution:
            needed[attempt.pattern] = needed.get(attempt.pattern, 0) + 1
    if not needed:
        return None
    return max(needed, key=lambda pattern: needed[pattern] / totals[pattern])

attempts = [
    Attempt("Group Anagrams", "hashing", 21, True),
    Attempt("Minimum Window Substring", "sliding window", 34, False, True),
    Attempt("Course Schedule", "graphs", 27, True, True),
]
print(weakest_pattern(attempts))
~~~

## Sample solutions

These show the clarity to aim for: pattern, invariant, complexity, tests.

**Subarray Sum Equals K — prefix map, O(n) time, O(n) space.**

~~~python
def subarray_sum(nums, k):
    counts = {0: 1}
    running = total = 0
    for value in nums:
        running += value
        total += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return total

assert subarray_sum([1, 1, 1], 2) == 2
assert subarray_sum([1, -1, 0], 0) == 3
assert subarray_sum([], 0) == 0
print("subarray_sum ok")
~~~

**Daily Temperatures — monotonic stack, O(n) time, O(n) space.**

~~~python
def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []
    for day, temp in enumerate(temps):
        while stack and temps[stack[-1]] < temp:
            previous = stack.pop()
            answer[previous] = day - previous
        stack.append(day)
    return answer

assert daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
assert daily_temperatures([30, 30, 30]) == [0, 0, 0]
assert daily_temperatures([]) == []
print("daily_temperatures ok")
~~~

**Number of Islands — grid DFS, O(rows × cols) time and space.**

~~~python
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

assert count_islands([["1", "1", "0"], ["0", "1", "0"], ["0", "0", "1"]]) == 2
assert count_islands([["0"]]) == 0
assert count_islands([]) == 0
print("count_islands ok")
~~~

## Review routine

After every solve, answer four questions in one sentence each: what pattern, why it applies, what the invariant is, and what the complexity is. If you cannot state the invariant, you have not finished the problem even if the tests pass.

## Common mistakes

- Solving 18 problems once and moving on. Re-solve the ones that needed help after 48 hours.
- Choosing a pattern by the title rather than by the constraint. "Kth largest" is a heap problem; "subarray sum" is a prefix-map problem.
- Skipping the empty and single-element cases. They expose most pointer and index bugs.
- Timing yourself only on the first attempt. The second attempt is the one that shows learning.

## What to notice

- Recognition comes from naming the pattern and invariant before coding, not from remembering the final code.
- A fixed set solved twice beats a large set skimmed once, because the second attempt exposes what was only recognised.
- The tracker's "needed solution" field is the signal for what to review, not the number of problems attempted.

## Interview corner

### What do you say in the first two minutes of an interview problem?

:::answer
Restate the problem and confirm the input and output with an example. Ask about size, duplicates, negatives and empty input. State a brute force and its complexity, then propose the pattern you think applies. This gives the interviewer a chance to correct the model before you spend twenty minutes on the wrong algorithm.
:::

### How do you recover when a solution fails on an edge case?

:::answer
Reproduce the smallest failing case, then trace the state by hand: pointer positions, window contents, queue or stack contents. Compare the trace with your invariant. Fix the invariant or the update that violates it rather than patching the output. Then add that case as a test.
:::

### Why is stating the invariant more useful than memorising code?

:::answer
Code is specific to one problem; the invariant transfers. "The window is the longest valid window ending at right" tells you when to shrink and where to record the answer in any sliding-window problem. An interviewer can also see that you understand why the algorithm works, not just that it passes.
:::

## Exercise

Complete the practice log by adding \`average_minutes_by_pattern(attempts)\`, then solve problems 1–6 and record every attempt. Stretch: add \`review_queue(attempts)\` returning the problems where \`needed_solution\` is true, newest first when you add a date field.

## Further reading

- [Python docs: dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
  ],
  test: [
    {
      question: "Average lookup in a Python dict is O(1) because of what?",
      options: [
        "Keys are stored in sorted order",
        "A good hash plus a bounded load factor keeps probes constant",
        "The dict scans keys in parallel",
        "Python caches every lookup forever",
      ],
      answer: 1,
      explanation:
        "Hashing selects one bucket and the table resizes to keep collisions bounded, so the expected probe count is constant.",
      lesson: "hashing-in-depth",
    },
    {
      question: "Which key correctly groups strings that are anagrams?",
      options: [
        "The original string",
        "The length of the string",
        "A sorted tuple of its characters",
        "The first character only",
      ],
      answer: 2,
      explanation:
        "Sorting makes every anagram produce the same tuple, so they land in the same group.",
      lesson: "hashing-in-depth",
    },
    {
      question: "With a prefix array where `prefix[i]` is the sum of the first i items, what is the sum of `nums[left:right + 1]`?",
      options: [
        "`prefix[right] - prefix[left]`",
        "`prefix[right + 1] - prefix[left]`",
        "`prefix[right] - prefix[left + 1]`",
        "`prefix[right + 1] + prefix[left]`",
      ],
      answer: 1,
      explanation:
        "`prefix[right + 1]` includes the right endpoint and `prefix[left]` excludes everything before left, so the difference is the range.",
      lesson: "prefix-sums",
    },
    {
      question: "In the subarray-sum-equals-k solution, what does the dictionary count?",
      options: [
        "Values seen so far",
        "How many earlier prefix sums had each value",
        "The length of each subarray",
        "The indices of negative values",
      ],
      answer: 1,
      explanation:
        "A subarray ending here sums to k when an earlier prefix equals `running - k`, so the map counts those prefixes.",
      lesson: "prefix-sums",
    },
    {
      question: "Why does a sliding window shrink with `while` rather than `if`?",
      options: [
        "`while` is faster in Python",
        "One new element can invalidate several old ones, so shrinking may need several steps",
        "`if` cannot update a dictionary",
        "The window is always empty",
      ],
      answer: 1,
      explanation:
        "The window must stay valid after every removal; a single shrink may not be enough.",
      lesson: "sliding-window",
    },
    {
      question: "When does a sliding window fail for a sum condition?",
      options: [
        "When the array is sorted",
        "When the values can be negative",
        "When the array has duplicates",
        "When the window size is fixed",
      ],
      answer: 1,
      explanation:
        "Negative values break monotonicity: removing an element can increase the sum, so shrinking is no longer safe.",
      lesson: "sliding-window",
    },
    {
      question: "What does the stack hold in the daily-temperatures solution?",
      options: [
        "Temperatures in increasing order",
        "Indices whose next warmer day is still unknown",
        "The answer for every day",
        "A running sum of temperatures",
      ],
      answer: 1,
      explanation:
        "Indices let the algorithm compute `day - previous`, and the stack values stay in decreasing temperature order.",
      lesson: "stacks-in-depth",
    },
    {
      question: "Why is a sentinel height of 0 appended in the largest-rectangle solution?",
      options: [
        "To make the histogram longer",
        "To flush every remaining bar from the stack",
        "To handle negative heights",
        "To sort the heights",
      ],
      answer: 1,
      explanation:
        "A final bar shorter than everything pops every remaining bar, so no rectangle is left uncounted.",
      lesson: "stacks-in-depth",
    },
    {
      question: "In a sliding-window maximum with a deque, when is an index removed from the front?",
      options: [
        "When it is smaller than the new value",
        "When it falls outside the current window",
        "When the deque is full",
        "After every iteration",
      ],
      answer: 1,
      explanation:
        "The front must always be inside the window; expired indices are removed with popleft.",
      lesson: "queues-and-deques",
    },
    {
      question: "What must you do before rewiring a node during linked-list reversal?",
      options: [
        "Sort the list",
        "Save the next node",
        "Delete the head",
        "Copy the node value",
      ],
      answer: 1,
      explanation:
        "Overwriting `next` without saving it first loses the rest of the list.",
      lesson: "linked-lists",
    },
    {
      question: "Why add a dummy node before the head when deleting the nth node from the end?",
      options: [
        "It stores the length",
        "It gives the head a predecessor, so every deletion uses the same pointer update",
        "It makes the list circular",
        "It speeds up traversal",
      ],
      answer: 1,
      explanation:
        "With a predecessor for every node, removing the head needs no special branch.",
      lesson: "linked-lists",
    },
    {
      question: "Which structure drives level-order traversal?",
      options: ["Stack", "Queue", "Heap", "Set"],
      answer: 1,
      explanation:
        "FIFO order processes a whole level before the next, which is what level order means.",
      lesson: "binary-trees",
    },
    {
      question: "In the diameter calculation, what updates the best answer at each node?",
      options: [
        "The larger of the two subtree heights",
        "Left height plus right height",
        "One plus the left height",
        "The number of nodes visited",
      ],
      answer: 1,
      explanation:
        "The longest path through a node uses both sides, so the sum of the two heights is the candidate.",
      lesson: "binary-trees",
    },
    {
      question: "Why is comparing a BST node only with its immediate children insufficient?",
      options: [
        "Children may be missing",
        "A descendant can violate an ancestor's range even when each parent-child pair looks ordered",
        "Duplicates are always present",
        "The tree may be empty",
      ],
      answer: 1,
      explanation:
        "The ordering property covers whole subtrees, so validation must carry lower and upper bounds down the tree.",
      lesson: "binary-search-trees",
    },
    {
      question: "Which traversal gives the kth smallest value in a BST?",
      options: ["Pre-order", "In-order", "Post-order", "Level order"],
      answer: 1,
      explanation:
        "In-order visits values in sorted order, so the kth visited node is the kth smallest.",
      lesson: "binary-search-trees",
    },
    {
      question: "How large should the heap be when finding the kth largest element in O(n log k)?",
      options: ["n", "k", "log n", "2k"],
      answer: 1,
      explanation:
        "Keeping only the k largest candidates in a min-heap makes the root the kth largest and bounds memory at k.",
      lesson: "heaps",
    },
    {
      question: "When building an undirected adjacency list from an edge, what must you add?",
      options: [
        "Only a to b",
        "Only b to a",
        "Both a to b and b to a",
        "A weight for every edge",
      ],
      answer: 2,
      explanation:
        "An undirected edge can be traversed in both directions, so each endpoint needs the other in its list.",
      lesson: "graphs-basics",
    },
    {
      question: "Kahn's algorithm returns an order shorter than the graph. What does that mean?",
      options: [
        "The graph is empty",
        "The graph contains a cycle",
        "The graph is undirected",
        "The queue was too small",
      ],
      answer: 1,
      explanation:
        "Nodes in or behind a cycle never reach in-degree zero, so they are never emitted.",
      lesson: "bfs-dfs",
    },
  ],
  cheatSheet: `## Prefix sums

- \`prefix[i]\` = sum of the first i items; range sum = \`prefix[right + 1] - prefix[left]\`.
- Subarray sum equals k: count earlier prefixes equal to \`running - k\` in a dict seeded with \`{0: 1}\`.
- 2D: \`P[r+1][c+1] = grid[r][c] + P[r][c+1] + P[r+1][c] - P[r][c]\`; query by inclusion–exclusion.
- Difference array: add at left, subtract at right + 1, then one prefix pass.

~~~python
def build_prefix(nums):
    prefix = [0] * (len(nums) + 1)
    for i, value in enumerate(nums):
        prefix[i + 1] = prefix[i] + value
    return prefix
~~~

## Sliding windows

~~~python
left = best = 0
counts = {}
for right, char in enumerate(text):
    counts[char] = counts.get(char, 0) + 1
    while len(counts) > k:          # invalid: shrink
        counts[text[left]] -= 1
        if counts[text[left]] == 0:
            del counts[text[left]]
        left += 1
    best = max(best, right - left + 1)
~~~

- Grow right, shrink with \`while\`, record the answer only when valid.
- Count subarrays ending at right with \`right - left + 1\`.
- Exactly k = at most k − at most (k − 1), for non-negative values only.
- Negative numbers break windows; use prefix sums.

## Stacks, monotonic stacks and deques

- Min stack: parallel stack of running minima.
- Next greater: stack of indices with decreasing values; pop while \`a[stack[-1]] < current\`.
- Histogram: increasing stack of (start, height); sentinel 0 flushes at the end.
- Sliding maximum: deque of indices with decreasing values; pop expired indices from the front.
- RPN: push operands, pop right then left per operator; truncate division towards zero.

~~~python
stack = []
for i, value in enumerate(nums):
    while stack and nums[stack[-1]] < value:
        answer[stack.pop()] = value
    stack.append(i)
~~~

## Linked lists

~~~python
def reverse(head):
    previous = None
    while head:
        following = head.next
        head.next = previous
        previous = head
        head = following
    return previous
~~~

- Save \`next\` before rewiring; three pointers reverse in O(n) time and O(1) space.
- Dummy node: gives the head a predecessor, so deletion has one code path.
- Fast/slow: middle in one pass; Floyd cycle detection uses \`is\` to compare nodes.
- Remove nth from end: advance fast n + 1, then move both until fast is None.

## Binary trees

- Pre-order = node, left, right; in-order = left, node, right; post-order = left, right, node.
- Iterative in-order: push all lefts, pop and visit, move right.
- Level order: queue, snapshot \`len(queue)\` per level.
- Height = edges to the deepest leaf; diameter through a node = left height + right height.
- Balanced check returns -1 as a failure sentinel, otherwise height.

## Binary search trees

- Left subtree < node < right subtree, for whole subtrees.
- Validate with an open interval (low, high) per node.
- In-order is sorted, so kth smallest stops after k pops.
- Delete: leaf, one child, or replace with the in-order successor.
- Cost is O(height): O(log n) balanced, O(n) degenerate.

## Heaps

~~~python
import heapq
heap = []
heapq.heappush(heap, value)     # O(log n)
heapq.heappop(heap)             # smallest, O(log n)
heapq.heapify(values)           # O(n)
heapq.nlargest(k, values)       # top k
~~~

- Min-heap only; negate for a max-heap.
- Kth largest: min-heap of size k, O(n log k) time and O(k) space.
- K-way merge: heap of (value, list index, item index); push the next item from the same list.
- Heap tuples need a tie-breaker so Python never compares payloads.

## Graphs

- Adjacency list: O(V + E) space; matrix: O(V²) space, O(1) edge lookup.
- Undirected edges must be added in both directions.
- Components: outer loop over unvisited starts plus DFS/BFS.
- Bipartite: BFS colouring; an edge between equal colours fails.
- Grid cells are nodes with four (or eight) neighbours.

## BFS, DFS and topological order

~~~python
from collections import deque

def bfs(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbour in graph[node]:
            if neighbour not in dist:
                dist[neighbour] = dist[node] + 1
                queue.append(neighbour)
    return dist
~~~

- Mark visited when enqueueing, not when dequeuing.
- BFS: shortest path when every edge costs one; multi-source BFS starts all sources at distance 0.
- Directed cycle: white/gray/black DFS; an edge to a gray node is a back edge.
- Undirected cycle: DFS with parent, or more than V − 1 edges in a component.
- Kahn: repeatedly remove in-degree-zero nodes; a short order means a cycle.

## Complexity reminders

- Heap push/pop O(log n), heapify O(n), heap build by inserts O(n log n).
- BST and balanced-tree operations O(height).
- BFS and DFS O(V + E) time, O(V) space.
- Prefix build O(n), query O(1); subarray count O(n) time and space.
- Sliding window O(n) because each index enters and leaves once.

## Interview routine

1. Restate, confirm input/output and constraints, ask about empty and duplicate input.
2. Name the pattern and the invariant before coding.
3. State brute force and its complexity, then the improvement.
4. Code, then trace the smallest edge case by hand.
5. State final time and space complexity, and what you would change for streaming input.`,
};
