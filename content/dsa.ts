import type { Course } from "@/lib/types";

export const dsa: Course = {
  slug: "dsa",
  title: "DSA Beginner",
  glyph: "dsa",
  category: "Computer Science",
  level: "Beginner",
  blurb:
    "Big-O, arrays, strings, recursion, searching and sorting — the foundation every coding interview assumes.",
  description:
    "The first of three DSA levels. Start with complexity and arrays, add strings, recursion and the number patterns that show up in warm-up questions, then implement searching and sorting from scratch. Finish with hash maps, stacks, trees and graphs, and a 15-problem practice project you can work through in a month.",
  cheatSheetIntro:
    "Every formula, bound and Python snippet from DSA Beginner on one printable page.",
  audience:
    "Complete beginners who know basic Python — variables, loops, functions and lists — and want a structured route into coding interviews. No maths beyond school arithmetic is assumed.",
  tags: ["algorithms", "interviews", "complexity", "problem-solving", "python"],
  outcomes: [
    "State and justify the time and space complexity of your own code",
    "Use arrays, strings, hash maps, stacks, queues, trees and graphs correctly",
    "Apply two pointers, sliding window, recursion and binary search to new problems",
    "Implement bubble, selection, insertion, merge and quick sort from scratch",
    "Solve a 15-problem beginner set and explain each solution out loud",
  ],
  lessons: [
    {
      slug: "complexity",
      title: "Complexity and Big-O",
      minutes: 18,
      summary: "How to reason about time and memory before you write the code.",
      content: `## Why this matters

Every technical interview starts with some version of "what is the complexity of that?". The answer is not decoration: it tells you whether a solution that finishes in 20 ms on your test data will still finish in a second when the table has a million rows. Complexity also gives you a shared vocabulary for choosing between two correct solutions, which is most of what algorithmic judgement is.

## What Big-O measures

Big-O describes how the work grows as the input grows. It keeps the growth shape and drops constants and smaller terms, because at scale the shape dominates. Three loops over 10 items is 30 operations; one loop over 10 million items is 10 million. The second is the one that matters.

Unless you say otherwise, complexity means the **worst case** for an input of size n, and space complexity counts **extra** memory beyond the input.

~~~python
def find_duplicate(items):
    seen = set()
    for item in items:
        if item in seen:
            return item
        seen.add(item)
    return None

print(find_duplicate([3, 1, 4, 1, 5]))   # 1
~~~

That function is O(n) time and O(n) space: one pass, and in the worst case the set holds every item.

## The shapes you will meet

- **O(1)** — indexing an array, a hash lookup, arithmetic.
- **O(log n)** — binary search, a balanced tree, a loop that halves its range.
- **O(n)** — one pass over the data.
- **O(n log n)** — merge sort, quick sort on average, sorting in Python.
- **O(n²)** — a nested loop over the same data, checking every pair.
- **O(2ⁿ)** — trying every subset, naive recursive Fibonacci.

~~~python
def has_duplicate_slow(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

print(has_duplicate_slow([3, 1, 4, 1, 5]))   # True
~~~

The slow version is O(n²) time but O(1) space. The first version is O(n) time and O(n) space. Neither is "better" in the abstract — the trade is speed for memory.

## Reading loops without counting to the end

You rarely need an exact operation count. Use four rules:

1. **Sequential loops add.** Two separate loops over n is O(n), not O(2n).
2. **Nested loops multiply.** A loop inside a loop, both over n, is O(n²).
3. **Halving is logarithmic.** A range that halves each pass runs log₂ n times.
4. **A loop with a binary search inside** is O(n log n).

~~~python
def two_passes(items):
    total = 0
    for value in items:
        total += value
    count = 0
    for value in items:
        if value > total / len(items):
            count += 1
    return count

def halving_steps(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

print(two_passes([1, 2, 3, 4]))   # 2
for size in (8, 1024, 1_000_000):
    print(size, halving_steps(size))   # 3, 10, 19
~~~

## Space, recursion and amortised cost

Recursion uses stack space proportional to its depth, even when it allocates no arrays. A function that recurses a million times will hit Python's recursion limit long before it runs out of data.

~~~python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))   # 120
~~~

The other cost that surprises people is **amortised** time. A Python list grows by allocating extra capacity and doubling it when full. Most \`append\` calls are O(1), and the occasional resize is O(n); averaged over n appends the total is O(n). That is why building a list with \`append\` is linear, while inserting at the front is not.

~~~python
import time

def build_with_append(n):
    out = []
    for i in range(n):
        out.append(i)
    return out

start = time.perf_counter()
build_with_append(200_000)
print(f"append: {(time.perf_counter() - start) * 1000:.1f} ms")
~~~

## Measure when it matters

Complexity tells you what to expect. A profiler tells you where the time actually goes. When the two disagree, the profiler is right about the specific program; your complexity estimate is right about the shape.

~~~python
import timeit

print(timeit.timeit("sum(range(1000))", number=1000))
~~~

> If n is under a thousand, almost anything is fast enough. Optimise when you can name the input size that hurts.

## Common mistakes

- Treating \`value in some_list\` as O(1). It scans the list, so it is O(n); a set makes it average O(1).
- Writing "O(2n)" or "O(n + 100)" as a final answer. Big-O drops constants: both are O(n).
- Forgetting that slicing copies. \`nums[i:]\` inside a loop turns an O(n) scan into O(n²) work and memory.
- Counting recursion as O(1) space. Every pending call stays on the stack.

## What to notice

- Sequential loops add and nested loops multiply, so two passes over n are O(n) while a loop inside a loop is O(n²).
- A range that halves each pass runs log₂ n times, which is why binary search beats a linear scan.
- Hash lookups are average O(1) but list membership is O(n) — the data structure, not the syntax, sets the cost.

## Interview corner

### Is an O(n) algorithm always faster than an O(n log n) one?

:::answer
No. Big-O ignores constants, and those constants matter for small or medium inputs. A tight O(n log n) sort in C can beat a Python-level O(n) loop with heavy per-item work. Big-O answers "how does this grow", not "which is faster at n = 50". For large n the better shape wins; for small n, measure.
:::

### What is the cost of \`item in collection\` for a list, a set and a dict?

:::answer
A list scans until it finds the item, so O(n) worst case. A set or dict hashes the key and looks in one bucket, so average O(1) and worst case O(n) if every key collides. That difference is why "have I seen this?" questions use a set rather than a list.
:::

### Why does a recursive function use O(depth) space when it allocates nothing?

:::answer
Each call keeps a stack frame with its arguments, local variables and return address until it returns. The frames of all unfinished calls exist at once, so the maximum number of simultaneous frames — the recursion depth — is the extra space. A linear recursion over n items uses O(n) stack space and will hit the recursion limit on large inputs.
:::

## Exercise

For each of these, state the time complexity and justify it in one sentence: binary search on a sorted array, building a set from a list, checking every pair in a list, and merging two sorted lists of sizes n and m. Then write both duplicate-finding functions from this lesson and time them on a 5,000-item list with no duplicates.

## Further reading

- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)
- [Python docs: timeit](https://docs.python.org/3/library/timeit.html)
- [Python docs: profile](https://docs.python.org/3/library/profile.html)`,
    },
    {
      slug: "arrays-and-two-pointers",
      title: "Arrays, in-place tricks and two pointers",
      minutes: 22,
      summary: "Indexing costs, read/write pointers, reversal and sliding windows.",
      content: `## Why this matters

Arrays are the default container in almost every program, and most interview questions start with one. Knowing the real cost of each operation stops you writing a nested loop where a single pass would do. Two pointers and sliding windows are the two techniques that most often turn an O(n²) array solution into O(n).

## What a Python list actually costs

A list is a contiguous block of references. Index access is O(1) because the address is computed directly. Appending is amortised O(1). Inserting or deleting at the front is O(n), because every later element shifts. Searching with \`in\` is O(n). Slicing copies, so it costs O(k) time and memory for a slice of length k.

~~~python
nums = [3, 1, 4, 1, 5]
print(nums[0])          # 3
nums.append(9)
print(nums)             # [3, 1, 4, 1, 5, 9]
nums.insert(0, 0)
print(nums)             # [0, 3, 1, 4, 1, 5, 9]
print(1 in nums)        # True
~~~

That \`insert(0, 0)\` touched seven elements to add one. For a queue, use \`collections.deque\` instead of shifting a list.

## In-place updates with two indexes

Many array problems ask you to modify the array without allocating another one. Use a slow **write** pointer for the end of the result and a fast **read** pointer to scan. The read pointer sees every element once; the write pointer only advances when an element is kept.

~~~python
def remove_duplicates(nums):
    """Sorted list: remove duplicates in place and return the new length."""
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write

data = [1, 1, 2, 2, 3]
length = remove_duplicates(data)
print(length, data[:length])   # 3 [1, 2, 3]
~~~

This is O(n) time and O(1) extra space. Nothing is deleted; the function returns how much of the array is now valid.

## Two pointers on sorted data

If the input is sorted, two indexes moving toward each other can eliminate a nested loop. For a pair that sums to a target, compare the current sum with the target: too small means the left value must grow, too large means the right value must shrink. Each step discards one candidate, so the scan is O(n).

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

print(pair_sum_sorted([1, 3, 4, 6, 9], 10))   # (1, 9)
print(pair_sum_sorted([1, 3, 4, 6, 9], 20))   # None
~~~

Without sorting you cannot decide which pointer to move, which is why the unsorted version uses a hash map instead (see the hashing lesson).

## Reversing and rotating

The same two pointers reverse a subarray in place. Rotating by k is three reversals: reverse everything, reverse the first k, reverse the rest. The result is the same as cutting and rejoining, with O(1) extra memory.

~~~python
def reverse(nums, left, right):
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1

def rotate(nums, k):
    n = len(nums)
    k %= n
    reverse(nums, 0, n - 1)
    reverse(nums, 0, k - 1)
    reverse(nums, k, n - 1)

data = [1, 2, 3, 4, 5]
rotate(data, 2)
print(data)   # [4, 5, 1, 2, 3]
~~~

## Sliding windows

A window is a contiguous range \`[left, right]\`. Grow it by moving the right edge; shrink it by moving the left edge. The left pointer never moves backwards, so every element enters and leaves at most once and the whole scan is O(n).

Fixed-size windows keep a running sum and slide one step at a time:

~~~python
def max_window_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]
        best = max(best, window)
    return best

print(max_window_sum([2, 1, 5, 1, 3, 2], 3))   # 9
~~~

Variable-size windows shrink until a condition holds again. Here the condition is "no repeated character":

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

print(longest_unique_substring("abcabcbb"))   # 3
print(longest_unique_substring("bbbbb"))      # 1
~~~

> Before writing a nested loop over an array, ask three questions: would sorting help, would two pointers work, and is the answer a contiguous range? Most O(n²) array solutions have an O(n) variant.

## Common mistakes

- Applying two pointers to unsorted data and expecting the pair-sum logic to work. It only holds when the values are ordered.
- Moving both pointers in the same iteration. Each step should move exactly one, or the scan can skip the answer.
- Shrinking a window with \`if\` instead of \`while\`. One new element can invalidate several old ones at once.
- Calling \`list.pop(0)\` in a loop. Each call shifts the whole list, making the loop O(n²).

## What to notice

- Index access is O(1) but inserting at the front is O(n), because every later element shifts by one slot.
- The slow/fast pointer pair rewrites an array in place; the returned length is what marks the valid prefix.
- A sliding window is O(n) because both pointers only move forward, so each element enters and leaves once.

## Interview corner

### Why is the sorted two-sum O(n) time and O(1) space, while the unsorted version needs a hash map?

:::answer
On sorted data the sum tells you which pointer to move: too small, increase the left value; too large, decrease the right. Each step removes one candidate permanently, so one pass suffices. Without order you cannot know which side to drop, so you remember values you have seen in a hash map, which costs O(n) space.
:::

### When should a window be fixed-size and when variable-size?

:::answer
Fixed when the problem names the size ("maximum sum of any k consecutive elements"). Variable when the condition is open-ended ("longest substring with at most two distinct characters"): grow until the condition breaks, then shrink until it holds again. Both are O(n).
:::

### Why is \`list.insert(0, x)\` O(n) if Python lists are "fast"?

:::answer
A list stores elements contiguously, so there is no free slot before index 0. Every existing element has to move one position to the right. Appending is different: the list allocates spare capacity and writes past the current end, which is why append is amortised O(1).
:::

## Exercise

Given a sorted array and a target, return the **indices** of two numbers that add up to the target using two pointers. Then write \`longest_at_most(nums, limit)\` that returns the length of the longest contiguous subarray whose sum is at most \`limit\`. Both must be O(n) and must handle an empty array.

## Further reading

- [Python tutorial: Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
- [Python docs: list methods](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)
- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)`,
    },
    {
      slug: "strings",
      title: "Strings and character patterns",
      minutes: 20,
      summary: "Immutability, slicing, palindromes, anagrams and building text efficiently.",
      content: `## Why this matters

Text is the input to search boxes, log processors, parsers and almost every API. Interviewers like string questions because they test indexing, hashing and edge cases at the same time. Most of the patterns are array patterns in disguise: a string is a sequence, so two pointers, sliding windows and frequency maps all apply.

## Strings are immutable sequences

You can read any character by index and take slices, but you cannot assign to a position. Every "change" produces a new string. The same rule applies in Java, C# and JavaScript.

~~~python
text = "CodeShelf"
print(text[0], text[-1])   # C f
print(text[0:4])           # Code
print(text[::-1])          # flehSedoC
print(len("café"))         # 4
print(len("🙂"))            # 1
~~~

Python counts **code points**, not bytes or visible glyphs. \`len\` of an emoji is 1, but a family emoji made of several code points can be longer. For most interview questions this does not matter; for real text processing, say so rather than pretending it does not.

~~~python
name = "Ada"
score = 91
print(f"{name} scored {score}%")   # Ada scored 91%
print(f"{score:04d}")              # 0091
~~~

## Slicing copies

\`text[::-1]\` is convenient and O(n) in time and memory. That is fine for one reversal. Doing it inside a loop over every suffix is O(n²). \`lower()\`, \`strip()\` and \`replace()\` also return new strings.

## Building strings without quadratic cost

Repeated \`result += piece\` creates a new string each time. CPython sometimes optimises this when the string has a single reference, but relying on that is fragile and other runtimes do not promise it. Append pieces to a list and join once:

~~~python
words = ["data", "structures", "and", "algorithms"]
sentence = " ".join(words)
print(sentence)                       # data structures and algorithms
print("-".join(str(n) for n in range(1, 5)))   # 1-2-3-4
~~~

\`join\` walks the pieces once, so the total work is proportional to the output length.

## Palindromes with two pointers

A palindrome reads the same forwards and backwards. Compare the outer characters and move inwards; the first mismatch proves it is not one.

~~~python
def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("racecar"))   # True
print(is_palindrome("python"))    # False
~~~

Real inputs have spaces, punctuation and mixed case. Normalise by keeping only alphanumeric characters and lowercasing:

~~~python
def is_palindrome_phrase(text):
    cleaned = [ch.lower() for ch in text if ch.isalnum()]
    return cleaned == cleaned[::-1]

print(is_palindrome_phrase("A man, a plan, a canal: Panama"))   # True
print(is_palindrome_phrase("No lemon, no melon"))               # True
~~~

This version is O(n) time and O(n) space. The two-pointer version can skip non-alphanumeric characters in place and use O(1) extra space — a good follow-up if the interviewer asks.

## Anagrams with frequency maps

Two strings are anagrams when they contain the same characters with the same counts. Sorting both is O(n log n). Counting is O(n) with a dictionary or \`Counter\`.

~~~python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

print(is_anagram("listen", "silent"))   # True
print(is_anagram("abc", "abd"))         # False
~~~

For lowercase ASCII you could use a 26-slot list instead, which is faster and uses less memory. Say why: the alphabet size is fixed, so the extra space is O(1) rather than O(n).

## Words and whitespace

\`split()\` with no argument collapses runs of whitespace, which is usually what you want. \`split(" ")\` keeps empty strings from double spaces — a common source of wrong answers.

~~~python
def reverse_words(sentence):
    return " ".join(reversed(sentence.split()))

print(reverse_words("the sky is blue"))   # blue is sky the
print("a  b".split())       # ['a', 'b']
print("a  b".split(" "))    # ['a', '', 'b']
~~~

## Common mistakes

- Using \`is\` to compare strings. \`is\` compares identity, and Python may or may not reuse the same object; use \`==\` for value equality.
- Trying to assign to an index, as in \`text[0] = "H"\`. Strings are immutable; build a new one with \`"H" + text[1:]\`.
- Concatenating inside a loop with \`+=\` and assuming it is always linear. Collect parts and \`join\` them instead.
- Forgetting case and punctuation in palindrome questions, then failing the interviewer's first example.

## What to notice

- Strings are immutable, so every change allocates a new string; \`join\` builds output in one pass instead of one allocation per piece.
- Slicing copies, which makes \`text[::-1]\` O(n) in time and memory and repeated slicing inside a loop quadratic.
- Counting characters with a dictionary is O(n), while sorting both strings to compare them is O(n log n).

## Interview corner

### How do you check a palindrome while ignoring spaces, punctuation and case?

:::answer
Keep two pointers at the ends and move each inward, skipping characters where \`isalnum()\` is false, comparing \`lower()\` values. That is O(n) time and O(1) extra space. Building a cleaned copy first is also O(n) and easier to read, but costs O(n) space.
:::

### What are the two ways to test whether two strings are anagrams, and how do they compare?

:::answer
Sort both and compare, which is O(n log n) time and O(n) space for the sorted copies. Or count characters with a dictionary or fixed-size array, which is O(n) time. The counting version is better for long strings; the sorted version is shorter to write and also handles arbitrary Unicode without assumptions about the alphabet.
:::

### Why are strings immutable in Python, Java and C#?

:::answer
Immutability makes strings safe to share, safe to use as dictionary keys, and safe across threads without copying. It also lets the runtime cache the hash. The cost is that every modification allocates; languages give you a separate builder type (\`list\` and \`join\` in Python, \`StringBuilder\` in Java and C#) for repeated edits.
:::

## Exercise

Write \`word_frequencies(text)\` that returns a dictionary mapping each lowercased word to how many times it appears, ignoring punctuation. Then write \`is_rotation(a, b)\` that returns True when \`b\` is a rotation of \`a\` — for example \`"waterbottle"\` and \`"erbottlewat"\` — in O(n) time.

## Further reading

- [Python tutorial: Strings](https://docs.python.org/3/tutorial/introduction.html#strings)
- [Python docs: str methods](https://docs.python.org/3/library/stdtypes.html#string-methods)
- [Python docs: Unicode and text](https://docs.python.org/3/howto/unicode.html)`,
    },
    {
      slug: "recursion",
      title: "Recursion and the call stack",
      minutes: 20,
      summary: "Base cases, stack frames, divide and conquer, and when a loop is better.",
      content: `## Why this matters

Trees, graphs, file systems, parsers and divide-and-conquer algorithms are all naturally recursive. Interviewers use recursion to see whether you can define a base case and prove that each call gets closer to it. Getting comfortable with the call stack also explains stack overflows, which is a real production failure rather than a theoretical one.

## The two parts of a recursive function

Every correct recursive function has a **base case** that returns without recursing, and a **recursive case** that calls itself on a smaller input. If the input does not get smaller, the base case is never reached.

~~~python
def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)   # smaller input

print(factorial(5))   # 120
~~~

~~~python
def countdown(n):
    if n == 0:
        print("liftoff")
        return
    print(n)
    countdown(n - 1)

countdown(3)
~~~

The countdown prints 3, 2, 1, liftoff. The print happens before the recursive call, so the output is in descending order. Move the print after the call and the output reverses — that ordering is the whole idea behind tree traversals.

## Stack frames and depth

Each call creates a frame holding its arguments, locals and where to return. Frames stay alive until their call finishes. A linear recursion over n items therefore uses O(n) stack space even if it allocates no lists.

~~~python
import sys

print(sys.getrecursionlimit())   # usually 1000
~~~

Python does not optimise tail calls, so a recursive loop of 100,000 steps fails with \`RecursionError\`. Convert it to a \`while\` loop or use an explicit stack.

## Divide and conquer

Recursion is at its best when each call splits the problem into independent halves. Binary search halves the range; merge sort halves the list; a tree traversal splits into left and right subtrees. The number of calls is then logarithmic or n log n rather than n.

~~~python
def contains(sorted_nums, target, left=0, right=None):
    if right is None:
        right = len(sorted_nums) - 1
    if left > right:
        return False
    mid = (left + right) // 2
    if sorted_nums[mid] == target:
        return True
    if sorted_nums[mid] < target:
        return contains(sorted_nums, target, mid + 1, right)
    return contains(sorted_nums, target, left, mid - 1)

print(contains([1, 3, 5, 7, 9], 7))   # True
print(contains([1, 3, 5, 7, 9], 4))   # False
~~~

## Recursing over a sequence

\`values[1:]\` is the clearest way to recurse on a list, but each slice copies, so summing n items costs O(n²) time and memory. Pass an index instead:

~~~python
def total(values, index=0):
    if index == len(values):
        return 0
    return values[index] + total(values, index + 1)

print(total([1, 2, 3, 4]))   # 10
~~~

## Overlapping subproblems and memoisation

Naive Fibonacci recomputes the same values exponentially often. Caching each result turns the tree of calls into a single chain per value.

~~~python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

def fib_memo(n, memo=None):
    memo = {} if memo is None else memo
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]

print(fib(10), fib_memo(50))   # 55 12586269025
~~~

\`fib(10)\` is instant; \`fib(40)\` already takes seconds. \`fib_memo(50)\` is instant because each value is computed once. That is the first taste of dynamic programming, which the advanced course covers properly.

## Recursion or a loop?

Use a loop for a flat scan where the state is a few variables. Use recursion when the data is recursive (trees, nested structures) or when the problem splits into independent subproblems. If the recursion depth is proportional to the input size and the input can be large, prefer an iterative version or an explicit stack.

> Write the base case first, then the recursive call, then ask what the function returns for a smaller input. That question — not the call itself — is what makes recursion click.

## Common mistakes

- A base case that the recursive calls never reach, which ends in \`RecursionError\`.
- Forgetting to \`return\` the recursive call, so the function returns \`None\` after doing the work.
- Recomputing overlapping subproblems. If the same arguments recur, add a cache or rewrite iteratively.
- Recursing once per element for a 100,000-item list. Depth equals input size, and Python's limit is about 1000 frames.

## What to notice

- A recursive function needs a base case and a recursive call on strictly smaller input; without both, it never terminates.
- Pending calls occupy stack frames, so linear recursion costs O(n) space and can overflow where a loop would not.
- Memoisation collapses repeated subproblems, turning exponential naive Fibonacci into O(n) work.

## Interview corner

### How does recursion use memory if there are no arrays?

:::answer
Every unfinished call holds a stack frame with its arguments, locals and return address. Those frames coexist while the calls are waiting, so the peak memory is proportional to the maximum depth, not the number of calls made overall. That is why deep linear recursion overflows while balanced recursion over the same number of nodes does not.
:::

### Why is naive recursive Fibonacci O(2ⁿ) but the memoised version O(n)?

:::answer
The naive call tree branches into two calls at every level, and the same \`n\` values are recomputed on many different branches. Memoisation stores each result the first time, so every value from 0 to n is computed once and looked up thereafter, giving O(n) time and O(n) space.
:::

### Does Python optimise tail recursion?

:::answer
No. A tail call is still a normal call that keeps its frame, so deep tail recursion hits \`RecursionError\`. Rewrite it as a loop or maintain an explicit stack. Some other languages and runtimes do eliminate tail calls, which is why advice from those ecosystems does not transfer directly.
:::

## Exercise

Write \`sum_digits(n)\` recursively, so \`sum_digits(1234)\` returns 10. Then write \`climb(n)\` that returns the number of distinct ways to climb n stairs when you may take one or two steps at a time, using memoisation. Finally, explain why \`climb\` and the Fibonacci function from this lesson produce the same sequence.

## Further reading

- [Python docs: sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit)
- [Python docs: functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "basic-math",
      title: "Basic maths for coding rounds",
      minutes: 18,
      summary: "Digits, modulo, GCD, primes and the number patterns that open interviews.",
      content: `## Why this matters

Number questions are the warm-up act of most coding rounds: reverse an integer, count primes, find the GCD, check whether a number is a power of two. They are short to state and surprisingly easy to get subtly wrong. The same tools — integer division, modulo and a loop over digits — reappear in hashing, date arithmetic and cryptography.

## Integer division and modulo

Python's \`/\` always returns a float, even when the division is exact. Use \`//\` for floor division. \`%\` returns the remainder and follows the sign of the divisor, so negative numbers behave differently from C and Java.

~~~python
print(7 / 2)     # 3.5
print(7 // 2)    # 3
print(7 % 2)     # 1
print(-7 // 2)   # -4  (floors towards negative infinity)
print(-7 % 2)    # 1   (result has the divisor's sign)
~~~

If you need the C-style remainder, use \`math.fmod\`. For interview questions, state which convention you are assuming.

## Looping over digits

\`n % 10\` gives the last digit and \`n //= 10\` removes it. That pair processes a number from right to left in O(number of digits) time, which is O(log n).

~~~python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

print(digit_sum(1234))   # 10
~~~

Watch the zero case: the loop above returns 0 for 0, which is correct, but a loop that stops at \`n > 0\` would skip the digit 0 in the middle of a number if you accidentally used a string conversion. Decide whether you want digits as characters or arithmetic.

~~~python
def reverse_int(n):
    sign = -1 if n < 0 else 1
    n = abs(n)
    out = 0
    while n:
        out = out * 10 + n % 10
        n //= 10
    return sign * out

print(reverse_int(-120))   # -21
~~~

In Python integers grow without limit. In Java, C++ and C# a 32-bit \`int\` overflows, so the same problem usually asks you to clamp or return 0 on overflow. Mentioning that difference is a good interview signal.

## GCD and LCM

Euclid's algorithm repeatedly replaces \`(a, b)\` with \`(b, a % b)\` until \`b\` is zero. The remainder shrinks at least by half every two steps, so the cost is O(log min(a, b)).

~~~python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def lcm(a, b):
    return a // gcd(a, b) * b

print(gcd(48, 18))   # 6
print(lcm(4, 6))     # 12
~~~

Divide before multiplying in \`lcm\`. \`a * b\` can overflow in fixed-width languages even when the answer fits.

## Primes

A number is prime when it has exactly two divisors: 1 and itself. Test divisors only up to the square root, and skip even numbers after 2. Checking \`i * i <= n\` avoids floating-point square roots entirely.

~~~python
def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True

print([n for n in range(20) if is_prime(n)])
# [2, 3, 5, 7, 11, 13, 17, 19]
~~~

To list every prime up to a limit, use the sieve of Eratosthenes: mark multiples of each prime starting at its square. The cost is O(n log log n), much better than testing each number separately.

~~~python
def primes_up_to(limit):
    sieve = [True] * (limit + 1)
    sieve[0] = sieve[1] = False
    for p in range(2, int(limit ** 0.5) + 1):
        if sieve[p]:
            for multiple in range(p * p, limit + 1, p):
                sieve[multiple] = False
    return [i for i, prime in enumerate(sieve) if prime]

print(primes_up_to(30))
# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
~~~

Starting each marking pass at \`p * p\` is safe because every smaller multiple already has a smaller prime factor.

## Powers of two and bit tricks

A positive integer is a power of two exactly when it has a single set bit, which you can test with \`n & (n - 1) == 0\`. Guard \`n > 0\` first, because zero also passes that test.

~~~python
def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0

print([n for n in range(1, 20) if is_power_of_two(n)])
# [1, 2, 4, 8, 16]
~~~

## Common mistakes

- Using \`/\` when you need an integer. \`7 / 2\` is 3.5, and indexing with it raises \`TypeError\`.
- Assuming \`%\` always returns a non-negative number. In Python it follows the divisor, so \`-7 % 2\` is 1 while \`7 % -2\` is -1.
- Treating 1 as prime, or forgetting that 2 is the only even prime.
- Starting the sieve's inner loop at \`2 * p\` instead of \`p * p\`. It still works, but does more work; starting at \`p * p\` is the standard optimisation.

## What to notice

- \`n % 10\` plus \`n //= 10\` walks a number's digits in O(log n), which is the basis of digit-sum and reverse-integer questions.
- Euclid's GCD is O(log min(a, b)) because the remainder at least halves every two iterations.
- The sieve marks composites from \`p * p\`, giving O(n log log n) to list primes up to n.

## Interview corner

### Why is the GCD of two numbers found in O(log n) time?

:::answer
Each step replaces the larger number with a remainder smaller than the other number, and the pair shrinks at least by half every two steps. That is the same halving argument as binary search, so the number of iterations is logarithmic in the smaller input.
:::

### How would you count the primes below 10 million?

:::answer
Use a sieve of Eratosthenes: allocate a boolean array of size n, mark 0 and 1 as composite, then for each prime p up to √n mark multiples from p². Count the remaining true entries. Time is O(n log log n), space O(n); testing each number individually would be far slower.
:::

### What is different about reversing an integer in Python versus Java?

:::answer
Python integers are arbitrary precision, so the reversed value cannot overflow. Java's \`int\` is 32-bit, so the reverse of 1,534,236,469 overflows; the usual problem statement asks you to return 0 in that case. Detect it by checking before multiplying by 10, using \`Integer.MAX_VALUE / 10\`.
:::

## Exercise

Write \`prime_factors(n)\` that returns the prime factorisation of n as a list, so \`prime_factors(84)\` returns \`[2, 2, 3, 7]\`. Then write \`gcd_of_list(numbers)\` that folds Euclid's algorithm over a list, and \`count_set_bits(n)\` without using \`bin()\`.

## Further reading

- [Python docs: math](https://docs.python.org/3/library/math.html)
- [Python docs: integers](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex)
- [Python docs: floating-point issues](https://docs.python.org/3/tutorial/floatingpoint.html)`,
    },
    {
      slug: "binary-search",
      title: "Linear and binary search",
      minutes: 20,
      summary: "The log n search, its boundary variants, and searching on a predicate.",
      content: `## Why this matters

Binary search is the cleanest example of an algorithm that turns a linear scan into a logarithmic one, and interviewers use it to check whether you can maintain a loop invariant without an off-by-one bug. The same "halve the range" idea solves a whole family of problems beyond arrays: first failing version, minimum capacity, earliest valid day. The advanced course revisits it as binary search on the answer.

## Linear search

Check each element until you find the target or run out. It works on unsorted data and costs O(n). There is nothing wrong with it when n is small or the data is not sorted.

~~~python
def linear_search(nums, target):
    for index, value in enumerate(nums):
        if value == target:
            return index
    return -1

print(linear_search([4, 2, 7, 1], 7))   # 2
print(linear_search([4, 2, 7, 1], 9))   # -1
~~~

## Binary search on a sorted array

Keep a range \`[left, right]\` that could still contain the target. Compare the middle element: if it is the target, return; if it is smaller, the target must be to the right; otherwise it must be to the left. Each step halves the range, so at most log₂ n comparisons run.

~~~python
def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9], 7))   # 3
print(binary_search([1, 3, 5, 7, 9], 4))   # -1
~~~

The invariant is that the answer, if it exists, is always inside \`[left, right]\`. \`left = mid + 1\` and \`right = mid - 1\` are what make the range strictly smaller; forgetting the \`+ 1\` is the classic infinite loop.

## Boundaries: lower and upper bound

Many problems ask for the **first** position where a value could be inserted, not whether it exists. Use a half-open range \`[left, right)\` and move \`right = mid\` when the middle is not smaller. This finds the lower bound and terminates even when the value is absent.

~~~python
def lower_bound(nums, target):
    left, right = 0, len(nums)
    while left < right:
        mid = (left + right) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid
    return left

nums = [1, 3, 3, 3, 8]
print(lower_bound(nums, 3))   # 1
print(lower_bound(nums, 4))   # 4
print(lower_bound(nums, 9))   # 5
~~~

Python's \`bisect\` module implements both bounds in C:

~~~python
import bisect

nums = [1, 3, 3, 3, 8]
print(bisect.bisect_left(nums, 3))    # 1
print(bisect.bisect_right(nums, 3))   # 4
print(bisect.bisect_left(nums, 4))    # 4
print(bisect.bisect_left(nums, 9))    # 5
~~~

Use \`bisect_left\` to insert before equal values and \`bisect_right\` to insert after them. In Python 3.10 and later, \`bisect\` also accepts a \`key\` argument, so you can search a list of records without building a separate key list.

## Binary search on a predicate

The most useful generalisation: if a predicate is false for a prefix and true for a suffix, binary search finds the first true position. "First bad version" is exactly this shape.

~~~python
def first_true(low, high, predicate):
    while low < high:
        mid = (low + high) // 2
        if predicate(mid):
            high = mid
        else:
            low = mid + 1
    return low

BAD_FROM = 7
print(first_true(1, 10, lambda version: version >= BAD_FROM))   # 7
~~~

The same template answers "minimum ship capacity" and "earliest day to finish" once you can write the predicate.

## Common mistakes

- Writing \`left = mid\` in a \`while left <= right\` loop. If the middle is the left element, the range never shrinks and the loop hangs.
- Mixing the inclusive and half-open templates. Pick one and be consistent about whether \`right\` is a valid index.
- Searching unsorted data. Binary search silently returns wrong answers rather than an error.
- Returning \`bisect_left\` when you need the index of an existing value. Check \`nums[index] == target\` before using it.

## What to notice

- Binary search needs sorted (or otherwise monotonic) data; each comparison discards half the remaining candidates.
- The inclusive template uses \`left <= right\` with \`mid ± 1\`, while the lower-bound template uses \`left < right\` with \`right = mid\`.
- \`bisect_left\` returns the first position a value could occupy; \`bisect_right\` returns the position after all equal values.

## Interview corner

### Why is binary search O(log n) rather than O(n)?

:::answer
Every comparison halves the number of candidates. Starting from n, after k steps at most n / 2ᵏ remain; the range is exhausted when that drops below 1, so k is about log₂ n. That is why a search over a million sorted items takes roughly 20 comparisons.
:::

### What is the difference between finding a value and finding its lower bound?

:::answer
A value search returns an index or "not found". A lower bound returns the first index whose value is not less than the target, whether or not the target exists, which is what you need for insertion positions and for counting occurrences. The lower-bound loop uses a half-open range and \`right = mid\`, so it terminates without a separate not-found branch.
:::

### How can binary search work when there is no array to search?

:::answer
When the answer space is monotonic: a predicate that is false up to some point and true afterwards. You binary search the range of possible answers, calling the predicate at the midpoint. "First bad version", "minimum capacity to ship within D days" and "smallest divisor" all use this shape.
:::

## Exercise

Given a sorted array, return the index of the **first** and **last** occurrence of a target in O(log n). If it is absent, return \`[-1, -1]\`. Then use your function to return how many times the target occurs, and test it on an array where every element is the same.

## Further reading

- [Python docs: bisect](https://docs.python.org/3/library/bisect.html)
- [Python docs: list methods](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
    {
      slug: "sorting",
      title: "Sorting from scratch",
      minutes: 24,
      summary: "Bubble, selection, insertion, merge and quick sort — and Python's own sort.",
      content: `## Why this matters

Sorting is rarely the answer by itself, but it is often the step that makes the answer possible: binary search needs sorted data, two pointers need order, and many greedy algorithms start by sorting. Interviews use sorting to test complexity, stability and recursion in one question. Writing merge sort once by hand also removes the mystery from the \`sorted\` call you use every day.

## Why sorting pays

Sorting n items costs O(n log n). If it lets you replace an O(n²) pair scan with an O(n) two-pointer pass, it pays for itself immediately. If you only need one lookup, a hash map is usually better — sorting is the right tool when order itself is part of the problem.

## The quadratic three

**Bubble sort** compares adjacent items and swaps them, pushing the largest to the end on each pass. **Selection sort** finds the smallest remaining item and puts it at the front. **Insertion sort** grows a sorted prefix by inserting each new item into its place. All three are O(n²) in the average and worst case.

~~~python
def bubble_sort(values):
    items = values[:]
    n = len(items)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        if not swapped:
            break
    return items

def selection_sort(values):
    items = values[:]
    for i in range(len(items)):
        smallest = i
        for j in range(i + 1, len(items)):
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
    return items

def insertion_sort(values):
    items = values[:]
    for i in range(1, len(items)):
        key = items[i]
        j = i - 1
        while j >= 0 and items[j] > key:
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = key
    return items

data = [5, 1, 4, 2, 8]
print(bubble_sort(data))      # [1, 2, 4, 5, 8]
print(selection_sort(data))   # [1, 2, 4, 5, 8]
print(insertion_sort(data))   # [1, 2, 4, 5, 8]
~~~

Insertion sort is the useful one: it is O(n) on nearly sorted data, stable, and fast for small arrays. That is why real library sorts switch to insertion sort for short runs.

## Merge sort

Split the array in half, sort each half, then merge two sorted lists by repeatedly taking the smaller front element. The recursion has log n levels and each level merges n items, so the total is O(n log n). It needs O(n) extra space for the merged output, and it is stable when the comparison uses \`<=\`.

~~~python
def merge(left, right):
    out = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out

def merge_sort(values):
    if len(values) <= 1:
        return values[:]
    mid = len(values) // 2
    return merge(merge_sort(values[:mid]), merge_sort(values[mid:]))

print(merge_sort([5, 1, 4, 2, 8]))   # [1, 2, 4, 5, 8]
~~~

Merge sort is the safe choice when you need guaranteed O(n log n) and stability, and the data does not fit the in-place constraints of quicksort.

## Quick sort

Choose a pivot, partition the data into smaller, equal and larger, then sort the two sides. On average the pivot splits the data roughly in half, giving O(n log n). If the pivot is always the smallest or largest — for example the first element of an already sorted array — the split is 1 and n−1, and the cost degrades to O(n²).

~~~python
def quick_sort(values):
    if len(values) <= 1:
        return values[:]
    pivot = values[len(values) // 2]
    smaller = [v for v in values if v < pivot]
    equal = [v for v in values if v == pivot]
    larger = [v for v in values if v > pivot]
    return quick_sort(smaller) + equal + quick_sort(larger)

print(quick_sort([5, 1, 4, 2, 8, 4]))   # [1, 2, 4, 4, 5, 8]
~~~

This version is easy to read but allocates three lists per call, so it uses O(n log n) extra space across the recursion. Production quicksort partitions in place and uses a random or median-of-three pivot to make the bad case unlikely.

## Python's own sort

Python uses Timsort, a hybrid of merge sort and insertion sort. It is stable, adaptive to existing runs, and O(n log n) worst case with O(n) auxiliary space. \`list.sort()\` sorts in place and returns \`None\`; \`sorted()\` returns a new list.

~~~python
people = [("Ada", 36), ("Grace", 45), ("Alan", 41)]
print(sorted(people, key=lambda person: person[1]))
# [('Ada', 36), ('Alan', 41), ('Grace', 45)]

rows = [(2, "a"), (1, "b"), (2, "c")]
print(sorted(rows, key=lambda row: row[0]))
# [(1, 'b'), (2, 'a'), (2, 'c')]
~~~

The second example shows stability: the two rows with key 2 keep their original relative order. Sort by multiple keys by returning a tuple, or by sorting from the least significant key to the most significant.

## Common mistakes

- Writing \`items = items.sort()\`. \`sort\` returns \`None\`, so the list is lost; use \`items.sort()\` alone or \`sorted(items)\`.
- Assuming \`sorted\` is stable without knowing it. Python's is; some library sorts in other languages are not.
- Using a key that mixes types, such as \`None\` and strings. Python 3 raises \`TypeError\` rather than inventing an order.
- Choosing quicksort with a fixed first-element pivot for data that may already be sorted. That is the O(n²) case.

## What to notice

- Merge sort guarantees O(n log n) and stability but needs O(n) extra space; quicksort is in-place on average but degrades to O(n²) with bad pivots.
- Insertion sort is O(n²) in general yet O(n) on nearly sorted data, which is why hybrid sorts use it for small runs.
- Python's sort is stable and O(n log n), and \`list.sort()\` returns \`None\` because it sorts in place.

## Interview corner

### Merge sort or quicksort — which would you choose?

:::answer
Merge sort when you need a guaranteed O(n log n), stability, or linked-list sorting, and can afford O(n) extra memory. Quicksort when memory is tight and average-case speed matters, with a randomised pivot to avoid the sorted-input worst case. Python's Timsort takes the merge-sort side of that trade.
:::

### What does "stable" mean and why does it matter?

:::answer
A stable sort preserves the original relative order of items that compare equal. It matters when you sort by one key after another: sorting by name and then by department keeps names alphabetical inside each department, without a combined key. Python's sort is stable, so this composition works.
:::

### Why is quicksort O(n²) in the worst case if it is "the fast sort"?

:::answer
The cost depends on how evenly the pivot splits the data. A pivot that is always the minimum or maximum leaves one side empty and the other with n−1 items, so there are n levels instead of log n. Random or median-of-three pivots make that split extremely unlikely, which is why the average case is O(n log n).
:::

## Exercise

Write \`sort_people(people)\` that takes a list of \`(name, age)\` tuples and returns them sorted by age ascending, then by name alphabetically for equal ages, without changing the input list. Then implement merge sort and verify it against \`sorted\` on 100 random lists.

## Further reading

- [Python docs: Sorting HOW TO](https://docs.python.org/3/howto/sorting.html)
- [Python docs: list.sort](https://docs.python.org/3/library/stdtypes.html#list.sort)
- [Python docs: operator.itemgetter](https://docs.python.org/3/library/operator.html#operator.itemgetter)`,
    },
    {
      slug: "hashing-and-stacks",
      title: "Hash maps, sets, stacks and queues",
      minutes: 22,
      summary: "The two structures that answer most interview questions in one pass.",
      content: `## Why this matters

Hash maps turn "have I seen this before?" from a scan into a lookup, which is how a large share of O(n²) interview solutions become O(n). Stacks model anything nested — brackets, undo history, the call stack itself — and queues model anything processed in arrival order, from print jobs to breadth-first search. Between them they cover most of the data-structure questions you will meet at this level.

## How a hash table works

A hash table stores key-value pairs in an array of buckets. A hash function turns the key into an index; the value goes in that bucket. Two different keys can hash to the same bucket — a **collision** — so the table either chains entries in a list or probes for the next free slot. Python's \`dict\` uses open addressing with a good hash and keeps the load factor below about two thirds, which is why lookups are average O(1). If every key collided, a lookup would degrade to O(n).

Keys must be **hashable**, which in practice means immutable: numbers, strings, tuples of hashables. A list cannot be a key because it can change after insertion, which would break the bucket it was stored in.

~~~python
locations = {("London", "UK"): 51.5, ("Paris", "FR"): 48.9}
print(locations[("London", "UK")])   # 51.5

try:
    {[1, 2]: "list key"}
except TypeError as error:
    print(type(error).__name__)   # TypeError
~~~

## Dict and set operations

\`dict.get\` returns a default instead of raising, \`setdefault\` inserts only when the key is missing, and \`Counter\` counts in one pass. Use \`in\` for membership rather than catching \`KeyError\`.

~~~python
counts = {}
for word in ["to", "be", "or", "not", "to", "be"]:
    counts[word] = counts.get(word, 0) + 1

print(counts)
print(counts.get("question", 0))   # 0
print(set(counts))                 # {'to', 'be', 'or', 'not'}
~~~

Sets answer membership, deduplication and intersection questions directly: \`a & b\` is intersection, \`a | b\` is union, \`a - b\` is difference. Their cost is average O(1) per operation.

## Two sum in one pass

The canonical hash-map win. For each value, check whether its complement is already in the map; if it is, you have both indices. One pass, O(n) time and O(n) space, instead of checking every pair.

~~~python
def two_sum(nums, target):
    seen = {}
    for index, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return (seen[needed], index)
        seen[value] = index
    return None

print(two_sum([2, 7, 11, 15], 9))   # (0, 1)
print(two_sum([1, 2, 3], 100))      # None
~~~

## Counting patterns

\`Counter\` gives frequencies, \`most_common\` gives the top k, and a second pass finds the first unique character. The second pass is what preserves order; counting alone does not tell you which character came first.

~~~python
from collections import Counter

print(Counter("mississippi").most_common(2))
# [('s', 4), ('i', 4)]
~~~

## Stacks — last in, first out

A stack supports \`push\` and \`pop\` at one end. Python's list is a stack: \`append\` pushes and \`pop()\` removes the most recent item in O(1). Use a stack whenever the most recent unfinished thing is the next thing to handle: matching brackets, undo, depth-first traversal, expression evaluation.

~~~python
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

print(is_balanced("{[()]}"))   # True
print(is_balanced("(]"))       # False
print(is_balanced("(("))       # False
~~~

The final \`not stack\` catches unclosed openers. Forgetting it is the most common bracket bug.

A **monotonic stack** keeps its values in order and solves "next greater element" in one pass. Each index is pushed once and popped once, so the total is O(n):

~~~python
def next_greater(nums):
    result = [-1] * len(nums)
    stack = []
    for index, value in enumerate(nums):
        while stack and nums[stack[-1]] < value:
            result[stack.pop()] = value
        stack.append(index)
    return result

print(next_greater([2, 1, 3]))   # [3, 3, -1]
~~~

## Queues and deques

A queue is first in, first out. \`list.pop(0)\` implements it but costs O(n) per removal. \`collections.deque\` gives O(1) appends and pops at both ends:

~~~python
from collections import deque

queue = deque(["a", "b"])
queue.append("c")
print(queue.popleft())   # a
print(list(queue))       # ['b', 'c']
~~~

Breadth-first search, task schedulers and sliding-window maxima all rely on a deque.

> Whenever a problem says "has this been seen", reach for a set or dict. Whenever it says "most recent", "matching opener" or "undo", reach for a stack.

## Common mistakes

- Using a list as a dictionary key. It is unhashable; convert it to a tuple first.
- Adding or removing dict keys while iterating over it. Python raises \`RuntimeError\`; iterate over \`list(counts)\` or build a new dict.
- Using \`list.pop(0)\` as a queue. Each removal shifts every remaining element, so the loop is O(n²).
- Checking \`if key in counts\` and then indexing, instead of using \`counts.get(key, 0)\`. The two-step version has a race in concurrent code and is noisier to read.

## What to notice

- A hash map replaces the inner loop of a pair search with a lookup, which is how two sum becomes O(n).
- Keys must be immutable and hashable; a list cannot be a key, a tuple of hashables can.
- \`deque.popleft()\` is O(1) while \`list.pop(0)\` is O(n), and a monotonic stack solves next-greater in one pass because each index is pushed and popped once.

## Interview corner

### How can a hash table be O(1) if collisions exist?

:::answer
O(1) is the average case under a good hash function and a bounded load factor. Collisions are resolved by chaining or probing, so a lookup inspects a small constant number of entries on average. In the worst case every key lands in one bucket and lookup becomes O(n), which is why real implementations resize before the table gets too full.
:::

### When would you use a stack instead of a queue?

:::answer
A stack when the most recent item is the next one to process: nested brackets, undo, expression evaluation, iterative DFS. A queue when arrival order is the fairness rule: BFS levels, print jobs, request buffering. The choice is about which end you remove from, not about performance.
:::

### What is the difference between a dict and a set in Python?

:::answer
A dict maps keys to values; a set stores keys only. Both use a hash table, so membership is average O(1) and keys must be hashable. A set uses less memory per item and supports union, intersection and difference, which is why it is the right tool for deduplication and "seen" tracking.
:::

## Exercise

Write \`first_unique(text)\` that returns the first character that appears exactly once, or \`None\`, in O(n). Then write \`eval_postfix(expr)\` that evaluates a postfix expression such as \`"3 4 + 2 *"\` using a stack. Both should handle empty input without crashing.

## Further reading

- [Python tutorial: Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)
- [Python docs: collections](https://docs.python.org/3/library/collections.html)
- [Python docs: set types](https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset)`,
    },
    {
      slug: "trees-and-graphs",
      title: "Trees, graphs and search",
      minutes: 24,
      summary: "Traversals, binary search trees, BFS, DFS and shortest paths.",
      content: `## Why this matters

Trees describe hierarchies: the DOM, a file system, an org chart, a decision tree. Graphs describe relationships: roads, dependencies, friendships, the links between web pages. Traversal is the foundation of search, scheduling and dependency resolution, and BFS and DFS are the two loops that every graph question builds on. This lesson gives you both, plus the shortest-path algorithm that follows from BFS.

## Tree vocabulary and a node

A tree is a set of nodes connected by edges with no cycles. One node is the **root**; nodes with no children are **leaves**. The **depth** of a node is the number of edges from the root; the **height** of a tree is the maximum depth. A binary tree gives each node at most two children.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def in_order(node, out=None):
    out = [] if out is None else out
    if node:
        in_order(node.left, out)
        out.append(node.value)
        in_order(node.right, out)
    return out

def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node.left), depth(node.right))

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))
print(in_order(root))   # [1, 2, 3, 4, 5, 6, 7]
print(depth(root))      # 3
~~~

## The three depth-first traversals

The only difference between them is where the visit happens relative to the recursive calls:

- **Pre-order**: node, left, right. Useful for copying a tree or serialising it.
- **In-order**: left, node, right. On a binary search tree this yields sorted values.
- **Post-order**: left, right, node. Useful when children must be processed before the parent, such as deleting a tree or evaluating an expression.

All three visit every node once, so they are O(n) time and O(height) stack space.

## Binary search trees

A binary search tree keeps every value in the left subtree smaller than the node and every value in the right subtree larger. Search, insert and delete then follow one path from root to leaf: O(log n) when the tree is balanced, O(n) when it degenerates into a linked list.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def search(node, target):
    while node:
        if target == node.value:
            return True
        node = node.left if target < node.value else node.right
    return False

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))
print(search(root, 5))   # True
print(search(root, 8))   # False
~~~

Inserting sorted data into an unbalanced BST produces exactly that degenerate list. Balanced trees (AVL, red-black) exist to prevent it; Python's standard library has no built-in balanced tree, which is why \`bisect\` on a sorted list or a heap is often the practical choice.

## Graphs: adjacency lists

A graph is nodes plus edges, with no root and no parent-child rule. The usual representation is a dictionary from each node to its neighbours. Directed edges have a direction; weighted edges carry a cost.

~~~python
from collections import deque

graph = {
    "a": ["b", "c"],
    "b": ["d"],
    "c": ["d"],
    "d": [],
}

def bfs(graph, start):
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
    visited = set() if visited is None else visited
    visited.add(start)
    for neighbour in graph[start]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
    return visited

print(bfs(graph, "a"))            # ['a', 'b', 'c', 'd']
print(sorted(dfs(graph, "a")))    # ['a', 'b', 'c', 'd']
~~~

Both traversals are O(V + E): every node is visited once and every edge examined once. BFS uses a queue and explores level by level; DFS uses recursion (or a stack) and goes as deep as possible before backtracking.

## BFS finds shortest paths in unweighted graphs

Because BFS visits nodes in order of distance from the start, the first time it reaches the goal it has found a shortest path. Keep a parent map to reconstruct the route.

~~~python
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

graph = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
print(shortest_path(graph, "a", "d"))   # ['a', 'b', 'd']
~~~

## Weighted graphs and Dijkstra

When edges have different costs, BFS is no longer correct: the path with the fewest edges may not be the cheapest. Dijkstra's algorithm always expands the cheapest known node, using a min-heap. Its cost is O((V + E) log V) with a binary heap, and it requires non-negative edge weights.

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

weighted = {"a": {"b": 1, "c": 4}, "b": {"c": 2}, "c": {}}
print(dijkstra(weighted, "a"))   # {'a': 0, 'b': 1, 'c': 3}
~~~

> Draw the graph before writing code. A large share of graph bugs are modelling bugs: an edge points the wrong way, or a node is missing from the dictionary.

## Common mistakes

- Forgetting the \`visited\` set. A cycle then makes BFS or DFS loop forever.
- Marking a node visited when it is popped instead of when it is pushed. It still works, but the queue can hold duplicates and grow much larger.
- Recursing into \`node.left\` without checking for \`None\`. Every traversal needs the empty-tree base case.
- Validating a binary search tree only against its parent. A node deep in the right subtree can still be smaller than an ancestor; pass down the allowed range.

## What to notice

- In-order traversal of a binary search tree returns sorted values, and search stays O(log n) only while the tree is balanced.
- BFS and DFS are both O(V + E); BFS gives the shortest path when every edge costs the same.
- The \`visited\` set is what stops a traversal from looping forever, and Dijkstra needs a priority queue plus non-negative weights.

## Interview corner

### When would you choose BFS over DFS?

:::answer
BFS when you need the shortest path in an unweighted graph, the minimum number of moves, or level-by-level information. DFS when you need to explore all paths, detect cycles, or compute something that depends on children before parents. Both are O(V + E); the choice is about the order you need, not speed.
:::

### How do you validate a binary search tree?

:::answer
Recurse with an allowed range per node: the left child must fall between the lower bound and the parent's value, the right child between the parent's value and the upper bound. Checking only parent-child order misses violations deeper in the tree. The alternative is an in-order traversal, which must be strictly increasing.
:::

### Why does Dijkstra need a priority queue?

:::answer
It must always expand the unvisited node with the smallest known distance. A plain queue would process nodes in insertion order and could finalise a distance that a later, cheaper path would improve. A min-heap returns the cheapest node in O(log V), giving O((V + E) log V) overall.
:::

## Exercise

Extend BFS to return the shortest path between two nodes as a list of nodes, or \`None\` when no path exists. Then write \`has_cycle(graph)\` for a directed graph using DFS with a \`visiting\` set for the current path and a \`done\` set for finished nodes.

## Further reading

- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python tutorial: Data Structures](https://docs.python.org/3/tutorial/datastructures.html)`,
    },
    {
      slug: "project-practice-set",
      title: "Project: a 15-problem practice set",
      minutes: 25,
      summary: "Turn the course into interview reps with a tracked, reviewed problem set.",
      content: `## Why this matters

Reading about two pointers does not make you able to use two pointers under time pressure. The gap between "I understand the lesson" and "I solved it in 25 minutes" is closed by practice with review, not by more reading. This project gives you a fixed set of 15 real problems, a schedule, starter code for a practice log, and full solutions for three representative problems so you can calibrate what a good answer looks like.

## The set

Solve these in order, grouped by the pattern each one trains. Search the exact titles on LeetCode; the numbers are included so you can confirm you have the right problem.

**Arrays and hashing (5)**

1. Two Sum (1)
2. Contains Duplicate (217)
3. Valid Anagram (242)
4. Top K Frequent Elements (347)
5. Product of Array Except Self (238)

**Two pointers (3)**

6. Valid Palindrome (125)
7. Two Sum II — Input Array Is Sorted (167)
8. 3Sum (15)

**Sliding window (2)**

9. Best Time to Buy and Sell Stock (121)
10. Longest Substring Without Repeating Characters (3)

**Stack and binary search (3)**

11. Valid Parentheses (20)
12. Binary Search (704)
13. Search Insert Position (35)

**Sorting and one dynamic-programming warm-up (2)**

14. Sort Colors (75)
15. Climbing Stairs (70)

Fifteen problems is deliberately small. The goal is to solve each one twice — once now, once after 48 hours — and to be able to explain the complexity without notes.

## The schedule

- **Week 1** — problems 1–5. One per day, 25 minutes on a timer.
- **Week 2** — problems 6–10. Write the pattern name at the top of each solution before coding.
- **Week 3** — problems 11–13, then re-solve two problems from week 1 without looking.
- **Week 4** — problems 14–15, then a timed set of three random problems in 75 minutes.

For each problem: read it twice, write the brute force in one sentence, name its complexity, then look for the pattern. Only after 25 minutes should you read a solution. After reading, close it and rewrite the solution from scratch.

## Requirements

1. A \`practice.py\` file with one function per problem, named after the problem in snake case.
2. A test block using \`assert\` for at least three cases per function, including an empty input or a single element.
3. A one-line comment above each function stating the time and space complexity.
4. A completed practice log (below) with minutes, pattern and whether you needed the solution.
5. A written explanation, in your own words, of the three problems you found hardest.

## Starter code

The practice log is deliberately simple: a dataclass, a summary function and a small report. Fill in \`summary\` and add your own attempts.

~~~python
from dataclasses import dataclass, field

@dataclass
class Attempt:
    problem: str
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False

def summary(attempts):
    """Return total solved, total minutes and the average minutes per solved problem."""
    solved = [a for a in attempts if a.solved]
    if not solved:
        return {"solved": 0, "minutes": 0, "average": 0}
    return {
        "solved": len(solved),
        "minutes": sum(a.minutes for a in attempts),
        "average": round(sum(a.minutes for a in solved) / len(solved), 1),
    }

attempts = [
    Attempt("Two Sum", "hashing", 18, True),
    Attempt("Valid Palindrome", "two pointers", 14, True),
    Attempt("3Sum", "two pointers", 31, False, True),
]

print(summary(attempts))
print([a.problem for a in attempts if not a.solved])
~~~

## Sample solutions

These are the level of clarity to aim for: a named pattern, a short function, a complexity note and runnable assertions.

**Two Sum — hash map, O(n) time, O(n) space.**

~~~python
def two_sum(nums, target):
    seen = {}
    for index, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return [seen[needed], index]
        seen[value] = index
    return []

assert two_sum([2, 7, 11, 15], 9) == [0, 1]
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([3, 3], 6) == [0, 1]
assert two_sum([], 1) == []
print("two_sum ok")
~~~

**Valid Parentheses — stack, O(n) time, O(n) space.**

~~~python
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for char in s:
        if char in "([{":
            stack.append(char)
        elif char in pairs:
            if not stack or stack.pop() != pairs[char]:
                return False
    return not stack

assert is_valid("()[]{}") is True
assert is_valid("(]") is False
assert is_valid("((") is False
assert is_valid("") is True
print("is_valid ok")
~~~

**Best Time to Buy and Sell Stock — one pass, O(n) time, O(1) space.**

~~~python
def max_profit(prices):
    lowest = float("inf")
    best = 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best

assert max_profit([7, 1, 5, 3, 6, 4]) == 5
assert max_profit([7, 6, 4, 3, 1]) == 0
assert max_profit([]) == 0
print("max_profit ok")
~~~

## Review routine

After each solved problem, answer four questions in one sentence each: what pattern was it, why does the pattern apply, what is the complexity, and what edge case almost broke it. If you cannot answer all four, you solved it by accident and should revisit it in two days.

## Common mistakes

- Grinding new problems every day without re-solving old ones. Recognition comes from repetition, not volume.
- Reading the solution after five minutes. Struggle for 25; the struggle is where the pattern is learned.
- Memorising code instead of the trigger. Remember "sorted input plus a pair → two pointers", not the exact loop.
- Skipping edge cases: empty input, one element, duplicates, all negatives, and a target that cannot be reached.

## What to notice

- Fifteen problems solved twice teach more than fifty skimmed once, because re-solving exposes what you only recognised rather than understood.
- Naming the pattern and complexity before coding is what transfers from one problem to the next.
- A practice log with minutes and "needed solution" turns vague progress into data you can act on.

## Interview corner

### What should you say before you start writing code in an interview?

:::answer
Restate the problem in your own words, confirm the input and output with an example, ask about size and edge cases, then state a brute-force approach and its complexity before proposing the optimised one. This gives the interviewer a chance to correct your assumptions early and shows how you think, which is often worth more than silent correct code.
:::

### What do you do when you are stuck mid-problem?

:::answer
Say what you know and where the block is, then try a smaller example by hand. Check whether sorting, a hash map, two pointers or a traversal changes the shape. If you still cannot proceed, state a brute force and its complexity — a working slow solution is a better signal than silence, and the interviewer may guide you from there.
:::

### Why re-solve a problem after 48 hours?

:::answer
The first solve is often guided by short-term memory of the approach. After two days, that memory has faded and you have to reconstruct the reasoning, which is the skill the interview tests. Problems you can still solve cold are genuinely learned; the ones you cannot show exactly what to review.
:::

## Exercise

Complete the practice log by adding \`average_minutes_by_pattern(attempts)\` returning a dictionary from pattern name to average minutes. Then solve problems 1–5 and record each attempt. Stretch: add a \`weakest_pattern(attempts)\` function that returns the pattern with the highest share of attempts that needed the solution.

## Further reading

- [Python docs: dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [Python docs: Sorting HOW TO](https://docs.python.org/3/howto/sorting.html)
- [Python wiki: TimeComplexity](https://wiki.python.org/moin/TimeComplexity)`,
    },
  ],
  test: [
    {
      question: "What is the average time complexity of `value in some_set`?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 0,
      explanation:
        "A set hashes the value and inspects one bucket, so membership is average O(1); a list would scan.",
      lesson: "complexity",
    },
    {
      question:
        "Two separate loops over the same n items, one after the other, have what complexity?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 2,
      explanation:
        "Sequential loops add: O(n) + O(n) is 2n, and Big-O drops the constant.",
      lesson: "complexity",
    },
    {
      question: "What does `nums.insert(0, value)` cost on a Python list of n items?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 2,
      explanation:
        "Every existing element shifts one slot to the right to make room at the front.",
      lesson: "arrays-and-two-pointers",
    },
    {
      question: "The sorted two-pointer pair-sum technique requires which property?",
      options: ["Unique values", "Sorted input", "Positive numbers only", "An even length"],
      answer: 1,
      explanation:
        "Order is what tells you which pointer to move when the sum is too small or too large.",
      lesson: "arrays-and-two-pointers",
    },
    {
      question: "Why is `\"\".join(parts)` preferred over repeated `result += part` in a loop?",
      options: [
        "It supports Unicode",
        "It builds the result in one pass instead of allocating on every step",
        "It sorts the parts",
        "It removes duplicates",
      ],
      answer: 1,
      explanation:
        "Each += can allocate a new string; join walks the pieces once and allocates the output once.",
      lesson: "strings",
    },
    {
      question: "How should two Python strings be compared for equal content?",
      options: ["With `is`", "With `==`", "With `id()`", "With `hash()`"],
      answer: 1,
      explanation:
        "`is` compares identity and may be true only for interned strings; `==` compares value.",
      lesson: "strings",
    },
    {
      question: "What happens if a recursive function has no reachable base case?",
      options: [
        "It returns None",
        "It runs until Python raises RecursionError",
        "It runs in O(1)",
        "The compiler rejects it",
      ],
      answer: 1,
      explanation:
        "Each call adds a frame; when the recursion limit is reached Python raises RecursionError.",
      lesson: "recursion",
    },
    {
      question: "What is the time complexity of naive recursive Fibonacci?",
      options: ["O(n)", "O(n log n)", "O(2ⁿ)", "O(n²)"],
      answer: 2,
      explanation:
        "The call tree branches twice per level and recomputes the same values on many branches.",
      lesson: "recursion",
    },
    {
      question: "What does `-7 // 2` evaluate to in Python?",
      options: ["-3", "-4", "3", "4"],
      answer: 1,
      explanation:
        "Floor division rounds towards negative infinity, so -3.5 floors to -4.",
      lesson: "basic-math",
    },
    {
      question: "Euclid's GCD algorithm runs in which complexity?",
      options: ["O(1)", "O(log min(a, b))", "O(n)", "O(n²)"],
      answer: 1,
      explanation:
        "The pair shrinks at least by half every two steps, the same halving argument as binary search.",
      lesson: "basic-math",
    },
    {
      question: "Binary search is only correct when the input is:",
      options: ["Sorted or monotonic", "All positive", "A list of integers", "Unique"],
      answer: 0,
      explanation:
        "The algorithm discards a half based on order, so unsorted data gives silently wrong answers.",
      lesson: "binary-search",
    },
    {
      question: "What does `bisect.bisect_left([1, 3, 3, 5], 3)` return?",
      options: ["0", "1", "2", "3"],
      answer: 1,
      explanation:
        "`bisect_left` returns the first index where 3 could be inserted, before the existing 3s.",
      lesson: "binary-search",
    },
    {
      question: "What extra space does merge sort need in the worst case?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 2,
      explanation:
        "Each merge builds a new list of the combined length, so the peak extra space is linear.",
      lesson: "sorting",
    },
    {
      question: "What does it mean that Python's `sorted` is stable?",
      options: [
        "It never changes the input",
        "It keeps equal items in their original relative order",
        "It runs in O(n)",
        "It only sorts numbers",
      ],
      answer: 1,
      explanation:
        "Stability lets you sort by one key and then another without losing the first ordering.",
      lesson: "sorting",
    },
    {
      question: "In the worst case, a hash-table lookup degrades to which complexity?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 2,
      explanation:
        "If every key collides into one bucket, the lookup scans all n entries.",
      lesson: "hashing-and-stacks",
    },
    {
      question: "Why use `collections.deque` instead of a list as a queue?",
      options: [
        "It stores keys and values",
        "`popleft` is O(1) while `list.pop(0)` is O(n)",
        "It sorts automatically",
        "It uses less memory per item",
      ],
      answer: 1,
      explanation:
        "Removing the first list element shifts every other element; a deque removes from either end in O(1).",
      lesson: "hashing-and-stacks",
    },
    {
      question: "Which traversal finds a shortest path in an unweighted graph?",
      options: ["DFS", "BFS", "In-order", "Post-order"],
      answer: 1,
      explanation:
        "BFS visits nodes in order of distance, so the goal is first reached by a shortest path.",
      lesson: "trees-and-graphs",
    },
    {
      question: "Why does a graph traversal need a visited set?",
      options: [
        "To sort the nodes",
        "To avoid revisiting nodes and looping forever on a cycle",
        "To store edge weights",
        "To find the root",
      ],
      answer: 1,
      explanation:
        "Without it, a cycle sends the traversal around the same nodes indefinitely.",
      lesson: "trees-and-graphs",
    },
  ],
  cheatSheet: `## Complexity

- O(1) index or hash lookup; O(log n) halving; O(n) one pass; O(n log n) sorting; O(n²) nested loops; O(2ⁿ) subsets.
- Sequential loops add, nested loops multiply, halving loops are logarithmic.
- Space counts extra memory plus recursion depth. A Python list \`append\` is amortised O(1); \`insert(0, x)\` is O(n).

## Arrays and strings

~~~python
nums[left], nums[right] = nums[right], nums[left]   # swap
nums.append(x)          # O(1) amortised
nums.insert(0, x)       # O(n)
nums[i:j]               # copy, O(j-i)
" ".join(parts)         # build text in one pass
text[::-1]              # reversed copy, O(n)
~~~

- Opposite-end pair-sum needs sorted data; same-direction pointers do not. Window: grow right, shrink left with a \`while\`; both pointers only move forward.
- Strings are immutable; compare with \`==\`, not \`is\`.
- Palindrome: compare ends and move inwards. Anagram: count with \`Counter\` (O(n)) or sort both (O(n log n)).

## Recursion

- Base case first, then a call on strictly smaller input.
- Depth costs stack space; \`sys.getrecursionlimit()\` is about 1000 and there is no tail-call optimisation.
- Cache repeated subproblems with a dict or \`functools.lru_cache\`.

## Maths

~~~python
n % 10, n //= 10        # walk digits
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
lcm = a // gcd(a, b) * b
~~~

- Primes: test divisors while \`i * i <= n\`; sieve marks multiples from \`p * p\` in O(n log log n).
- \`-7 // 2 == -4\` and \`-7 % 2 == 1\` in Python.

## Searching and sorting

~~~python
def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
~~~

- Lower bound: half-open range, \`right = mid\`; use \`bisect_left\` / \`bisect_right\`.
- Merge sort O(n log n) time, O(n) space, stable. Quick sort average O(n log n), worst O(n²) with bad pivots.
- Python: \`sorted(xs, key=...)\` returns a list; \`xs.sort()\` is in place and returns \`None\`. Both are stable Timsort.

## Hash maps, stacks and queues

- \`dict.get(key, default)\`, \`Counter\`, \`set\` for seen-values; keys must be hashable (immutable).
- Stack: list \`append\` / \`pop\`. Queue: \`collections.deque\` \`append\` / \`popleft\`.
- Balanced brackets: push openers, pop and compare on closers, finish with an empty stack.
- Monotonic stack: each index pushed and popped once, total O(n).

## Trees and graphs

- In-order on a BST is sorted. Pre-order copies, post-order processes children first.
- BFS uses a queue and gives shortest paths when edges are unweighted; DFS uses recursion or a stack.
- Both are O(V + E); always keep a \`visited\` set.
- Weighted shortest path: Dijkstra with \`heapq\`, non-negative weights, O((V + E) log V).

## Interview routine

1. Restate the problem, confirm input and output, ask about size and edge cases.
2. State the brute force and its complexity.
3. Name the pattern: hash map, two pointers, window, stack, binary search, traversal.
4. Code, then test empty, single, duplicate and negative inputs.
5. State final time and space complexity out loud.`,
};
