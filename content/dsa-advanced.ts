import type { Course } from "@/lib/types";

export const dsaAdvanced: Course = {
  slug: "dsa-advanced",
  title: "DSA Advanced",
  glyph: "DP",
  category: "Computer Science",
  level: "Advanced",
  blurb:
    "Backtracking, greedy, dynamic programming, tries, union-find and weighted graphs — the patterns behind hard interview questions.",
  description:
    "The third of three DSA levels. Move from recognising a pattern to proving one: search trees and pruning, exchange arguments for greedy, the full dynamic-programming toolkit from memoisation to knapsack, prefix trees, disjoint sets and shortest paths. Finish with a structured 18-problem mock-interview set and a written review routine.",
  cheatSheetIntro:
    "Every recurrence, template and complexity bound from DSA Advanced on one printable page.",
  audience:
    "Learners who have finished DSA Beginner and DSA Intermediate, or who can already write arrays, hashing, trees and BFS/DFS solutions in Python and want to handle medium and hard interview questions without hints.",
  tags: ["algorithms", "interviews", "dynamic-programming", "graphs", "python"],
  outcomes: [
    "Write a backtracking solution with correct choose/explore/unchoose state handling",
    "Prove a greedy choice with an exchange argument, and recognise when greedy fails",
    "Derive a DP state, transition and base case, then choose memoisation or tabulation",
    "Solve knapsack, LIS, LCS and edit-distance variants from the recurrence up",
    "Implement a trie, union-find with path compression and Dijkstra with a heap",
    "Work through an 18-problem advanced set and explain each complexity out loud",
  ],
  lessons: [
    {
      slug: "backtracking",
      title: "Backtracking and search trees",
      minutes: 24,
      summary: "Choose, explore, unchoose — and prune the branches that cannot work.",
      content: `## Why this matters

Some problems have no formula: you have to try possibilities and undo the ones that fail. Subsets, permutations, combinations, word search, Sudoku and N-Queens are all the same shape. Interviewers use them because a correct backtracking solution proves you can manage state across recursion — and because the difference between an accepted answer and a time-limit failure is usually one pruning line, not a different algorithm.

## The template

Every backtracking function does three things at each step: **choose** a candidate, **explore** the consequences, then **unchoose** so the next candidate starts from the same state. The subsets problem makes the structure visible, because every node of the search tree is a valid answer.

~~~python
def subsets(nums):
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])          # every node is a valid subset
        for index in range(start, len(nums)):
            path.append(nums[index])    # choose
            backtrack(index + 1)        # explore
            path.pop()                  # unchoose

    backtrack(0)
    return result

print(subsets([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
~~~

The \`start\` index is what prevents duplicates. Without it, the loop would consider \`1\` again after choosing \`2\`, and the same subset would appear in several orders.

## Permutations and a used array

When order matters, each element may appear at every level, so the constraint is "not already in the current path" rather than "after this index". A boolean \`used\` array keeps that check O(1).

~~~python
def permutations(nums):
    result = []
    path = []
    used = [False] * len(nums)

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for index, value in enumerate(nums):
            if used[index]:
                continue
            used[index] = True          # choose
            path.append(value)
            backtrack()
            path.pop()                  # unchoose
            used[index] = False

    backtrack()
    return result

print(permutations([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
~~~

There are n! leaves and each leaf copies a path of length n, so the total work is O(n · n!). That bound is worth saying out loud before you code, because it tells the interviewer you know the input has to stay small.

## Pruning: stop before the branch dies

Pruning skips a branch as soon as it cannot produce a valid answer. Sorting the candidates first turns "this candidate is too large" into "every later candidate is too large", so the loop can \`break\` instead of continuing.

~~~python
def combination_sum(candidates, target):
    candidates = sorted(candidates)
    result = []
    path = []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for index in range(start, len(candidates)):
            value = candidates[index]
            if value > remaining:       # sorted: everything later is larger
                break
            path.append(value)
            backtrack(index, remaining - value)   # reuse allowed: same index
            path.pop()

    backtrack(0, target)
    return result

print(combination_sum([2, 3, 6, 7], 7))   # [[2, 2, 3], [7]]
~~~

Passing \`index\` rather than \`index + 1\` allows the same value to be reused; passing \`index + 1\` would turn this into the "each candidate once" variant.

## Constraint sets instead of scanning

For N-Queens, checking a column or diagonal by scanning the board makes each placement O(n). Three sets make it O(1): a column is used, a \`r - c\` diagonal is used, or a \`r + c\` anti-diagonal is used.

~~~python
def count_queens(n):
    columns = set()
    diagonals = set()      # r - c
    anti = set()           # r + c

    def place(row):
        if row == n:
            return 1
        total = 0
        for column in range(n):
            if (column in columns or row - column in diagonals
                    or row + column in anti):
                continue
            columns.add(column)
            diagonals.add(row - column)
            anti.add(row + column)
            total += place(row + 1)
            columns.remove(column)
            diagonals.remove(row - column)
            anti.remove(row + column)
        return total

    return place(0)

print(count_queens(4))   # 2
print(count_queens(8))   # 92
~~~

The undo step uses the same expressions that were added. A common bug is to recompute \`row - column\` after the recursion when \`row\` has changed — it has not changed here because it is a parameter, but the habit of storing the key in a local variable is safer in loops that mutate the index.

## Common mistakes

- Appending \`path\` instead of \`path[:]\`. The list is mutated later, so every stored answer ends up empty or wrong.
- Forgetting to undo a choice on one exit path, which leaks state into sibling branches.
- Looping over \`range(len(nums))\` for combinations instead of \`range(start, len(nums))\`, which produces duplicates in different orders.
- Pruning with \`break\` on unsorted input. \`[7, 2, 6]\` with a remaining target of 5 stops at 7 and never sees 2.

## What to notice

- The recursion tree, not the input, sets the complexity: 2ⁿ nodes for subsets, n! leaves for permutations, and pruning only removes branches that cannot succeed.
- Copying the path is O(k) per answer; that cost is usually small next to the size of the search tree, but it is part of the total.
- Sorting before searching is what makes early termination correct, and it costs O(n log n) once.

## Interview corner

### How do you avoid duplicate combinations when the input contains duplicates?

:::answer
Sort the array, then skip a candidate when it equals the previous one at the same recursion level: \`if index > start and nums[index] == nums[index - 1]: continue\`. Equal values at the same level lead to identical branches, so skipping them removes duplicates without removing valid combinations. Skipping across levels would be wrong, because different levels reuse the same value legitimately.
:::

### Why must you copy the path before adding it to the results?

:::answer
\`result.append(path)\` stores a reference to the single list that the recursion keeps mutating. When the call returns, the list is popped back to empty, so every result points at the same empty list. \`path[:]\` or \`list(path)\` stores a snapshot of the current contents.
:::

### How do you estimate the complexity of a backtracking solution?

:::answer
Count the nodes and the work per node. Subsets branch into two decisions per element, giving 2ⁿ nodes; permutations have n! leaves and a depth of n; N-Queens places one queen per row with at most n choices per row. Then multiply by the cost of copying or checking at each node. State the bound as exponential and say which parameter drives it, rather than claiming a polynomial time.
:::

## Exercise

Write \`combination_sum2(candidates, target)\` where each candidate may be used **once** and the input can contain duplicates, returning unique combinations. Then write \`partition(s)\` that returns every way to split a string into palindromic substrings, so \`"aab"\` gives \`[["a", "a", "b"], ["aa", "b"]]\`. Both should prune as early as possible.

## Further reading

- [Python docs: itertools](https://docs.python.org/3/library/itertools.html)
- [Python docs: sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit)`,
    },
    {
      slug: "greedy",
      title: "Greedy choice and exchange arguments",
      minutes: 22,
      summary: "When taking the locally best option is provably safe — and when it is not.",
      content: `## Why this matters

Greedy algorithms are short, fast and easy to get wrong. The interview risk is not writing one; it is claiming one is correct because it passes the examples. Interviewers push back with a counterexample or ask you to justify the choice. Being able to give an exchange argument — "any optimal solution can be transformed to include this choice without getting worse" — is what turns a guess into an answer.

## What makes a greedy choice safe

Two properties must hold. The **greedy choice property**: some optimal solution contains the choice you are about to make. **Optimal substructure**: after making it, the remaining problem has the same shape. If either fails, the algorithm can be locally optimal and globally wrong, which is exactly when dynamic programming is needed instead.

## Interval scheduling

The classic proof-by-exchange problem: given meetings with start and end times, keep the largest number that do not overlap. Sorting by end time and taking every meeting that starts after the last chosen end is optimal.

~~~python
def max_meetings(intervals):
    intervals = sorted(intervals, key=lambda pair: pair[1])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9),
            (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]
print(max_meetings(meetings))   # 4
~~~

Sorting by start time or by duration feels reasonable and fails. Exchanging the first chosen meeting for the one with the earliest end frees at least as much room for everything after it, so the earliest-ending choice is always safe.

## Jump game

Greedy does not always mean "sort". Here the state is the furthest index reachable so far, and one pass is enough.

~~~python
def can_jump(nums):
    reach = 0
    for index, step in enumerate(nums):
        if index > reach:
            return False
        reach = max(reach, index + step)
    return True

print(can_jump([2, 3, 1, 1, 4]))   # True
print(can_jump([3, 2, 1, 0, 4]))   # False
~~~

The loop stops the moment an index is unreachable, so a zero in the middle cuts the search short. The invariant is that every index up to \`reach\` can be reached; extending \`reach\` keeps it true.

## Gas station

A circular route works when total gas covers total cost, and the start is the station after the last point where the running tank went negative.

~~~python
def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = 0
    tank = 0
    for station in range(len(gas)):
        tank += gas[station] - cost[station]
        if tank < 0:
            start = station + 1
            tank = 0
    return start

print(can_complete_circuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]))   # 3
print(can_complete_circuit([2, 3, 4], [3, 4, 3]))               # -1
~~~

Why it is safe to restart after a failure: no station inside the failed segment can be the start, because each of them was reachable with a non-negative tank and still the segment ended negative. The total check guarantees the surviving start completes the circle.

## When greedy fails

Coin change with arbitrary denominations is the standard counterexample. Taking the largest coin first is optimal for 1, 5, 10, 25 and wrong for 1, 3, 4.

~~~python
def greedy_coins(coins, amount):
    coins = sorted(coins, reverse=True)
    count = 0
    for coin in coins:
        count += amount // coin
        amount %= coin
    return count

print(greedy_coins([1, 5, 10, 25], 30))   # 2  (25 + 5)
print(greedy_coins([1, 3, 4], 6))         # 3  (4 + 1 + 1), but 3 + 3 needs 2
~~~

If you cannot state an exchange argument, assume greedy is unsafe and write the DP. A counterexample in an interview is worth more than a hand-wave, and it takes ten seconds to find one on paper.

## Common mistakes

- Sorting by the wrong key. For maximum non-overlapping intervals the end time is the key; for merging intervals the start time is.
- Proving correctness with two examples. Greedy failures are often on the fourth or fifth case.
- Forgetting the global feasibility check, as in gas station, where the total decides whether any start exists.
- Recomputing a running maximum or minimum from scratch inside the loop, turning O(n) into O(n²).

## What to notice

- The exchange argument is the proof: replace the first choice in an optimal solution with the greedy choice and show the result is still feasible and no worse.
- A greedy pass usually keeps one number — the furthest reach, the last end, the running tank — rather than a table.
- Greedy is a special case of DP where the optimal choice at each state is known in advance; when that is not true, the table is required.

## Interview corner

### How do you justify a greedy algorithm in an interview?

:::answer
State the choice, then give an exchange argument: take an optimal solution that differs from yours at the first decision, swap in your choice, and show the solution stays valid and its value does not get worse. Repeat until the optimal solution matches yours. If the swap can make things worse, the greedy choice is not safe and you need DP or a different ordering.
:::

### Why does interval scheduling sort by end time rather than start time?

:::answer
Choosing the meeting that ends earliest leaves the largest possible remaining window, so it can never block more future meetings than any other first choice. Sorting by start can pick a long meeting that begins early and ends late, leaving no room for several shorter ones.
:::

### How do you decide between greedy and dynamic programming?

:::answer
Try to write the exchange argument. If every locally best choice can be shown to belong to some optimal solution, greedy works and is usually O(n log n) with sorting. If a choice depends on future values, or a counterexample appears, define states and use DP. Coin change and 0/1 knapsack are the standard cases where greedy looks plausible and fails.
:::

## Exercise

Write \`merge_intervals(intervals)\` that merges every overlapping range, and \`erase_overlap_intervals(intervals)\` that returns the minimum number of intervals to remove so the rest do not overlap. The first sorts by start, the second by end; explain why the keys differ.

## Further reading

- [Python docs: sorting how-to](https://docs.python.org/3/howto/sorting.html)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)`,
    },
    {
      slug: "dp-thinking",
      title: "Dynamic programming: states, transitions, base cases",
      minutes: 24,
      summary: "Turn a recursive solution with repeated work into a table you can reason about.",
      content: `## Why this matters

Dynamic programming is the topic that separates candidates who memorised solutions from candidates who can derive them. Every DP answer has the same four parts: a state, a transition, a base case and an order of evaluation. Once you can name those four for a new problem, the code is short. The hard part is choosing the state, and that is a skill you build by writing the recurrence in words first.

## Two signals: overlapping subproblems and optimal substructure

Naive Fibonacci shows both. The recursion is correct, but it recomputes the same values on different branches — overlapping subproblems. And the best answer for n is built from the best answers for n−1 and n−2 — optimal substructure.

~~~python
calls = 0

def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

def fib_memo(n, memo=None):
    memo = {} if memo is None else memo
    if n in memo:
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]

print(fib(15), calls)          # 610 1973
print(fib_memo(200) > 10**40)  # True, computed instantly
~~~

The naive version makes 1,973 calls for n = 15. The memoised version makes two calls per value, so O(n) total. Memoisation keeps the recursive shape and adds a cache; tabulation removes the recursion and fills an array.

## From memoisation to tabulation

Climbing stairs: each step comes from the previous step or the one before it. Writing the recurrence as \`ways(n) = ways(n - 1) + ways(n - 2)\` makes the table obvious, and only two values are ever needed.

~~~python
def climb_stairs(n):
    if n <= 2:
        return n
    two_back, one_back = 1, 2
    for step in range(3, n + 1):
        two_back, one_back = one_back, two_back + one_back
    return one_back

print([climb_stairs(n) for n in range(1, 8)])   # [1, 2, 3, 5, 8, 13, 21]
~~~

Two variables instead of an array is a space optimisation, not a different algorithm. Write the array version first when you are deriving; compress it only after the recurrence is right.

## Choosing the state

The state must contain everything the future needs and nothing else. For "minimum cost to reach the top of the stairs", the state is the step index: the cheapest way to stand on step i depends only on i.

~~~python
def min_cost_climbing(cost):
    two_back = one_back = 0        # dp[0], dp[1]
    for step in range(2, len(cost) + 1):
        current = min(one_back + cost[step - 1], two_back + cost[step - 2])
        two_back, one_back = one_back, current
    return one_back

print(min_cost_climbing([10, 15, 20]))   # 15
print(min_cost_climbing([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]))   # 6
~~~

A useful habit: write the state as a sentence. "dp[i] is the minimum cost to reach step i" is checkable. "dp[i] is the cost so far" is not, because "so far" hides which decisions are still open.

## Two dimensions appear quickly

Counting paths in a grid needs both coordinates, because the answer at a cell depends on the cell above and the cell to the left. Starting with a one-row table and updating it left to right is the standard space optimisation.

~~~python
def unique_paths(rows, cols):
    dp = [1] * cols
    for _ in range(1, rows):
        for column in range(1, cols):
            dp[column] += dp[column - 1]
    return dp[-1]

print(unique_paths(3, 7))   # 28
~~~

\`dp[column]\` before the update is the value from the row above; \`dp[column - 1]\` after the update is the value from the current row. That one line is the whole recurrence.

## A derivation checklist

1. Define the state in one sentence.
2. Write the transition as a formula using smaller states.
3. Write the base cases, including the empty input.
4. Choose the evaluation order so dependencies are ready.
5. Decide the final answer: the last cell, the maximum over the table, or a specific state.
6. Optimise space only after the answer is correct.

## Common mistakes

- Starting to code before writing the recurrence. The code then encodes an unfinished idea and edge cases multiply.
- A state that forgets a constraint. If "whether the previous item was taken" matters, it belongs in the state, not in a comment.
- Indexing base cases off by one, especially for empty strings and zero amounts.
- Compressing space before the table version works, then debugging two bugs at once.

## What to notice

- Memoisation is top-down: recursion plus a cache, O(states × transitions) time and O(states) space including the call stack.
- Tabulation is bottom-up: an explicit order and a table, which removes recursion depth limits and often allows space compression.
- The number of states times the work per state is the time complexity; saying that formula is a complete complexity answer.

## Interview corner

### How do you recognise that a problem is dynamic programming?

:::answer
Look for a choice at each step plus a question about the best, count or feasibility of a combination, where the same subproblem appears in different branches. If a greedy exchange argument fails and a brute force would revisit states, define the state and try a recurrence. Keywords such as "number of ways", "minimum cost", "longest" and "can you partition" are hints, not proof.
:::

### When would you use memoisation instead of tabulation?

:::answer
Memoisation when only some states are reachable, when the recurrence is easier to express recursively, or when you want to write the brute force first and add a cache. Tabulation when the state space is dense, when recursion depth could overflow, or when a rolling array can cut memory. Both have the same asymptotic time; the constant factors and the space differ.
:::

### What is wrong with caching on a mutable argument?

:::answer
A cache key must capture everything the result depends on. Caching on a list index while the list contents change returns stale answers, and caching on a mutable object raises an error in Python because it is unhashable. Use an immutable key such as a tuple, or make the dependency explicit in the state.
:::

## Exercise

Write \`tribonacci(n)\` where T0 = 0, T1 = 1, T2 = 1 and each later term is the sum of the previous three, using O(1) space. Then write \`max_subarray(nums)\` (Kadane's algorithm) that returns the largest sum of any contiguous subarray, and explain in one sentence what its DP state means.

## Further reading

- [Python docs: functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)
- [Python docs: sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit)`,
    },
    {
      slug: "dp-one-dimensional",
      title: "One-dimensional DP",
      minutes: 24,
      summary: "House robber, coin change, decode ways and word break on a single array.",
      content: `## Why this matters

Most DP interview questions fit in one array. The state is an index, the transition looks back one or two steps, and the answer is the last cell. Practising this family until the recurrence is automatic frees your attention for the part that actually varies: what the state has to remember. Get that wrong and no amount of code will save the solution.

## Include or skip

House robber is the cleanest include/skip problem: you cannot take two adjacent houses, so at each house you either take it and add the best answer two houses back, or skip it and keep the best answer one house back. Two variables are enough because the recurrence only looks back two places.

~~~python
def rob(houses):
    take = skip = 0
    for value in houses:
        take, skip = skip + value, max(skip, take)
    return max(take, skip)

print(rob([2, 7, 9, 3, 1]))   # 12
print(rob([2, 1, 1, 2]))      # 4
print(rob([]))                # 0
~~~

After the update, \`take\` is the best total that includes the current house and \`skip\` is the best total that does not. Swapping the assignment order would use the new \`take\` while computing \`skip\`, which is a silent wrong answer rather than a crash.

## Unreachable is not zero

Coin change asks for the fewest coins that add to an amount. Zero is a real answer for amount 0, so it cannot also mean "impossible". Use a sentinel larger than any possible answer, then translate it back to -1 at the end.

~~~python
def min_coins(coins, amount):
    unreachable = amount + 1
    dp = [0] + [unreachable] * amount
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                dp[value] = min(dp[value], dp[value - coin] + 1)
    return -1 if dp[amount] == unreachable else dp[amount]

print(min_coins([1, 2, 5], 11))   # 3
print(min_coins([2], 3))          # -1
print(min_coins([1], 0))          # 0
~~~

The loop order does not matter when you only need a minimum, because each \`dp[value]\` is a complete answer on its own. It matters when you count combinations, which the knapsack lesson covers.

## Transitions that read two characters

Decode ways maps digits to letters, and the valid pieces are one digit (1-9) or two digits (10-26). Zero cannot stand alone, which is the edge case that breaks most first attempts.

~~~python
def num_decodings(s):
    if not s or s[0] == "0":
        return 0
    two_back, one_back = 1, 1       # dp[i-2], dp[i-1]
    for i in range(1, len(s)):
        current = 0
        if s[i] != "0":
            current += one_back
        if 10 <= int(s[i - 1:i + 1]) <= 26:
            current += two_back
        two_back, one_back = one_back, current
    return one_back

print(num_decodings("12"))    # 2   (AB or L)
print(num_decodings("226"))   # 3   (BZ, VF, BBF)
print(num_decodings("06"))    # 0
print(num_decodings("10"))    # 1
~~~

\`two_back\` means "ways to decode the prefix ending two characters before", so the two-character branch reads it before the rotation. That naming keeps the indices honest while you derive; rename to \`dp[i - 2]\` only if you keep a full array.

## A dictionary as the transition

Word break asks whether a string can be split into dictionary words. Here the inner loop tries every split point, and a reached position is a state.

~~~python
def word_break(text, words):
    words = set(words)
    dp = [False] * (len(text) + 1)
    dp[0] = True
    for end in range(1, len(text) + 1):
        for start in range(end):
            if dp[start] and text[start:end] in words:
                dp[end] = True
                break
    return dp[-1]

print(word_break("leetcode", ["leet", "code"]))                        # True
print(word_break("applepenapple", ["apple", "pen"]))                  # True
print(word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]))  # False
~~~

The slicing costs O(length) per check, so this version is O(n²) time plus the cost of hashing each slice. A trie removes the repeated prefix work, which is why the trie lesson revisits this exact problem.

## Common mistakes

- Using 0 as "impossible" in a minimisation DP, then accepting an unreachable state as free.
- Rotating the two rolling variables in the wrong order, so one value is read after it has been overwritten.
- Ignoring zeros in decode ways. "0" and "06" are not decodable, while "10" and "20" are.
- Forgetting \`dp[0] = True\` in word break, which makes every answer false because no split can start.

## What to notice

- The state is an index into the input plus whatever the transition needs; the recurrence is the sentence "best at i comes from these earlier states".
- Rolling variables are safe only when the recurrence has a fixed lookback, and the update order has to mirror the direction of that lookback.
- Minimisation and counting differ in their identity values: infinity or a sentinel for minimum, zero for counts, false for reachability.

## Interview corner

### How do you decide what the state should include?

:::answer
Ask what the transition needs to know about the past. House robber needs the best total excluding the previous house, so the state carries the last decision. Decode ways needs the previous character to test a two-digit piece, so it carries the previous position. If two different histories lead to the same state and all future decisions behave identically, the state is sufficient; otherwise add the missing detail.
:::

### Why is coin change with arbitrary coins not solvable by greedy?

:::answer
Taking the largest coin first can block a combination that uses fewer coins overall: with 1, 3 and 4, amount 6 gives 4 + 1 + 1 with greedy but 3 + 3 optimally. The DP tries every coin at every amount, so it cannot be trapped by an early choice. Greedy is correct only for coin systems with the canonical property, such as 1, 5, 10, 25 in many currencies.
:::

### What is the difference between counting combinations and permutations with coins?

:::answer
Loop coins on the outside and amounts inside to count combinations: each coin is considered once, so 1 + 2 and 2 + 1 are the same way. Loop amounts outside and coins inside to count ordered sequences: every amount can end with any coin, so 1 + 2 and 2 + 1 are different. Same table, different iteration order, different question.
:::

## Exercise

Write \`rob_circle(houses)\` for houses arranged in a circle, where the first and last are adjacent and cannot both be taken. Then write \`coin_change_ways(coins, amount)\` that counts combinations rather than the minimum, and explain why its loop order has coins on the outside.

## Further reading

- [Python docs: list](https://docs.python.org/3/tutorial/datastructures.html)
- [Python docs: functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)`,
    },
    {
      slug: "dp-two-dimensional",
      title: "Two-dimensional DP",
      minutes: 24,
      summary: "Grids, edit distance and palindromes on a table of states.",
      content: `## Why this matters

Two-dimensional DP appears whenever the state has two independent coordinates: a position in a grid, a prefix of one string against a prefix of another, or a substring defined by both ends. It is also where space optimisation becomes a real skill, because the full table can be large while only one or two rows are ever needed. Interviewers ask edit distance specifically to see whether you can define a state over two prefixes and explain the three transitions.

## Grids: count paths with obstacles

Start with the recurrence in words: the number of paths to a cell is the number from above plus the number from the left, unless the cell is blocked, in which case it is zero. A single row suffices because each cell only needs the row above and the cell to its left.

~~~python
def unique_paths_with_obstacles(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [0] * cols
    dp[0] = 1
    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == 1:
                dp[col] = 0
            elif col > 0:
                dp[col] += dp[col - 1]
    return dp[-1]

maze = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0],
]
print(unique_paths_with_obstacles(maze))   # 2
~~~

\`dp[col]\` before the update is the count from above; \`dp[col - 1]\` after the update is the count from the left. The obstacle branch resets the cell to zero so nothing flows through it.

## Grids: minimum cost

Minimum path sum replaces addition with a minimum. Padding the row with infinity for the left edge removes the boundary branch from the inner loop, at the cost of one extra slot.

~~~python
def min_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [float("inf")] * (cols + 1)
    dp[1] = 0
    for row in range(rows):
        for col in range(1, cols + 1):
            dp[col] = min(dp[col], dp[col - 1]) + grid[row][col - 1]
    return dp[-1]

print(min_path_sum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]))   # 7
~~~

The first column never reads its left neighbour because \`dp[0]\` stays infinite. That is a deliberate sentinel, not leftover code, and saying so in an interview shows you understand the boundary.

## Edit distance: three operations

Edit distance between two strings is the classic two-prefix state. \`dp[i][j]\` is the cost to turn the first i characters of \`a\` into the first j characters of \`b\`. Deleting from \`a\`, inserting into \`a\` and replacing a character are the three transitions, and a match costs nothing.

~~~python
def edit_distance(a, b):
    previous = list(range(len(b) + 1))
    for i, char_a in enumerate(a, start=1):
        current = [i]
        for j, char_b in enumerate(b, start=1):
            if char_a == char_b:
                current.append(previous[j - 1])          # match, free
            else:
                current.append(1 + min(
                    previous[j],        # delete from a
                    current[j - 1],     # insert into a
                    previous[j - 1],    # replace
                ))
        previous = current
    return previous[-1]

print(edit_distance("horse", "ros"))            # 3
print(edit_distance("intention", "execution"))  # 5
print(edit_distance("", "abc"))                 # 3
~~~

The row buffer holds the previous row; \`current[j - 1]\` is the cell to the left in the row being built. Getting those two directions confused is the most common bug in this problem, so label them in a comment while you write.

## Palindromic substrings

A palindrome is defined by both ends, which makes it a two-dimensional state: \`dp[start][end]\` is true when the substring is a palindrome. It is true when the ends match and the inside is a palindrome (or the substring has length at most two).

~~~python
def longest_palindrome(text):
    n = len(text)
    if n == 0:
        return ""
    dp = [[False] * n for _ in range(n)]
    best_start = best_length = 0
    for end in range(n):
        for start in range(end + 1):
            if text[start] == text[end] and (end - start <= 2 or dp[start + 1][end - 1]):
                dp[start][end] = True
                if end - start + 1 > best_length:
                    best_start, best_length = start, end - start + 1
    return text[best_start:best_start + best_length]

print(longest_palindrome("babad"))   # "bab"
print(longest_palindrome("cbbd"))    # "bb"
~~~

The fill order matters: \`dp[start + 1][end - 1]\` is a shorter substring, so it must already be computed. Iterating by increasing \`end\` and then by \`start\` guarantees that. Expanding around every centre is O(n²) with O(1) space and is often the better interview answer; the table is worth knowing because the state definition generalises to counting and partitioning problems.

## Common mistakes

- Filling the table in the wrong order so a dependency is still unset. Shorter substrings and earlier prefixes must come first.
- Forgetting the first row and column, which represent the empty prefix and cost 0, 1, 2, ... characters.
- Allocating a full \`rows × cols\` table when one row is enough, then running out of memory on large inputs.
- Mixing up deletion and insertion in edit distance. Both cost one, but they read different neighbours, so the recurrence must name them.

## What to notice

- A two-prefix state gives O(mn) time; the rolling row reduces space from O(mn) to O(n).
- Boundary sentinels — infinity for a minimum, zero for a count — remove branches from the inner loop but must be explained.
- When the state is a substring, the iteration order is part of the algorithm, because longer answers depend on shorter ones.

## Interview corner

### How do you reduce a two-dimensional DP to one row?

:::answer
Check whether row i depends only on row i−1 and the current row's left neighbour. If so, keep one array and overwrite it left to right; the old value at each position is the previous row before you overwrite it. If the transition also reads the current row's right neighbour, iterate in the other direction, or keep two rows.
:::

### Why does edit distance use the previous diagonal for a replace?

:::answer
A replace consumes one character from each string, so the remaining problem is the prefixes before both characters: that is the cell one row up and one column left. Delete consumes only from the first string (same column, previous row) and insert consumes only from the second (same row, previous column). Naming what each operation consumes is the quickest way to get the three neighbours right.
:::

### Is expanding around the centre better than the DP table for palindromes?

:::answer
For the longest palindromic substring, expansion is O(n²) time and O(1) extra space, while the table is O(n²) time and O(n²) space, so expansion wins on memory and is simpler to write. The table is preferable when the question is about counts or partitions of palindromic substrings, because those need the boolean state for every substring rather than one centre at a time.
:::

## Exercise

Write \`min_triangle_path(triangle)\` that finds the minimum path sum from the top of a triangle to the bottom, moving to adjacent numbers, using O(n) extra space. Then write \`count_palindromic_substrings(text)\` and state its time and space complexity.

## Further reading

- [Python docs: float](https://docs.python.org/3/library/stdtypes.html#float)
- [Python docs: list comprehensions](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)`,
    },
    {
      slug: "knapsack",
      title: "Knapsack and subset problems",
      minutes: 24,
      summary: "Take it or leave it: 0/1 knapsack, subset sum and the loop order that changes the question.",
      content: `## Why this matters

Knapsack is the parent of a large family: subset sum, partition, target sum, coin change ways, and any question that asks whether a set of items can reach a total under a constraint. The pattern is always a capacity dimension plus an item dimension. The detail that trips people up is the direction of the capacity loop, because forward and backward produce different problems. Knowing why is a standard interview follow-up.

## 0/1 knapsack

Each item can be taken once. The 2D state is "best value using the first i items with capacity c". Compressing to one row works if the capacity loop runs backwards, so the cell being read still belongs to the previous item.

~~~python
def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for weight, value in zip(weights, values):
        for cap in range(capacity, weight - 1, -1):
            dp[cap] = max(dp[cap], dp[cap - weight] + value)
    return dp[capacity]

print(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))   # 9
print(knapsack([2, 3], [3, 4], 1))                # 0
~~~

Running the capacity loop forwards would let the same item be taken again inside the same pass, which silently solves the unbounded problem instead. If you remember one thing from this lesson, make it that direction.

## Subset sum and equal partition

Subset sum is knapsack with values equal to weights and a boolean table: reachable capacities. Partition into two equal halves is subset sum with target total / 2, and the odd total is an immediate false.

~~~python
def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    reachable = {0}
    for value in nums:
        reachable |= {item + value for item in reachable if item + value <= target}
    return target in reachable

print(can_partition([1, 5, 11, 5]))   # True   (11 + 1 and 5 + 5)
print(can_partition([1, 2, 3, 5]))    # False
print(can_partition([]))              # True   (two empty halves)
~~~

A set of reachable sums is the same DP as a boolean array, written at a higher level. It is O(n · target) in the worst case and usually much smaller in practice. For an array-based version, iterate capacities downwards and mark \`reachable[cap]\` when \`reachable[cap - value]\` is true.

## Unbounded knapsack and counting ways

When an item can be reused, the capacity loop runs forwards. With coins on the outside, the table counts combinations: each coin is introduced once, so order does not create new answers.

~~~python
def coin_change_ways(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for value in range(coin, amount + 1):
            dp[value] += dp[value - coin]
    return dp[amount]

print(coin_change_ways([1, 2, 5], 5))   # 4
print(coin_change_ways([2], 3))          # 0
~~~

Swap the loops — amounts outside, coins inside — and the same table counts ordered sequences instead. For coins 1, 2 and 5 with amount 5, that answer is 9 rather than 4. Neither is wrong; they answer different questions, and the loop order is the specification.

~~~python
def coin_change_sequences(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                dp[value] += dp[value - coin]
    return dp[amount]

print(coin_change_sequences([1, 2, 5], 5))   # 9
~~~

## Why "pseudo-polynomial"

The running time is O(n · capacity), which looks polynomial until you notice that capacity is a number, not the input length. Writing the capacity in binary takes log capacity bits, so an algorithm proportional to the value is exponential in the input size. That is why subset sum is NP-complete despite having this DP: it is fast only when the target is small.

## Common mistakes

- Running the capacity loop forwards for 0/1 knapsack, which reuses items.
- Forgetting \`dp[0]\`, the empty selection, which is the base case for both reachability and counting.
- Treating an odd total as a possible equal partition. It is false before any DP runs.
- Mixing the combination and permutation loop orders, then wondering why the count is too large.

## What to notice

- The 0/1 table compresses to one row only because the backward loop preserves the previous item's values.
- Capacity is the second dimension; the item loop is the outer dimension in every variant here.
- The same table answers minimum, maximum, boolean reachability and counting questions by changing the combine step and the identity value.

## Interview corner

### Why does the capacity loop direction decide whether an item can be reused?

:::answer
In the compressed table, \`dp[cap - weight]\` is either from the current item's row (forward loop, already updated) or from the previous item's row (backward loop, not yet updated). A forward loop therefore lets the current item be added again, which is the unbounded case. A backward loop reads only older values, so each item is used at most once.
:::

### How do you reconstruct which items were chosen?

:::answer
Keep the 2D table, then walk back from \`dp[n][capacity]\`: if the value differs from \`dp[i - 1][capacity]\`, item i was taken, so record it and move to \`dp[i - 1][capacity - weight]\`; otherwise move up a row. The walk is O(n + capacity) and needs the full table, which is the trade for reconstructing the set rather than just its value.
:::

### Why is subset sum called pseudo-polynomial if the DP is O(n · target)?

:::answer
Complexity is measured against the number of bits in the input. A target of 1,000,000 takes about 20 bits to write, while the DP does a million steps, so the running time is exponential in the input length. It is polynomial in the numeric value of the target, hence pseudo-polynomial. This is exactly why subset sum remains NP-complete.
:::

## Exercise

Write \`target_sum(nums, target)\` that counts the ways to put + or − before each number so the signed sum equals the target. Then write \`unbounded_knapsack(weights, values, capacity)\` where each item can be used any number of times, and explain in one sentence why its capacity loop runs forwards.

## Further reading

- [Python docs: sets](https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset)
- [Python docs: itertools](https://docs.python.org/3/library/itertools.html)`,
    },
    {
      slug: "lis-lcs",
      title: "Longest increasing and common subsequences",
      minutes: 24,
      summary: "Two sequence classics: patience sorting and the two-string table.",
      content: `## Why this matters

Subsequence problems look alike and behave differently. Longest increasing subsequence (LIS) is a one-sequence problem with an O(n log n) solution that does not build the obvious table. Longest common subsequence (LCS) is a two-sequence problem whose table generalises to edit distance and diffing. Interviewers use them to see whether you can move between a clear O(n²) recurrence and a clever optimisation without losing correctness.

## LIS: the quadratic recurrence

\`dp[i]\` is the length of the longest increasing subsequence that ends at index i. Every earlier smaller value can extend it, so the transition scans back.

~~~python
def lis_slow(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

print(lis_slow([10, 9, 2, 5, 3, 7, 101, 18]))   # 4  (2, 3, 7, 101)
print(lis_slow([7, 7, 7]))                      # 1
print(lis_slow([]))                             # 0
~~~

This is O(n²) time and O(n) space, and it is the version to write if you need to reconstruct the subsequence, because each cell knows its predecessor.

## LIS: patience sorting

Keep an array of tails where \`tails[k]\` is the smallest possible ending value of an increasing subsequence of length k + 1. For each value, replace the first tail that is greater than or equal to it, or append when there is none. The array stays sorted, so the search is a binary search.

~~~python
import bisect

def lis_length(nums):
    tails = []
    for value in nums:
        position = bisect.bisect_left(tails, value)
        if position == len(tails):
            tails.append(value)
        else:
            tails[position] = value
    return len(tails)

print(lis_length([10, 9, 2, 5, 3, 7, 101, 18]))   # 4
print(lis_length([7, 7, 7]))                      # 1  (strictly increasing)
print(lis_length([1, 2, 3]))                       # 3
~~~

\`tails\` is not the subsequence itself; it is a compressed summary that preserves only the length. Use \`bisect_right\` instead of \`bisect_left\` when equal values may extend each other, which turns the problem into non-decreasing subsequence.

## LCS: the two-string table

\`dp[i][j]\` is the length of the longest common subsequence of the first i characters of \`a\` and the first j characters of \`b\`. A match extends the diagonal; otherwise take the better of dropping a character from either string.

~~~python
def lcs(a, b):
    rows, cols = len(a), len(b)
    dp = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(1, rows + 1):
        for j in range(1, cols + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[rows][cols]

print(lcs("abcde", "ace"))   # 3
print(lcs("abc", "def"))     # 0
print(lcs("", "abc"))        # 0
~~~

Only the previous row is needed for the length, so the space can drop to O(min(m, n)). Reconstruction needs the full table or a stored decision per cell, which is the same trade as knapsack.

## LIS on pairs: sort, then reuse the template

Many problems reduce to LIS after sorting. Russian-doll envelopes is the standard example: sort by width ascending, and for equal widths by height descending, then find the LIS of heights. The descending tie-break prevents two envelopes of the same width from being counted.

~~~python
import bisect

def max_envelopes(envelopes):
    envelopes.sort(key=lambda pair: (pair[0], -pair[1]))
    tails = []
    for _, height in envelopes:
        position = bisect.bisect_left(tails, height)
        if position == len(tails):
            tails.append(height)
        else:
            tails[position] = height
    return len(tails)

print(max_envelopes([[5, 4], [6, 4], [6, 7], [2, 3]]))   # 3
print(max_envelopes([[1, 1], [1, 1], [1, 1]]))            # 1
~~~

Sorting by width ascending and height descending means the height sequence cannot contain two envelopes of the same width in increasing order, so the LIS answer is valid without an extra dimension.

## Common mistakes

- Using \`bisect_right\` for a strictly increasing subsequence, which lets equal values extend the run.
- Confusing subsequence with substring. A subsequence may skip characters; a substring may not.
- Sorting envelopes by both keys ascending, which counts same-width envelopes as nesting.
- Reconstructing an LCS from the compressed row. The length survives compression; the path does not.

## What to notice

- LIS has two correct algorithms with different trade-offs: O(n²) with easy reconstruction, O(n log n) with a tails summary and no direct reconstruction.
- LCS is O(mn) time; the recurrence has three cases and two of them are "drop one character".
- Sorting plus LIS converts a two-dimensional nesting question into a one-dimensional sequence question, if the tie-break is chosen carefully.

## Interview corner

### What does the tails array in the O(n log n) LIS actually contain?

:::answer
\`tails[k]\` is the smallest tail value of any increasing subsequence of length k + 1 seen so far. A smaller tail is always at least as useful as a larger one, because it leaves more room for future values, so keeping only the smallest is safe. The array is sorted, which is what makes binary search valid. Its contents are not necessarily a real subsequence.
:::

### How is LCS related to edit distance?

:::answer
Edit distance allows insert, delete and replace; LCS allows only keeping matching characters. For two strings, the length of the LCS plus the number of edits that delete or insert characters equals the longer length, so LCS is edit distance with replacement disallowed and costs counted differently. The tables have the same shape and differ in the mismatch branch.
:::

### Why is longest common substring a different algorithm from LCS?

:::answer
A substring must be contiguous, so the state has to end at both i and j, and the answer is the maximum cell rather than the bottom-right one. LCS allows gaps, so it can carry the best answer forward from earlier positions. Confusing the two produces a solution that is correct on some inputs and too large on others.
:::

## Exercise

Write \`longest_common_substring(a, b)\` that returns the length of the longest contiguous run shared by both strings, and \`min_deletions_to_palindrome(text)\` that returns how many characters must be deleted to make the string a palindrome. Explain why the second is \`len(text) - lcs(text, text[::-1])\`.

## Further reading

- [Python docs: bisect](https://docs.python.org/3/library/bisect.html)
- [Python docs: sequence types](https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range)`,
    },
    {
      slug: "tries",
      title: "Tries and prefix trees",
      minutes: 22,
      summary: "Store words by their characters so prefix questions stop scanning every string.",
      content: `## Why this matters

Autocomplete, spell check, IP routing tables and word games all need the same operation: walk a string one character at a time and know what continues from there. A hash set answers "is this word present" in O(1), but it cannot answer "which words start with this prefix" without scanning everything. A trie can, in time proportional to the prefix plus the output. It is also the cleanest way to show that the cost of a lookup can depend on the key length rather than the number of keys.

## A node per character

The simplest trie in Python is a dictionary of dictionaries, with a sentinel key marking the end of a word. Each edge is one character, and a path from the root spells a prefix.

~~~python
def build(words):
    root = {}
    for word in words:
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True
    return root

root = build(["apple", "app", "ape", "bat"])
print("ap" in root)          # True
print("app" in root)         # False: characters are edges, not keys
print(root["a"]["p"]["p"]["#"])   # True
~~~

\`setdefault(char, {})\` returns the existing child or creates one, so the loop is one line. The sentinel key is a convention; a real implementation would use a node class with a boolean field, which is clearer but longer.

## Prefix queries

A prefix query walks to the end of the prefix, then collects every word below that node. The walk is O(length of prefix), and the collection is proportional to the number of matching words.

~~~python
def build(words):
    root = {}
    for word in words:
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True
    return root

def count_with_prefix(root, prefix):
    node = root
    for char in prefix:
        if char not in node:
            return 0
        node = node[char]
    total = 0
    stack = [node]
    while stack:
        current = stack.pop()
        if "#" in current:
            total += 1
        stack.extend(child for key, child in current.items() if key != "#")
    return total

root = build(["apple", "app", "ape", "bat"])
print(count_with_prefix(root, "ap"))   # 3
print(count_with_prefix(root, "b"))    # 1
print(count_with_prefix(root, "c"))    # 0
~~~

Storing a count at each node during insertion turns this into O(length of prefix) with no traversal at all. That is the standard autocomplete optimisation: pay a little on insert to make the query constant after the walk.

## Wildcard search

A dot matches any character, so the search branches. This is where the trie shape pays off: only branches that exist are explored, rather than every word in a list.

~~~python
def build(words):
    root = {}
    for word in words:
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True
    return root

def search_wildcard(root, pattern):
    def walk(node, index):
        if index == len(pattern):
            return "#" in node
        char = pattern[index]
        if char == ".":
            return any(
                walk(child, index + 1)
                for key, child in node.items()
                if key != "#"
            )
        child = node.get(char)
        return child is not None and walk(child, index + 1)

    return walk(root, 0)

root = build(["bad", "dad", "mad"])
print(search_wildcard(root, "pad"))   # False
print(search_wildcard(root, "b.."))   # True
print(search_wildcard(root, "d.d"))   # True
~~~

The worst case is O(26^length) in theory because every dot can branch, but in practice the trie prunes almost all of it. Saying "bounded by the number of nodes in the trie" is the honest complexity answer.

## Word break with a trie

Instead of trying every split and hashing each slice, walk the trie from each reachable start. The walk stops as soon as a character is missing, so dead ends cost O(1) instead of O(n).

~~~python
def build(words):
    root = {}
    for word in words:
        node = root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True
    return root

def word_break(text, words):
    root = build(words)
    reachable = [False] * (len(text) + 1)
    reachable[0] = True
    for start in range(len(text)):
        if not reachable[start]:
            continue
        node = root
        for end in range(start, len(text)):
            node = node.get(text[end])
            if node is None:
                break
            if "#" in node:
                reachable[end + 1] = True
    return reachable[-1]

print(word_break("leetcode", ["leet", "code"]))   # True
print(word_break("applepenapple", ["apple", "pen"]))   # True
print(word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]))   # False
~~~

This is the same DP as the one-dimensional lesson, with the inner loop replaced by a trie walk. The state is still "can the prefix end here"; the trie only makes the transition cheaper.

## Common mistakes

- Treating the trie as a prefix map of words rather than of characters, then wondering why \`"app"\` is not a key.
- Forgetting the end-of-word marker, so every prefix counts as a word.
- Using recursion for insertion or search on very long strings, where an iterative loop is simpler and cannot overflow.
- Assuming a trie always beats a hash set. For exact membership on short keys, a set is faster and smaller; the trie wins on prefix and ordered queries.

## What to notice

- Lookup cost is O(key length), independent of how many words are stored, which is why routing tables use compressed tries.
- Memory is proportional to the total number of characters, not the number of words; shared prefixes are stored once.
- A wildcard turns a lookup into a search over the trie, and pruning by missing edges is what keeps it practical.

## Interview corner

### When would you choose a trie over a hash set?

:::answer
When the question is about prefixes, ordered traversal, or matching with wildcards, or when the key space is large and sharing prefixes saves memory. A hash set is better for exact membership, simpler, and usually faster for short keys. Say both and pick based on the query, not on novelty.
:::

### How much memory does a trie use?

:::answer
One node per distinct prefix, so O(total characters) nodes in the worst case, plus the child map per node. A dictionary per node has real overhead in Python; a compressed trie or a sorted array of children reduces it. For a fixed alphabet you can use a list of 26 slots per node, trading memory for constant-time child lookup.
:::

### What is the complexity of searching with wildcards?

:::answer
The upper bound is exponential in the pattern length because each dot may branch, but the search only follows edges that exist, so the practical cost is bounded by the number of trie nodes visited. For a pattern of length m over a trie with N nodes, a safe statement is O(N · m) worst case, and usually far less.
:::

## Exercise

Write \`longest_common_prefix(words)\` using a trie, returning the longest prefix shared by every word. Then write \`autocomplete(root, prefix, limit)\` that returns up to \`limit\` words starting with the prefix, in alphabetical order.

## Further reading

- [Python docs: dict](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)`,
    },
    {
      slug: "union-find",
      title: "Disjoint sets and union-find",
      minutes: 22,
      summary: "Track connected groups with two arrays and almost constant-time operations.",
      content: `## Why this matters

Many questions are really about connectivity: are these two people in the same network, does adding this edge create a cycle, how many separate groups are left after a series of merges. Running a full DFS after every merge is wasteful. Union-find answers a merge and a query in almost constant amortised time, which is why it appears in Kruskal's algorithm, image processing and network analysis. It is also short enough to write from memory in an interview.

## Two arrays and two operations

\`parent[x]\` points at x's parent, and a root is its own parent. \`find\` walks to the root; \`union\` attaches one root to the other and decreases the component count. Union by size keeps trees shallow.

~~~python
class UnionFind:
    def __init__(self, size):
        self.parent = list(range(size))
        self.size = [1] * size
        self.components = size

    def find(self, node):
        root = node
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[node] != root:
            self.parent[node], node = root, self.parent[node]
        return root

    def union(self, a, b):
        root_a, root_b = self.find(a), self.find(b)
        if root_a == root_b:
            return False
        if self.size[root_a] < self.size[root_b]:
            root_a, root_b = root_b, root_a
        self.parent[root_b] = root_a
        self.size[root_a] += self.size[root_b]
        self.components -= 1
        return True

uf = UnionFind(6)
for a, b in [(0, 1), (1, 2), (4, 5)]:
    uf.union(a, b)
print(uf.components)                 # 3
print(uf.find(2) == uf.find(0))      # True
print(uf.union(0, 2))                # False: already connected
~~~

Path compression flattens the tree on every find, and union by size prevents tall trees from forming. Together they give O(α(n)) amortised per operation, where α is the inverse Ackermann function and is under 5 for any input you will ever see.

## Counting connected groups

A friend-circle matrix is connectivity in disguise: cell (i, j) is an edge. Union every edge above the diagonal, then read the component count.

~~~python
def count_circles(matrix):
    n = len(matrix)
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    circles = n
    for i in range(n):
        for j in range(i + 1, n):
            if matrix[i][j]:
                root_i, root_j = find(i), find(j)
                if root_i != root_j:
                    parent[root_j] = root_i
                    circles -= 1
    return circles

print(count_circles([[1, 1, 0], [1, 1, 0], [0, 0, 1]]))   # 2
print(count_circles([[1, 0], [0, 1]]))                    # 2
~~~

\`parent[parent[x]]\` is the path-halving shortcut: it points each node at its grandparent, flattening the path without a second pass. It is shorter than full compression and performs about as well.

## Cycle detection in an undirected graph

An edge whose endpoints already share a root closes a cycle. This is the reason union-find can reject the edge that would create a cycle in Kruskal's algorithm.

~~~python
def has_cycle(edges, n):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a == root_b:
            return True
        parent[root_b] = root_a
    return False

print(has_cycle([(0, 1), (1, 2), (2, 0)], 3))   # True
print(has_cycle([(0, 1), (1, 2)], 3))           # False
print(has_cycle([(0, 0)], 1))                   # True: self-loop
~~~

This only works for undirected graphs. A directed cycle needs DFS colours or topological sort, because connectivity ignores edge direction.

## Kruskal's minimum spanning tree

Sort edges by weight, add each edge whose endpoints are in different components, and stop after n − 1 edges. Union-find is what makes "different components" cheap.

~~~python
def kruskal(n, edges):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    used = 0
    for weight, a, b in sorted(edges):
        root_a, root_b = find(a), find(b)
        if root_a == root_b:
            continue
        parent[root_b] = root_a
        total += weight
        used += 1
        if used == n - 1:
            break
    return total if used == n - 1 else None

edges = [(1, 0, 1), (2, 1, 2), (3, 0, 2), (4, 2, 3)]
print(kruskal(4, edges))   # 7  (edges of weight 1, 2 and 4)
print(kruskal(3, [(5, 0, 1)]))   # None: the graph is disconnected
~~~

A disconnected graph cannot have a spanning tree, so the \`used == n - 1\` check is part of the answer, not defensive code.

## Common mistakes

- Comparing \`parent[a]\` with \`parent[b]\` instead of comparing \`find(a)\` with \`find(b)\`. Two nodes can have different parents and the same root.
- Union without size or rank, which can build a chain of length n and turn find into O(n).
- Forgetting to decrement the component count, or decrementing it even when the nodes were already connected.
- Using union-find for directed cycle detection, where it merges nodes that are only one-way reachable.

## What to notice

- The amortised cost is near constant because path compression and union by size attack the height from both directions.
- The useful return value of union is "did this merge anything", which is exactly what cycle detection and Kruskal need.
- A component count is maintained incrementally, so no final scan over the parent array is required.

## Interview corner

### Why is union-find's complexity called almost constant?

:::answer
With path compression and union by size, the amortised cost per operation is O(α(n)), the inverse Ackermann function. It grows so slowly that α(n) is below 5 for any n that fits in the universe, so it is effectively constant while still being technically slightly more than O(1).
:::

### When would you use DFS instead of union-find?

:::answer
When the graph is static and you need more than connectivity — paths, distances, traversal order, or directed structure — DFS or BFS gives that in one pass. Union-find is better when edges arrive incrementally and you only need to know whether endpoints are already connected, because it avoids rebuilding a traversal after every merge.
:::

### Does union-find work for directed graphs?

:::answer
No. It records an undirected equivalence relation, so it cannot tell a → b from b → a, and it would report a cycle-free directed graph with a shared ancestor as connected. Use DFS with three colours or Kahn's topological sort for directed cycles.
:::

## Exercise

Write \`count_islands(grid)\` using union-find instead of DFS, merging each land cell with its land neighbours. Then write \`redundant_connection(edges)\` that returns the one edge which, when removed, leaves a tree — the edge that closes the first cycle.

## Further reading

- [Python docs: list](https://docs.python.org/3/tutorial/datastructures.html)
- [Python docs: sorting how-to](https://docs.python.org/3/howto/sorting.html)`,
    },
    {
      slug: "dijkstra-and-topological",
      title: "Weighted graphs: Dijkstra and topological order",
      minutes: 25,
      summary: "Shortest paths with a heap, dependency order with indegrees, and the cycle check that goes with both.",
      content: `## Why this matters

Unweighted BFS answers "fewest edges". Real graphs have costs: minutes between stations, latency between services, build time between packages. Dijkstra answers shortest paths when costs are non-negative, and topological order answers "what can run first" when the edges are dependencies. Both are short once the invariant is clear, and both are common in interviews because they combine a data structure with a graph model.

## Dijkstra with a priority queue

Always expand the unsettled node with the smallest known distance. A heap supplies that node; the distance array records the best value found so far, and stale heap entries are skipped.

~~~python
import heapq

def dijkstra(graph, start):
    distances = {node: float("inf") for node in graph}
    distances[start] = 0
    heap = [(0, start)]
    while heap:
        distance, node = heapq.heappop(heap)
        if distance > distances[node]:      # stale entry
            continue
        for neighbour, weight in graph[node]:
            candidate = distance + weight
            if candidate < distances[neighbour]:
                distances[neighbour] = candidate
                heapq.heappush(heap, (candidate, neighbour))
    return distances

graph = {
    "A": [("B", 4), ("C", 1)],
    "B": [("D", 1)],
    "C": [("B", 2), ("D", 5)],
    "D": [],
}
print(dijkstra(graph, "A"))
# {'A': 0, 'B': 3, 'C': 1, 'D': 4}
~~~

The stale-entry check is not optional. Without it, a node can be expanded several times with worse distances, which is correct but slower and makes the complexity argument wrong. The cost is O((V + E) log V) with a binary heap.

## Reconstructing the path

Keeping a \`previous\` map turns distances into a route. Stop early when the goal is popped, but only after checking that it is not a stale entry.

~~~python
import heapq

def shortest_path(graph, start, goal):
    distances = {node: float("inf") for node in graph}
    previous = {node: None for node in graph}
    distances[start] = 0
    heap = [(0, start)]
    while heap:
        distance, node = heapq.heappop(heap)
        if distance > distances[node]:
            continue
        if node == goal:
            break
        for neighbour, weight in graph[node]:
            candidate = distance + weight
            if candidate < distances[neighbour]:
                distances[neighbour] = candidate
                previous[neighbour] = node
                heapq.heappush(heap, (candidate, neighbour))
    if distances[goal] == float("inf"):
        return None
    path = []
    node = goal
    while node is not None:
        path.append(node)
        node = previous[node]
    return path[::-1]

graph = {"A": [("B", 4), ("C", 1)], "B": [("D", 1)], "C": [("B", 2), ("D", 5)], "D": []}
print(shortest_path(graph, "A", "D"))   # ['A', 'C', 'B', 'D']
print(shortest_path(graph, "A", "A"))   # ['A']
~~~

Dijkstra is only correct when every weight is non-negative. A negative edge can make a path cheaper after its endpoint has already been finalised, which breaks the invariant that a popped node is done. For negative edges use Bellman-Ford, which relaxes every edge V − 1 times.

## Topological order with indegrees

Kahn's algorithm repeatedly removes a node with no remaining prerequisites. The queue starts with every indegree-zero node; each removal decrements its neighbours. If fewer than V nodes come out, a cycle blocked the rest.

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

courses = {
    "intro": ["arrays"],
    "arrays": ["sorting"],
    "sorting": ["search"],
    "search": [],
    "graphs": ["search"],
}
order = topological_order(courses)
print(order is not None)                        # True
print(order.index("intro") < order.index("search"))   # True
print(order.index("graphs") < order.index("search"))  # True
print(topological_order({"a": ["b"], "b": ["a"]}))   # None
~~~

Any order that respects every edge is valid, so do not assert one exact sequence in a test. Assert the length and the relative positions of dependent pairs.

## Cycle detection with DFS colours

Three states — unvisited, visiting, done — let a DFS distinguish a back edge from a cross edge. Seeing a node that is still visiting means the recursion returned to itself, which is a cycle.

~~~python
def topological_dfs(graph):
    state = {node: 0 for node in graph}   # 0 new, 1 visiting, 2 done
    order = []

    def visit(node):
        if state[node] == 1:
            return False                  # back edge: cycle
        if state[node] == 2:
            return True
        state[node] = 1
        for neighbour in graph[node]:
            if not visit(neighbour):
                return False
        state[node] = 2
        order.append(node)
        return True

    for node in graph:
        if not visit(node):
            return None
    return order[::-1]

print(topological_dfs({"a": ["b"], "b": ["c"], "c": []}))   # ['a', 'b', 'c']
print(topological_dfs({"a": ["b"], "b": ["a"]}))            # None
~~~

The outer loop matters: a graph can have several components, and starting only from one root would silently skip the rest. The reversed post-order is the topological order because a node is appended only after all its dependants.

## Common mistakes

- Ignoring stale heap entries, so a node is expanded with an outdated distance and the complexity claim fails.
- Running Dijkstra on negative weights. It returns a plausible answer that is wrong on exactly the cases interviews test.
- Forgetting the outer loop in a DFS topological sort, which misses disconnected components.
- Checking only indegree-zero count instead of comparing the emitted order length with the node count, so a partial order looks valid.

## What to notice

- Dijkstra's invariant is that a popped node has its final distance, which is why non-negative weights are required.
- Both algorithms are O((V + E) log V) with a heap, or O(V + E) for Kahn with a plain queue.
- The failure signal is structural: a shorter order than the node count for Kahn, or a back edge for DFS.

## Interview corner

### Why is Dijkstra's complexity O((V + E) log V)?

:::answer
Each edge can cause at most one successful relaxation, and each relaxation pushes a heap entry, so there are O(E) pushes and O(E) pops, each O(log V). Scanning every adjacency list once adds O(E), and initialising the distance map adds O(V). With a Fibonacci heap the bound improves to O(E + V log V), but the binary heap version is what interviews expect.
:::

### When is BFS enough instead of Dijkstra?

:::answer
When every edge has the same cost. BFS processes nodes in order of edge count, which equals cost when all weights are one. If weights are small positive integers, a bucket queue or repeated BFS can also work, but a heap is the general answer. Any negative weight rules out both and calls for Bellman-Ford.
:::

### Kahn's algorithm or DFS for topological sort?

:::answer
Kahn's is iterative, detects cycles naturally through the emitted-count check, and gives a valid order without reversing anything. DFS is shorter to write and also detects cycles with colours, but it uses recursion depth proportional to the longest chain. In an interview, Kahn's is easier to explain and safer for large inputs.
:::

## Exercise

Write \`network_delay_time(times, n, k)\` where \`times\` is a list of \`(source, target, weight)\` edges, returning how long it takes for a signal from node k to reach every node, or -1 if some node is unreachable. Then write \`can_finish(num_courses, prerequisites)\` that decides whether every course can be completed.

## Further reading

- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)
- [Python docs: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)`,
    },
    {
      slug: "bit-manipulation",
      title: "Bit manipulation",
      minutes: 22,
      summary: "XOR, set-bit counting and bitmasks as compact sets.",
      content: `## Why this matters

Bit tricks turn a loop over 32 or 64 values into one machine instruction, and bitmasks turn a set into an integer that can be a DP state. Interview questions use them to test whether you understand binary representation rather than library calls. They also appear in real code: permission flags, feature toggles, compression and cryptographic primitives all read and write individual bits.

## The operators

AND keeps bits present in both operands, OR keeps bits present in either, XOR keeps bits present in exactly one, and shifts move the pattern. \`x & (x - 1)\` clears the lowest set bit; \`x & -x\` isolates it.

~~~python
a, b = 0b1010, 0b0110
print(a & b)            # 2    (0b0010)
print(a | b)            # 14   (0b1110)
print(a ^ b)            # 12   (0b1100)
print(a << 1)           # 20
print(a >> 1)           # 5
print(~a)               # -11  (two's complement)
print(a & (a - 1))      # 8    clears the lowest set bit
print(a & -a)           # 2    isolates the lowest set bit
~~~

Python integers are arbitrary precision and negative numbers behave as if they had infinitely many leading ones, so \`~a\` is \`-a - 1\` rather than a 32-bit mask. When a problem assumes 32-bit words, mask explicitly with \`& 0xFFFFFFFF\`.

## XOR: the value that appears once

XOR is associative, commutative, and \`x ^ x == 0\`, so pairs cancel regardless of order. That makes "every value appears twice except one" a single pass with no extra memory.

~~~python
def single_number(nums):
    result = 0
    for value in nums:
        result ^= value
    return result

print(single_number([4, 1, 2, 1, 2]))   # 4
print(single_number([2, 2, 7]))         # 7
print(single_number([5]))               # 5
~~~

For "every value appears three times except one", XOR alone is not enough; count bits modulo 3, or use two accumulators. The pattern to remember is that XOR answers questions about parity.

## Counting set bits

Brian Kernighan's loop runs once per set bit, not once per bit position, because clearing the lowest set bit reduces the number each time.

~~~python
def count_bits(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

print(count_bits(0b101101))            # 4
print([count_bits(n) for n in range(8)])   # [0, 1, 1, 2, 1, 2, 2, 3]
~~~

On Python 3.10 and later, \`int.bit_count()\` does this in C and should be used in production. In an interview, write the loop first and mention the built-in as the practical choice.

## Bitmasks as sets

A mask over n elements has 2ⁿ values, and bit i is 1 when element i is included. Iterating masks enumerates every subset without recursion, and \`mask & (1 << i)\` tests membership.

~~~python
def subsets(nums):
    result = []
    for mask in range(1 << len(nums)):
        subset = [nums[i] for i in range(len(nums)) if mask & (1 << i)]
        result.append(subset)
    return result

print(subsets([1, 2, 3]))
# [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
~~~

Bitmask DP uses the same idea with the mask as the state: "minimum cost to visit exactly this set of nodes". That is O(2ⁿ · n²), which is exponential but beats n! for the travelling-salesman shape.

## Two more one-liners

~~~python
def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0

def missing_number(nums):
    result = len(nums)
    for index, value in enumerate(nums):
        result ^= index ^ value
    return result

print(is_power_of_two(64), is_power_of_two(0), is_power_of_two(96))   # True False False
print(missing_number([3, 0, 1]))                                    # 2
print(missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1]))                  # 8
~~~

A power of two has exactly one set bit, so clearing it leaves zero. The missing number XORs every index and value; all present values cancel and the missing one remains.

## Common mistakes

- Relying on \`~x\` as a 32-bit complement. In Python it is negative; mask when the problem fixes the width.
- Forgetting parentheses around bitwise expressions in mixed conditions, then debugging a precedence surprise.
- Using XOR-swap on the same variable, which zeroes it: \`a ^= a\` is not a swap.
- Treating a right shift as division for negative numbers. Python floors, so \`-3 >> 1\` is \`-2\`.

## What to notice

- XOR cancels equal pairs, which is why it solves parity questions with O(1) space.
- \`n & (n - 1)\` removes the lowest set bit, giving a loop that runs in the number of set bits rather than the bit width.
- A bitmask is a set with O(1) membership and union, and 2ⁿ possible states, which is the basis of subset DP.

## Interview corner

### Why does XOR find the single number in an array where every other value appears twice?

:::answer
XOR is associative and commutative, so the order does not matter, and \`x ^ x == 0\`, while \`x ^ 0 == x\`. Every duplicated value cancels with its partner, leaving only the value that appeared once. The result needs one accumulator, so the space is O(1) and the time is O(n).
:::

### How many iterations does the Brian Kernighan loop take?

:::answer
Exactly the number of set bits, because each iteration clears the lowest one. For a 32-bit number that is at most 32 and on average 16, while a loop over bit positions always takes the full width. The complexity is O(number of set bits), often written O(1) for a fixed machine word.
:::

### What is bitmask DP and when is it appropriate?

:::answer
Use an integer whose bits record which elements have been used as the DP state. It is appropriate when n is small — usually up to about 20 — and the state needs to know an arbitrary subset rather than a prefix. The table has 2ⁿ entries, so the exponential size is the limiting factor, and it is still better than enumerating n! orderings.
:::

## Exercise

Write \`hamming_weight(n)\` without using \`bin\` or \`bit_count\`, and \`reverse_bits(n)\` that reverses the 32-bit representation of n. Then explain why \`n & (n - 1)\` is used to test for a power of two and what happens for n = 0.

## Further reading

- [Python docs: int.bit_count](https://docs.python.org/3/library/stdtypes.html#int.bit_count)
- [Python docs: integer methods](https://docs.python.org/3/library/stdtypes.html#additional-methods-on-integer-types)`,
    },
    {
      slug: "project-interview-set",
      title: "Project: an 18-problem mock interview set",
      minutes: 25,
      summary: "A four-week advanced set, a tracker, three calibrated solutions and a mock-interview script.",
      content: `## Why this matters

Knowing the patterns is not the same as producing them under time pressure with someone watching. The gap closes with a fixed set of problems, a written log, and repeated mock interviews where you explain before you code. This project is the last lesson for that reason: it converts the previous eleven lessons into a routine you can run without a course telling you what to do next.

## The 18-problem set

Work in the order below. Each line names the pattern you should recognise within the first two minutes; if you cannot, write the brute force first and revisit the pattern afterwards.

1. **Backtracking** — Subsets II (duplicates), Palindrome Partitioning.
2. **Backtracking** — N-Queens, Word Search.
3. **Greedy** — Merge Intervals, Non-overlapping Intervals.
4. **Greedy** — Jump Game II, Gas Station.
5. **1D DP** — House Robber II, Decode Ways.
6. **1D DP** — Coin Change, Word Break.
7. **2D DP** — Unique Paths II, Minimum Path Sum.
8. **2D DP** — Edit Distance, Longest Palindromic Substring.
9. **Knapsack** — Partition Equal Subset Sum, Target Sum.
10. **Sequences** — Longest Increasing Subsequence, Longest Common Subsequence.
11. **Trie** — Implement Trie, Word Break with a trie.
12. **Union-find** — Number of Provinces, Redundant Connection.
13. **Graphs** — Network Delay Time, Course Schedule.
14. **Graphs** — Course Schedule II, Cheapest Flights Within K Stops.
15. **Bits** — Single Number, Counting Bits.
16. **Mixed** — LRU Cache, Min Stack.
17. **Mixed** — Serialize and Deserialize a Binary Tree, Kth Largest Element.
18. **Mock** — one unseen medium, 45 minutes, spoken aloud.

Eighteen problems over four weeks is one a day with two rest days. The point is depth: re-solve every problem you needed help with after 48 hours, from a blank file.

## A four-week schedule

- **Week 1** — problems 1–5. Say the pattern name out loud before typing.
- **Week 2** — problems 6–10. Write the recurrence in words before the code.
- **Week 3** — problems 11–15. Implement the data structure first, then the algorithm.
- **Week 4** — problems 16–18 plus two timed mocks. No hints during a mock.

Each session: read the problem twice, restate input and output, write one example by hand, state the brute force and its complexity, then look for the pattern. Read a solution only after 25 minutes of real attempts.

## Track attempts, not problems

A problem is not "done" because you saw the answer. Record what happened, then aggregate by pattern to find what to review.

~~~python
from dataclasses import dataclass

@dataclass
class Attempt:
    problem: int
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False

def summarize(attempts):
    total = len(attempts)
    if total == 0:
        return {"attempted": 0, "solved": 0, "average_minutes": 0, "by_pattern": {}}
    by_pattern = {}
    for attempt in attempts:
        stats = by_pattern.setdefault(attempt.pattern, {"n": 0, "solved": 0})
        stats["n"] += 1
        stats["solved"] += int(attempt.solved)
    return {
        "attempted": total,
        "solved": sum(1 for attempt in attempts if attempt.solved),
        "average_minutes": round(sum(a.minutes for a in attempts) / total, 1),
        "by_pattern": by_pattern,
    }

log = [
    Attempt(1, "backtracking", 28, True),
    Attempt(2, "backtracking", 41, True, True),
    Attempt(3, "greedy", 19, False),
]
print(summarize(log))
# {'attempted': 3, 'solved': 2, 'average_minutes': 29.3,
#  'by_pattern': {'backtracking': {'n': 2, 'solved': 2}, 'greedy': {'n': 1, 'solved': 0}}}
~~~

The pattern with the worst solved ratio is your next review target, not the pattern with the most attempts. A problem solved in 45 minutes with two hints is not the same signal as one solved in 25 with none.

## Three calibrated solutions

These show the level of explanation expected in a mock: a one-sentence idea, the code, then the complexity and one edge case.

~~~python
def min_coins(coins, amount):
    """Fewest coins that sum to amount; -1 when impossible. O(amount * len(coins))."""
    unreachable = amount + 1
    dp = [0] + [unreachable] * amount
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                dp[value] = min(dp[value], dp[value - coin] + 1)
    return -1 if dp[amount] == unreachable else dp[amount]

def can_finish(num_courses, prerequisites):
    """Kahn's algorithm; a short order means a cycle. O(V + E)."""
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

def subsets_with_dup(nums):
    """Sort, then skip equal values at the same depth. O(n * 2^n)."""
    nums = sorted(nums)
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])
        for index in range(start, len(nums)):
            if index > start and nums[index] == nums[index - 1]:
                continue
            path.append(nums[index])
            backtrack(index + 1)
            path.pop()

    backtrack(0)
    return result

print(min_coins([1, 2, 5], 11))                       # 3
print(can_finish(2, [(1, 0)]))                        # True
print(can_finish(2, [(1, 0), (0, 1)]))                # False
print(subsets_with_dup([1, 2, 2]))                    # [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
~~~

Each function states its complexity in the docstring before the interviewer asks. That habit alone prevents the most common follow-up ambush.

## The mock interview script

1. **Restate** — "so the input is ..., the output is ..., and duplicates are possible?" (2 minutes)
2. **Example** — one normal case and one edge case, traced by hand. (3 minutes)
3. **Brute force** — state it and its complexity, without coding it. (3 minutes)
4. **Pattern** — name it and say why it applies. (2 minutes)
5. **Code** — narrate the invariant, not every keystroke. (15–20 minutes)
6. **Test** — empty, single element, duplicates, negative values. (5 minutes)
7. **Complexity** — time, space, and what you would change for streaming input. (3 minutes)

If you get stuck, say what you know and where the block is, then try a smaller example. Silence is the only unrecoverable answer.

## What to hand in

- 18 solved problems, each with a one-paragraph explanation in your own words.
- The attempt log, aggregated by pattern.
- Three mock interviews with the script above, at least one on video or with a friend.
- A list of the three patterns you still avoid, and the re-solve dates for them.

## Common mistakes

- Counting problems read rather than problems solved from a blank file.
- Re-solving only the problems you already like, which inflates the solved count and hides weak patterns.
- Skipping the spoken explanation. Interviews test communication as much as code.
- Reading a solution at minute five. The struggle is the training; 25 minutes is the limit, not the target.

## What to notice

- Attempts are the unit of progress: minutes, hints and solved status say more than a problem count.
- Explaining the pattern before coding exposes a wrong choice while it is still cheap to change.
- Re-solving after 48 hours is the only way to know whether the pattern transferred or the answer was memorised.

## Interview corner

### What do you do when you recognise the pattern but cannot finish the code?

:::answer
State the invariant and write the skeleton, then fill the smallest piece that can be tested. If time runs out, leave a brute force that works and say what the optimised version would change. A correct slow solution plus a clear explanation scores better than incomplete clever code, because the interviewer can see your reasoning.
:::

### How do you recover when a solution fails on an edge case?

:::answer
Reproduce the smallest failing input, trace the state by hand, and compare it with the invariant you stated. Say what you expected and what happened before changing code. If the fix needs a new state, say so explicitly; patching the symptom usually creates a second bug that the next test finds.
:::

### How do you choose which pattern to study next?

:::answer
Use the log: the pattern with the lowest solved ratio and the highest average minutes is the next target. Prefer a pattern that appears across companies and problem lists over a single hard problem, and schedule re-solves rather than new problems until the ratio improves.
:::

## Exercise

Add \`average_minutes_by_pattern(attempts)\` and \`review_queue(attempts)\` to the tracker. \`review_queue\` should return the problem numbers where \`needed_solution\` is true, with the slowest first. Then solve problems 1–6 and record every attempt, including the failed ones.

## Further reading

- [Python docs: dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [Python docs: heapq](https://docs.python.org/3/library/heapq.html)`,
    },
  ],
  test: [
    {
      question: "Why must a backtracking solution append a copy of the path instead of the path itself?",
      options: [
        "A copy sorts the result",
        "The single list keeps changing, so stored references would all show the final state",
        "A copy uses less memory",
        "The renderer requires immutable lists",
      ],
      answer: 1,
      explanation:
        "The recursion mutates one list with push and pop, so every stored reference points at the same object; slicing snapshots the current contents.",
      lesson: "backtracking",
    },
    {
      question: "For non-overlapping intervals, which sort key makes the greedy choice safe?",
      options: ["Start time", "End time", "Duration", "Number of overlaps"],
      answer: 1,
      explanation:
        "Taking the meeting that ends earliest leaves the largest remaining window, which an exchange argument shows is always safe.",
      lesson: "greedy",
    },
    {
      question: "What does an exchange argument establish for a greedy algorithm?",
      options: [
        "The running time is linear",
        "Some optimal solution can be transformed to include the greedy choice without getting worse",
        "The input can be sorted",
        "A counterexample does not exist for small inputs",
      ],
      answer: 1,
      explanation:
        "Swapping the first differing choice for the greedy one and showing feasibility and value are preserved is the standard correctness proof.",
      lesson: "greedy",
    },
    {
      question: "Memoising the naive Fibonacci recursion changes its time complexity to what?",
      options: ["O(2 to the n)", "O(n)", "O(n log n)", "O(1)"],
      answer: 1,
      explanation:
        "Each value from 0 to n is computed once and then looked up, so the work is linear in n rather than exponential in the call tree.",
      lesson: "dp-thinking",
    },
    {
      question: "Why does minimum coin change use amount + 1 as its unreachable sentinel?",
      options: [
        "Zero is a real answer for amount zero, so it cannot also mean impossible",
        "Coins are always positive",
        "It avoids integer overflow",
        "It makes the loop run once less",
      ],
      answer: 0,
      explanation:
        "Using 0 for both 'no coins needed' and 'impossible' loses information; a value larger than any real answer can be translated back to -1.",
      lesson: "dp-one-dimensional",
    },
    {
      question: "How many ways can the string '10' be decoded when 1-26 map to letters?",
      options: ["0", "1", "2", "10"],
      answer: 1,
      explanation:
        "'10' is only the two-digit letter J; the single-digit branch is blocked because '0' cannot stand alone.",
      lesson: "dp-one-dimensional",
    },
    {
      question: "In edit distance, a replacement reads which table cell?",
      options: [
        "The cell to the left in the current row",
        "The cell above in the same column",
        "The diagonal cell one row up and one column left",
        "The current cell itself",
      ],
      answer: 2,
      explanation:
        "A replace consumes one character from each string, leaving the prefixes before both characters — the diagonal neighbour.",
      lesson: "dp-two-dimensional",
    },
    {
      question: "When can a two-dimensional grid DP be compressed to one row?",
      options: [
        "When each cell depends only on the previous row and the current row's left neighbour",
        "When the grid is square",
        "When all values are positive",
        "When the answer is in the last cell",
      ],
      answer: 0,
      explanation:
        "Overwriting a single array is safe when the only values read are the old value at that position and the already-updated left neighbour.",
      lesson: "dp-two-dimensional",
    },
    {
      question: "Why does 0/1 knapsack iterate capacity downwards in the one-row version?",
      options: [
        "To keep the array sorted",
        "So dp[cap - weight] still belongs to the previous item and cannot reuse the current one",
        "To reduce memory further",
        "Because weights are sorted",
      ],
      answer: 1,
      explanation:
        "Writing from high capacity to low means the smaller cell has not been updated for this item yet, which enforces 'at most once'.",
      lesson: "knapsack",
    },
    {
      question: "Which loop order counts coin combinations rather than ordered sequences?",
      options: [
        "Coins on the outside, amounts on the inside",
        "Amounts on the outside, coins on the inside",
        "Both loops descending",
        "Either order gives the same count",
      ],
      answer: 0,
      explanation:
        "Introducing each coin once means 1 + 2 and 2 + 1 are the same combination; amounts outside count every ordering separately.",
      lesson: "knapsack",
    },
    {
      question: "In the O(n log n) LIS algorithm, what does tails[k] store?",
      options: [
        "The actual subsequence of length k + 1",
        "The smallest possible tail value of any increasing subsequence of length k + 1",
        "The number of subsequences of length k + 1",
        "The prefix sum of the first k + 1 values",
      ],
      answer: 1,
      explanation:
        "Keeping the smallest tail leaves the most room for future values; the array is sorted, which is what allows binary search.",
      lesson: "lis-lcs",
    },
    {
      question: "When the current characters of an LCS differ, the cell takes what?",
      options: [
        "The diagonal value plus one",
        "The maximum of the cell above and the cell to the left",
        "The minimum of the two neighbours",
        "Zero",
      ],
      answer: 1,
      explanation:
        "With no match, at least one character must be dropped, so the answer is the better of dropping from either string.",
      lesson: "lis-lcs",
    },
    {
      question: "A trie lookup costs time proportional to what?",
      options: [
        "The number of stored words",
        "The length of the key",
        "The alphabet size only",
        "The total memory used",
      ],
      answer: 1,
      explanation:
        "One step per character walks the path, so the cost depends on the key length rather than on how many words share the structure.",
      lesson: "tries",
    },
    {
      question: "Why is comparing parent[a] with parent[b] not a connectivity check?",
      options: [
        "Parents are not stored",
        "Two nodes can have different parents but the same root",
        "Parent values are always equal",
        "It is slower than find",
      ],
      answer: 1,
      explanation:
        "Only the roots decide the component; path compression can leave different parents for nodes that are connected.",
      lesson: "union-find",
    },
    {
      question: "Why does Dijkstra fail when an edge has a negative weight?",
      options: [
        "The heap cannot store negative numbers",
        "A settled node's distance can later be improved, breaking the finality invariant",
        "It only works on trees",
        "It requires unit weights",
      ],
      answer: 1,
      explanation:
        "Dijkstra assumes a popped node is final; a negative edge can create a cheaper route after that node was expanded.",
      lesson: "dijkstra-and-topological",
    },
    {
      question: "Kahn's algorithm emits fewer nodes than the graph contains. What does that indicate?",
      options: [
        "The graph is disconnected",
        "A cycle prevented some nodes from reaching indegree zero",
        "The queue was too small",
        "The graph is undirected",
      ],
      answer: 1,
      explanation:
        "Nodes in or behind a cycle never lose all their prerequisites, so the emitted order is short and no topological order exists.",
      lesson: "dijkstra-and-topological",
    },
    {
      question: "What does the expression n & (n - 1) do to a positive integer?",
      options: [
        "Sets the lowest bit",
        "Clears the lowest set bit",
        "Doubles the value",
        "Negates the value",
      ],
      answer: 1,
      explanation:
        "Subtracting one borrows through the trailing zeros, so ANDing with the original removes exactly the lowest set bit.",
      lesson: "bit-manipulation",
    },
    {
      question: "Which record makes progress visible in the practice project?",
      options: [
        "The number of problems read",
        "Each attempt with pattern, minutes, solved status and whether the solution was needed",
        "Hours of video watched",
        "The number of solutions copied",
      ],
      answer: 1,
      explanation:
        "Attempt-level data shows which patterns fail and how long they take, which a problem count cannot reveal.",
      lesson: "project-interview-set",
    },
  ],
  cheatSheet: `## Backtracking

~~~python
result, path = [], []
def backtrack(start):
    result.append(path[:])              # copy, every node can be an answer
    for i in range(start, len(nums)):
        if i > start and nums[i] == nums[i - 1]:
            continue                   # sorted input: skip duplicate branches
        path.append(nums[i])
        backtrack(i + 1)               # i, not i + 1, to reuse a value
        path.pop()
~~~

- Choose, explore, unchoose. Undo every change on every exit path.
- Sort before pruning so a too-large candidate allows \`break\`.
- Subsets 2ⁿ nodes, permutations n! leaves, N-Queens n choices per row.

## Greedy

- Interval scheduling: sort by end, take a meeting whose start is at least the last end.
- Jump game: one running \`reach\`; fail when \`index > reach\`.
- Gas station: fail if total gas < total cost; restart after the last negative tank.
- Prove with an exchange argument. Counterexample: coins 1, 3, 4 for amount 6.

## Dynamic programming

- Four parts: state, transition, base case, evaluation order.
- Memoisation = recursion + cache. Tabulation = explicit order + table.

~~~python
def rob(houses):                       # include or skip
    take = skip = 0
    for value in houses:
        take, skip = skip + value, max(skip, take)
    return max(take, skip)

def min_coins(coins, amount):          # sentinel for impossible
    dp = [0] + [amount + 1] * amount
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                dp[value] = min(dp[value], dp[value - coin] + 1)
    return -1 if dp[amount] == amount + 1 else dp[amount]
~~~

- Decode ways: a zero cannot stand alone; two-digit pieces must be 10-26.
- Word break: \`dp[0] = True\`, then try every split or walk a trie.
- Edit distance: delete = above + 1, insert = left + 1, replace = diagonal + cost.
- Grid paths: \`dp[col] += dp[col - 1]\`, reset obstacles to 0.

## Knapsack

- 0/1: capacity loop backwards. Unbounded: capacity loop forwards.
- Combinations: coins outside. Ordered sequences: amounts outside.
- Subset sum and equal partition target \`total // 2\`; an odd total fails at once.
- O(n · capacity) is pseudo-polynomial because capacity is a value, not input length.

## Sequences

- LIS O(n²): \`dp[i] = max(dp[j] + 1)\` for every \`nums[j] < nums[i]\`.
- LIS O(n log n): replace \`bisect_left(tails, x)\` or append; \`bisect_right\` for non-decreasing.
- LCS: match → diagonal + 1; mismatch → max(above, left).
- Longest common substring keeps the max cell; LCS reads the last cell.

## Tries and union-find

~~~python
# trie node: dict of characters, '#' marks a word end
node = node.setdefault(char, {})
node['#'] = True

# union-find with path compression and union by size
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
~~~

- Trie lookup is O(key length); memory is O(total characters).
- Compare roots, never parents. Union returns whether a merge happened.
- Union-find is for undirected connectivity and Kruskal, not directed cycles.

## Graphs

- Dijkstra: heap of \`(distance, node)\`, skip stale entries, non-negative weights only, O((V + E) log V).
- Reconstruct with a \`previous\` map, then reverse the walk.
- Kahn: indegree-zero queue; a short order means a cycle.
- DFS topological sort: append after children, reverse at the end; three colours detect cycles.

## Bits

- \`x & (x - 1)\` clears the lowest set bit; \`x & -x\` isolates it.
- XOR cancels pairs: single number in O(n) time and O(1) space.
- \`n & (n - 1) == 0\` plus \`n > 0\` tests a power of two.
- A bitmask over n elements has 2ⁿ states for subset DP.

## Mock interview

1. Restate input, output and constraints; give one example by hand.
2. State the brute force and its complexity before optimising.
3. Name the pattern and its invariant, then code.
4. Test empty, single, duplicate and negative inputs.
5. State final time and space, and the next improvement you would try.`,
};
