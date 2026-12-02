export type ExerciseHelpEntry = { hint: string; solution: string };

/** Keyed by `${courseSlug}/${lessonSlug}`. */
import { dsaIntermediateHelp } from "./practice-data-dsa-intermediate";
import { dsaAdvancedHelp } from "./practice-data-dsa-advanced";

export const exerciseHelpData: Record<string, ExerciseHelpEntry> = {
  ...dsaIntermediateHelp,
  ...dsaAdvancedHelp,
  "c/compilation": {
    hint: "Build with warnings first, then look at the preprocessor output: every line beginning with `#` came from a header.",
    solution:
      "~~~bash\ngcc -Wall -Wextra -Werror hello.c -o hello\n./hello                       # Hello, C\n\ngcc -E hello.c | head -20     # preprocessed source\ngcc -Wall main.c math_utils.c -o app\n~~~\nThe unused local fails the build because `-Wall` reports it and `-Werror` promotes it to an error. The split build links two objects: `math_utils.c` defines `add`, `main.c` calls it through the declaration in the header.",
  },
  "c/types-and-io": {
    hint: "Loop from 0 to 100 in steps of 10, convert with `c * 9.0 / 5.0 + 32`, and give `printf` a fixed width such as `%5.1f` for each column.",
    solution:
      "~~~c\n#include <stdio.h>\n\nint main(void) {\n    printf(\"%6s %8s\\n\", \"C\", \"F\");\n    for (int c = 0; c <= 100; c += 10) {\n        double f = c * 9.0 / 5.0 + 32.0;\n        printf(\"%6d %8.1f\\n\", c, f);\n    }\n    return 0;\n}\n~~~\nThe `6` and `8` are minimum field widths, so the columns stay aligned as the numbers grow.",
  },
  "c/pointers": {
    hint: "Loop over the array with an index, keep a running best, and guard both functions against a NULL or zero-count argument.",
    solution:
      "~~~c\n#include <stddef.h>\n\nint max_index(const int *values, size_t count) {\n    if (values == NULL || count == 0) return -1;\n    int best = 0;\n    for (size_t i = 1; i < count; i++) {\n        if (values[i] > values[best]) best = (int)i;\n    }\n    return best;\n}\n\nvoid swap_double(double *a, double *b) {\n    if (a == NULL || b == NULL) return;\n    double tmp = *a;\n    *a = *b;\n    *b = tmp;\n}\n~~~\n`*a` reads or writes the pointed-to value; the pointer itself never changes.",
  },
  "c/memory-and-structs": {
    hint: "Grow with `realloc` into a temporary pointer first, free in `vec_free`, and run with `-fsanitize=address,undefined`.",
    solution:
      "~~~c\n#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t len, cap; } IntVec;\n\nint vec_push(IntVec *v, int value) {\n    if (v->len == v->cap) {\n        size_t cap = v->cap ? v->cap * 2 : 4;\n        int *grown = realloc(v->data, cap * sizeof *grown);\n        if (!grown) return 0;\n        v->data = grown;\n        v->cap = cap;\n    }\n    v->data[v->len++] = value;\n    return 1;\n}\n\nlong vec_sum(const IntVec *v) {\n    long total = 0;\n    for (size_t i = 0; i < v->len; i++) total += v->data[i];\n    return total;\n}\n\nvoid vec_free(IntVec *v) {\n    free(v->data);\n    v->data = NULL;\n    v->len = v->cap = 0;\n}\n~~~\nAssigning the `realloc` result to a temporary keeps the old block reachable if allocation fails.",
  },
  "cpp/getting-started": {
    hint: "Declare in a header, define in a `.cpp`, and let CMake list both sources in one `add_executable`.",
    solution:
      "~~~cmake\ncmake_minimum_required(VERSION 3.20)\nproject(demo CXX)\nset(CMAKE_CXX_STANDARD 20)\nadd_executable(app main.cpp greeter.cpp)\ntarget_compile_options(app PRIVATE -Wall -Wextra -Werror)\n~~~\n~~~cpp\n// greeter.h\n#pragma once\n#include <string>\nstd::string greet(const std::string &name);\n~~~\n~~~cpp\n// greeter.cpp\n#include \"greeter.h\"\nstd::string greet(const std::string &name) { return \"Hello, \" + name; }\n~~~\nBuild with `cmake -S . -B build && cmake --build build`.",
  },
  "cpp/classes-and-raii": {
    hint: "Replace the raw `Node* next` with `std::unique_ptr<Node>`; the destructor chain then frees the whole list automatically.",
    solution:
      "~~~cpp\n#include <memory>\n\nstruct Node {\n    int value;\n    std::unique_ptr<Node> next;\n    explicit Node(int v) : value(v) {}\n};\n\nstd::unique_ptr<Node> push(std::unique_ptr<Node> head, int value) {\n    auto node = std::make_unique<Node>(value);\n    node->next = std::move(head);\n    return node;\n}\n~~~\nMove-only ownership means you cannot copy a list by accident, and destroying the head destroys every node after it.",
  },
  "cpp/stl": {
    hint: "Read with `std::getline`, count into `std::unordered_map<std::string,int>`, copy to a vector and `std::sort` by the value.",
    solution:
      "~~~cpp\n#include <algorithm>\n#include <iostream>\n#include <string>\n#include <unordered_map>\n#include <vector>\n\nint main() {\n    std::unordered_map<std::string, int> counts;\n    std::string word;\n    while (std::cin >> word) ++counts[word];\n\n    std::vector<std::pair<std::string, int>> ranked(counts.begin(), counts.end());\n    std::sort(ranked.begin(), ranked.end(), [](auto &a, auto &b) {\n        return a.second != b.second ? a.second > b.second : a.first < b.first;\n    });\n    for (std::size_t i = 0; i < ranked.size() && i < 10; ++i)\n        std::cout << ranked[i].second << ' ' << ranked[i].first << '\\n';\n}\n~~~\nThe tie-break on the word keeps output stable between runs.",
  },
  "cpp/modern-cpp": {
    hint: "Return `std::map<Key, std::vector<Value>>`, require `std::ranges::input_range` and constrain the key with `std::convertible_to`.",
    solution:
      "~~~cpp\n#include <map>\n#include <ranges>\n#include <string>\n#include <vector>\n\ntemplate <std::ranges::input_range R, typename KeyFn>\n    requires std::convertible_to<std::invoke_result_t<KeyFn, std::ranges::range_value_t<R>>, std::string>\nauto groupBy(R &&range, KeyFn key) {\n    using Value = std::ranges::range_value_t<R>;\n    std::map<std::string, std::vector<Value>> out;\n    for (auto &&item : range) out[key(item)].push_back(item);\n    return out;\n}\n~~~\n`std::map` keeps groups ordered by key, and the constraint produces a readable error when the key is not string-like.",
  },
  "csharp/dotnet-setup": {
    hint: "`dotnet new console`, enable `<Nullable>enable</Nullable>` and `<ImplicitUsings>enable</ImplicitUsings>`, then reference a class library with `dotnet add reference`.",
    solution:
      "~~~bash\ndotnet new console -o App\ndotnet new classlib -o Lib\ncd App && dotnet add reference ../Lib/Lib.csproj\ndotnet run\n~~~\n~~~xml\n<PropertyGroup>\n  <Nullable>enable</Nullable>\n  <ImplicitUsings>enable</ImplicitUsings>\n</PropertyGroup>\n~~~\n`ImplicitUsings` removes the common `using` lines and `Nullable` turns missing values into compiler warnings.",
  },
  "csharp/classes-and-records": {
    hint: "Define `interface IPayment { string Describe(); }`, implement it twice, and return a `record ChargeResult(string Message)` from the service.",
    solution:
      "~~~csharp\npublic interface IPayment { string Describe(); }\npublic sealed class CardPayment : IPayment { public string Describe() => \"Paid by card\"; }\npublic sealed class BankPayment : IPayment { public string Describe() => \"Paid by bank transfer\"; }\npublic sealed record ChargeResult(string Message);\n\npublic static class Checkout\n{\n    public static ChargeResult Pay(IPayment payment) => new(payment.Describe());\n}\n~~~\nA `record` gives value equality and a readable `ToString` for free, which is what you want for a result object.",
  },
  "csharp/linq": {
    hint: "Filter by date, then `GroupBy` customer and month and `Sum` the amounts — one query with `Select` producing an anonymous type.",
    solution:
      "~~~csharp\nvar cutoff = DateTime.UtcNow.AddDays(-90);\nvar rows = orders\n    .Where(o => o.Date >= cutoff)\n    .GroupBy(o => new { o.Customer, Month = new DateTime(o.Date.Year, o.Date.Month, 1) })\n    .Select(g => new { g.Key.Customer, g.Key.Month, Revenue = g.Sum(o => o.Amount) })\n    .OrderByDescending(r => r.Revenue)\n    .ToList();\n~~~\nLINQ stays lazy until `ToList`, so the filter and grouping run in one pass over the data.",
  },
  "csharp/async-await": {
    hint: "Use `Task.WhenAll` for concurrency and a `CancellationTokenSource` with `CancelAfter(TimeSpan.FromSeconds(5))`.",
    solution:
      "~~~csharp\nusing var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));\nusing var http = new HttpClient();\nvar urls = new[] { \"https://example.com\", \"https://example.org\", \"https://example.net\" };\n\ntry\n{\n    var pages = await Task.WhenAll(urls.Select(u => http.GetStringAsync(u, cts.Token)));\n    foreach (var html in pages) Console.WriteLine(html.Length);\n}\ncatch (OperationCanceledException)\n{\n    Console.WriteLine(\"Timed out after five seconds\");\n}\n~~~\nStarting every task before awaiting them is what makes the requests concurrent rather than sequential.",
  },
  "dsa/complexity": {
    hint: "Ask what the input grows with: halving the range is logarithmic, a set lookup is constant, a nested pair loop is quadratic.",
    solution: `Binary search: **O(log n)** — each comparison halves the remaining range.
Building a set from a list: **O(n)** — one pass, each insert amortised O(1).
Checking every pair: **O(n²)** — n(n−1)/2 comparisons.
Merging sorted lists of sizes n and m: **O(n + m)** — each element is copied once.

~~~python
import time

def has_duplicate_slow(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False

data = list(range(5000))
start = time.perf_counter()
print(has_duplicate_fast(data))
print(f"fast: {time.perf_counter() - start:.4f}s")
~~~
The fast version finishes in milliseconds; the slow one takes seconds because it makes about 12.5 million comparisons. Both are correct — the difference is the growth shape, not the logic.`,
  },
  "dsa/arrays-and-two-pointers": {
    hint: "Move the left pointer when the sum is too small and the right when it is too large. For the subarray, shrink the window while the running sum is above the limit.",
    solution: `~~~python
def pair_sum_indices(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return []

def longest_at_most(nums, limit):
    left = total = best = 0
    for right, value in enumerate(nums):
        total += value
        while total > limit:
            total -= nums[left]
            left += 1
        best = max(best, right - left + 1)
    return best

print(pair_sum_indices([1, 3, 4, 6, 9], 10))   # [0, 4]
print(pair_sum_indices([1, 2], 100))            # []
print(longest_at_most([1, 2, 3], 5))            # 2
print(longest_at_most([], 5))                   # 0
~~~
Both are O(n). The pair version discards one candidate per step; the window's left pointer only moves forward, so each element enters and leaves once.`,
  },
  "dsa/strings": {
    hint: "Translate punctuation away, lowercase, then split. For rotation, a string is a rotation of another exactly when it appears inside the doubled original.",
    solution: `~~~python
import string

def word_frequencies(text):
    counts = {}
    cleaned = text.lower().translate(
        str.maketrans("", "", string.punctuation)
    )
    for word in cleaned.split():
        counts[word] = counts.get(word, 0) + 1
    return counts

def is_rotation(a, b):
    return len(a) == len(b) and b in a + a

print(word_frequencies("The cat, the dog!"))
# {'the': 2, 'cat': 1, 'dog': 1}
print(is_rotation("waterbottle", "erbottlewat"))   # True
print(is_rotation("abc", "acb"))                   # False
print(is_rotation("", ""))                         # True
~~~
The length check is essential: without it an empty string is a rotation of everything. The doubled-string test works because every rotation of a is a substring of a + a, and the search is linear in the length.`,
  },
  "dsa/recursion": {
    hint: "For digits, take n % 10 and recurse on n // 10. For stairs, the answer for n depends on the answers for n − 1 and n − 2, so cache them.",
    solution: `~~~python
def sum_digits(n):
    n = abs(n)
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)

def climb(n, memo=None):
    memo = {} if memo is None else memo
    if n <= 2:
        return n
    if n not in memo:
        memo[n] = climb(n - 1, memo) + climb(n - 2, memo)
    return memo[n]

print(sum_digits(1234))   # 10
print(sum_digits(0))      # 0
print(climb(5))           # 8
print(climb(1))           # 1
~~~
Both are linear in n. The stairs recurrence is the Fibonacci recurrence shifted by one: the last move is either one step or two, so the number of ways is the sum of the ways to reach the two previous stairs. Without the cache that recursion would branch exponentially.`,
  },
  "dsa/basic-math": {
    hint: "Divide out each prime completely before moving on. Fold Euclid over the list, and clear the lowest set bit with n &= n - 1 to count bits.",
    solution: `~~~python
def prime_factors(n):
    factors = []
    divisor = 2
    while divisor * divisor <= n:
        while n % divisor == 0:
            factors.append(divisor)
            n //= divisor
        divisor += 1 if divisor == 2 else 2
    if n > 1:
        factors.append(n)
    return factors

def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def gcd_of_list(numbers):
    result = 0
    for value in numbers:
        result = gcd(result, abs(value))
    return result

def count_set_bits(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

print(prime_factors(84))            # [2, 2, 3, 7]
print(prime_factors(97))            # [97]
print(gcd_of_list([12, 18, 30]))    # 6
print(count_set_bits(13))           # 3
~~~
Factorisation is O(√n). Starting gcd from 0 is safe because gcd(0, x) = x. Clearing the lowest set bit runs once per set bit, so it is O(number of 1 bits) rather than O(32).`,
  },
  "dsa/binary-search": {
    hint: "Run the lower-bound search twice: once for the target and once for target + 1 as the first value greater than the target.",
    solution: `~~~python
import bisect

def first_last(nums, target):
    left = bisect.bisect_left(nums, target)
    right = bisect.bisect_right(nums, target)
    if left == right:
        return [-1, -1]
    return [left, right - 1]

def count_occurrences(nums, target):
    return bisect.bisect_right(nums, target) - bisect.bisect_left(nums, target)

nums = [1, 2, 2, 2, 3]
print(first_last(nums, 2))          # [1, 3]
print(first_last(nums, 5))          # [-1, -1]
print(count_occurrences(nums, 2))   # 3
print(first_last([7, 7, 7], 7))     # [0, 2]
print(first_last([], 1))            # [-1, -1]
~~~
The two bisect calls are each O(log n). When the lower and upper bounds are equal, the value is absent, so the range is empty and the answer is [-1, -1]. The count is simply the width of that range.

A second version writes the lower bound by hand, without importing bisect:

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

def first_last_by_hand(nums, target):
    left = lower_bound(nums, target)
    right = lower_bound(nums, target + 1)
    if left == right:
        return [-1, -1]
    return [left, right - 1]

nums = [1, 2, 2, 2, 3]
print(first_last_by_hand(nums, 2))          # [1, 3]
print(first_last_by_hand(nums, 5))          # [-1, -1]
print(first_last_by_hand([7, 7, 7], 7))     # [0, 2]
~~~

The half-open range and right = mid keep the search correct when the value is absent. lower_bound(nums, target + 1) is the first index after the last target, so the width of the range is the count. That shortcut needs integer data; for strings or floats compare with a strict predicate instead.`,
  },
  "dsa/sorting": {
    hint: "Return a key tuple (age, name) so Python compares age first and breaks ties alphabetically. For merge sort, reuse the merge step and test against sorted on random data.",
    solution: `~~~python
def sort_people(people):
    return sorted(people, key=lambda person: (person[1], person[0]))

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

import random

random.seed(0)
for _ in range(100):
    data = [random.randint(-20, 20) for _ in range(random.randint(0, 20))]
    assert merge_sort(data) == sorted(data)

people = [("Ada", 36), ("Grace", 45), ("Alan", 41), ("Zoe", 41)]
print(sort_people(people))
# [('Ada', 36), ('Alan', 41), ('Zoe', 41), ('Grace', 45)]
print("merge sort matches sorted on 100 random lists")
~~~
The key tuple is compared lexicographically, so age decides first and name breaks ties. sorted returns a new list, so people is untouched. The assertion loop is the test you should run whenever you write a sort by hand.`,
  },
  "dsa/hashing-and-stacks": {
    hint: "Count characters in a dictionary, then walk the string again and return the first character whose count is one. For postfix, push operands and pop two for each operator.",
    solution: `~~~python
def first_unique(text):
    counts = {}
    for char in text:
        counts[char] = counts.get(char, 0) + 1
    for char in text:
        if counts[char] == 1:
            return char
    return None

def eval_postfix(expr):
    stack = []
    for token in expr.split():
        if token in {"+", "-", "*", "/"}:
            b = stack.pop()
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(a / b)
        else:
            stack.append(float(token))
    return stack[-1] if stack else None

print(first_unique("swiss"))        # w
print(first_unique("aabb"))         # None
print(eval_postfix("3 4 + 2 *"))    # 14.0
print(eval_postfix(""))             # None
~~~
Both are O(n). The second pass over the string is what preserves order: counting alone cannot tell you which character came first. The postfix evaluator pops the right operand first, which matters for subtraction and division.`,
  },
  "dsa/trees-and-graphs": {
    hint: "BFS keeps a queue and a parent map; cycle detection in a directed graph needs a visiting set for the current path alongside a done set for finished nodes.",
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
    visiting, done = set(), set()

    def dfs(node):
        if node in visiting:
            return True
        if node in done:
            return False
        visiting.add(node)
        for neighbour in graph[node]:
            if dfs(neighbour):
                return True
        visiting.discard(node)
        done.add(node)
        return False

    return any(dfs(node) for node in graph if node not in done)

graph = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
print(shortest_path(graph, "a", "d"))   # ['a', 'b', 'd']
print(shortest_path(graph, "d", "a"))   # None
print(has_cycle(graph))                 # False
print(has_cycle({"a": ["b"], "b": ["a"]}))  # True
~~~
The parent map is what lets BFS reconstruct the route rather than only report a distance. In the cycle check, a node already on the current path is a back edge, while a node in done is a different branch that has already been cleared.`,
  },
  "dsa/project-practice-set": {
    hint: "Accumulate two dictionaries: one for attempt counts per pattern and one for how many needed the solution. Divide to get the average and the failure share.",
    solution: `~~~python
from dataclasses import dataclass

@dataclass
class Attempt:
    problem: str
    pattern: str
    minutes: int
    solved: bool
    needed_solution: bool = False

def summary(attempts):
    solved = [a for a in attempts if a.solved]
    if not solved:
        return {"solved": 0, "minutes": 0, "average": 0}
    return {
        "solved": len(solved),
        "minutes": sum(a.minutes for a in attempts),
        "average": round(sum(a.minutes for a in solved) / len(solved), 1),
    }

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
    return max(
        needed,
        key=lambda pattern: needed[pattern] / totals[pattern],
    )

attempts = [
    Attempt("Two Sum", "hashing", 18, True),
    Attempt("Contains Duplicate", "hashing", 12, True, True),
    Attempt("3Sum", "two pointers", 31, False, True),
]

print(summary(attempts))
print(average_minutes_by_pattern(attempts))
print(weakest_pattern(attempts))
~~~
Both reports are O(n) in the number of attempts. The weakest pattern is the one with the highest share of attempts that needed the solution, not the one with the most attempts — volume and difficulty are different signals.`,
  },
  "git/basics": {
    hint: "`git log --oneline --stat` shows each commit's files; `git show <sha>` gives the full diff.",
    solution:
      "~~~bash\ngit init\ngit add .gitignore\nprintf 'node_modules/\\n' > .gitignore\ngit commit -m \"Ignore node modules\"\ngit add README.md && git commit -m \"Add README\"\ngit add app.js && git commit -m \"Add entry point\"\n\ngit log --oneline\ngit show HEAD~1        # diff of the middle commit\ngit diff HEAD~2 HEAD\n~~~\nEach commit is a snapshot; `git show` compares it with its parent.",
  },
  "git/branching": {
    hint: "Change the same line on both branches, then merge and edit the conflict markers by hand — don't just pick a side blindly.",
    solution:
      "~~~bash\ngit switch -c feature\necho 'title: Feature' > post.md\ngit commit -am \"Feature title\"\ngit switch main\necho 'title: Main' > post.md\ngit commit -am \"Main title\"\ngit merge feature\n# CONFLICT (content): Merge conflict in post.md\n~~~\nThen edit the file, delete `<<<<<<<`, `=======`, `>>>>>>>`, keep the wording you want, `git add post.md` and `git commit`. The merge commit records both parents, so history keeps both lines.",
  },
  "git/remotes-and-prs": {
    hint: "Push the branch, open the PR, then rebase onto the updated `main` and force-push with `--force-with-lease`.",
    solution:
      "~~~bash\ngit push -u origin feature\n# open the pull request in the browser\n\ngit fetch origin\ngit rebase origin/main\ngit push --force-with-lease\n~~~\nThe PR updates automatically because the branch name is unchanged. `--force-with-lease` refuses to overwrite commits you never fetched, which is the safe version of a force push.",
  },
  "git/undo": {
    hint: "`git reflog` records every HEAD move, so the commit you reset away is still there by SHA.",
    solution:
      "~~~bash\ngit reset --hard HEAD~1        # \"lost\" commit\ngit reflog                     # find the SHA, e.g. a1b2c3d\ngit reset --hard a1b2c3d       # recovered\n\ngit revert <sha>               # undo a pushed commit safely\n~~~\n`reset` moves history; `revert` adds an inverse commit. Use `revert` on anything already shared.",
  },
  "go/getting-started": {
    hint: "`go mod init example.com/demo`, put the package in its own folder, import it by module path, then run `go vet ./...` and `gofmt -l .`.",
    solution:
      "~~~bash\ngo mod init example.com/demo\nmkdir greet\ncat > greet/greet.go <<'EOF'\npackage greet\n\nfunc Hello(name string) string { return \"Hello, \" + name }\nEOF\ncat > main.go <<'EOF'\npackage main\n\nimport (\n\t\"fmt\"\n\n\t\"example.com/demo/greet\"\n)\n\nfunc main() { fmt.Println(greet.Hello(\"Ada\")) }\nEOF\ngo vet ./...\ngofmt -l .      # prints nothing when formatted\n~~~\nExported identifiers start with a capital letter, which is why `Hello` is callable from `main`.",
  },
  "go/structs-and-methods": {
    hint: "Pop from the end, return `(0, false)` when empty, and table-drive the empty case in a `_test.go` file.",
    solution:
      "~~~go\ntype IntStack struct{ items []int }\n\nfunc (s *IntStack) Push(v int) { s.items = append(s.items, v) }\n\nfunc (s *IntStack) Pop() (int, bool) {\n\tif len(s.items) == 0 {\n\t\treturn 0, false\n\t}\n\tlast := len(s.items) - 1\n\tv := s.items[last]\n\ts.items = s.items[:last]\n\treturn v, true\n}\n\nfunc (s *IntStack) Len() int { return len(s.items) }\n~~~\n~~~go\nfunc TestPopEmpty(t *testing.T) {\n\tvar s IntStack\n\tif v, ok := s.Pop(); ok || v != 0 {\n\t\tt.Fatalf(\"want (0,false), got (%d,%v)\", v, ok)\n\t}\n}\n~~~\nReturning `ok` instead of panicking pushes the empty case to the caller, where it can be handled.",
  },
  "go/interfaces-and-errors": {
    hint: "Check `errors.Is(err, fs.ErrNotExist)` for the defaults, wrap with `%w` plus the path, and define a struct that implements `Error()`.",
    solution:
      "~~~go\nfunc Load(path string) (Config, error) {\n\tdata, err := os.ReadFile(path)\n\tif errors.Is(err, fs.ErrNotExist) {\n\t\treturn DefaultConfig(), nil\n\t}\n\tif err != nil {\n\t\treturn Config{}, fmt.Errorf(\"read config %s: %w\", path, err)\n\t}\n\tvar cfg Config\n\tif err := json.Unmarshal(data, &cfg); err != nil {\n\t\treturn Config{}, &ValidationError{Path: path, Reason: err.Error()}\n\t}\n\treturn cfg, nil\n}\n\ntype ValidationError struct{ Path, Reason string }\n\nfunc (e *ValidationError) Error() string { return e.Path + \": \" + e.Reason }\n~~~\n`%w` keeps the original error reachable through `errors.Is`, while the typed error lets callers distinguish bad content from I/O failure.",
  },
  "go/goroutines": {
    hint: "One buffered jobs channel, `N` workers in a `WaitGroup`, and `select` on `ctx.Done()` so cancellation is immediate.",
    solution:
      "~~~go\nfunc run(ctx context.Context, urls []string, workers int) []string {\n\tjobs := make(chan string)\n\tresults := make(chan string)\n\tvar wg sync.WaitGroup\n\n\tfor i := 0; i < workers; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor url := range jobs {\n\t\t\t\tselect {\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\tcase results <- url:\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\n\tgo func() { wg.Wait(); close(results) }()\n\tgo func() { defer close(jobs); for _, u := range urls { jobs <- u } }()\n\n\tvar out []string\n\tfor r := range results {\n\t\tout = append(out, r)\n\t}\n\treturn out\n}\n~~~\n`go test -race` should stay clean: only the worker writes to `out`'s channel, and channels carry the ownership.",
  },
  "html-css/semantic-html": {
    hint: "One `h1`, then `header`, `nav`, `main > article > section`, a `figure` with `figcaption`, and `footer` — headings should nest, not jump.",
    solution:
      "~~~html\n<header>\n  <h1>Why semantic HTML matters</h1>\n  <nav aria-label=\"Article sections\">\n    <a href=\"#why\">Why</a>\n  </nav>\n</header>\n<main>\n  <article>\n    <p>Published <time datetime=\"2026-01-04\">4 January 2026</time></p>\n    <section id=\"why\">\n      <h2>Why it matters</h2>\n      <p>Screen readers and search engines read the structure, not the styling.</p>\n    </section>\n    <figure>\n      <img src=\"chart.png\" alt=\"Traffic rising over six months\">\n      <figcaption>Visits per month.</figcaption>\n    </figure>\n  </article>\n</main>\n<footer><p>© 2026</p></footer>\n~~~\nThe accessibility tree then exposes landmarks (navigation, main, article) instead of anonymous `div`s.",
  },
  "html-css/css-and-box-model": {
    hint: "Set `box-sizing: border-box` so the declared width includes padding and border; without it the card is wider than you asked for.",
    solution:
      "~~~css\n*, *::before, *::after { box-sizing: border-box; }\n\n.card {\n  width: 320px;\n  padding: 20px;\n  border: 1px solid #ddd;\n  border-radius: 14px;\n}\n.card img { width: 100%; height: auto; display: block; }\n~~~\nWith `content-box` the same card is 320 + 40 + 2 = 362px wide; `border-box` keeps it at 320px. Check it in DevTools: the content box shrinks, the border stays.",
  },
  "html-css/flexbox-and-grid": {
    hint: "Use `grid-template-areas` for the page shell and `repeat(auto-fit, minmax(220px, 1fr))` for the gallery.",
    solution:
      "~~~css\n.layout {\n  display: grid;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\";\n  grid-template-columns: 240px 1fr;\n  gap: 24px;\n}\n.layout > header { grid-area: header; position: sticky; top: 0; }\n.layout > aside  { grid-area: sidebar; }\n.layout > main   { grid-area: main; }\n\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}\n~~~\n`auto-fit` collapses empty tracks, so the gallery reflows without a single media query.",
  },
  "html-css/responsive-and-forms": {
    hint: "Media query under 700px, `clamp(1.6rem, 4vw, 2.6rem)` for the heading, and every input needs a real `<label for>`.",
    solution:
      "~~~css\n.columns { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }\nh1 { font-size: clamp(1.6rem, 4vw, 2.6rem); }\ninput:focus-visible { outline: 3px solid #4b45d6; outline-offset: 2px; }\n\n@media (max-width: 700px) {\n  .columns { grid-template-columns: 1fr; }\n}\n~~~\n~~~html\n<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>\n~~~\n`focus-visible` rings appear for keyboard users without showing on mouse clicks.",
  },
  "java/getting-started": {
    hint: "The public class must match the filename; `javap -c` then shows the call as `invokestatic` because the helper is `static`.",
    solution:
      "~~~java\npublic class Greeter {\n    private static String greeting(String name) {\n        return \"Hello, \" + name;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(greeting(\"Ada\"));\n    }\n}\n~~~\n~~~bash\njavac Greeter.java && java Greeter\njavap -c Greeter | grep invokestatic\n~~~\nRenaming to `Hello.java` fails with \"class Greeter is public, should be declared in a file named Greeter.java\".",
  },
  "java/types-and-classes": {
    hint: "A `record` gives you the constructor and accessors; `plus` should throw `IllegalArgumentException` when currencies differ.",
    solution:
      "~~~java\npublic record Money(String currency, long cents) {\n    public Money {\n        if (currency == null || currency.length() != 3) {\n            throw new IllegalArgumentException(\"currency must be a 3-letter code\");\n        }\n        if (cents < 0) throw new IllegalArgumentException(\"cents must be positive\");\n    }\n\n    public Money plus(Money other) {\n        if (!currency.equals(other.currency)) {\n            throw new IllegalArgumentException(\"cannot add \" + other.currency + \" to \" + currency);\n        }\n        return new Money(currency, cents + other.cents);\n    }\n}\n~~~\nRecords are shallowly immutable, and the compact constructor validates every instance.",
  },
  "java/collections-and-streams": {
    hint: "`Collectors.groupingBy` with `summingInt`, then sort the entry set and `limit(3)`.",
    solution:
      "~~~java\nMap<String, Integer> totals = invoices.stream()\n    .collect(Collectors.groupingBy(Invoice::customer, Collectors.summingInt(Invoice::cents)));\n\nList<Map.Entry<String, Integer>> top = totals.entrySet().stream()\n    .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())\n    .limit(3)\n    .toList();\n~~~\n`groupingBy` builds the map in one pass; the second stream only sorts the small summary, not the original list.",
  },
  "java/exceptions-and-project": {
    hint: "Read lines, skip blanks, catch `IOException` and rethrow as `UncheckedIOException` with the path; a bad line becomes a `ValidationException`.",
    solution:
      "~~~java\npublic List<Integer> readNumbers(Path path) {\n    try (Stream<String> lines = Files.lines(path)) {\n        return lines.map(String::trim)\n            .filter(line -> !line.isEmpty())\n            .map(line -> {\n                try {\n                    return Integer.parseInt(line);\n                } catch (NumberFormatException e) {\n                    throw new ValidationException(\"not a number at \" + path + \": \" + line);\n                }\n            })\n            .toList();\n    } catch (IOException e) {\n        throw new UncheckedIOException(\"cannot read \" + path, e);\n    }\n}\n~~~\nThe try-with-resources closes the reader even when mapping fails, and the cause is preserved for the stack trace.",
  },
  "javascript/running-javascript": {
    hint: "`typeof null` is \"object\"; `[] == false` coerces both sides to 0, while `[] === false` compares type first.",
    solution:
      "~~~bash\nnode app.js          # [2, 4, 6]\n~~~\n~~~javascript\ntypeof null;   // 'object'  — a 1995 bug kept for compatibility\n[] == false;   // true      — [] → '' → 0\n[] === false;  // false     — object vs boolean\n~~~\nThe browser shows the same three lines; only the source of `console` changes.",
  },
  "javascript/functions-and-scope": {
    hint: "Keep `called` and `result` in the closure; the returned function checks the flag before calling `fn`.",
    solution:
      "~~~javascript\nfunction once(fn) {\n  let called = false;\n  let result;\n  return function (...args) {\n    if (!called) {\n      called = true;\n      result = fn.apply(this, args);\n    }\n    return result;\n  };\n}\n\nconst init = once(() => console.log('init'));\ninit(); // init\ninit(); // nothing\n~~~\nThe closure keeps `called` alive after `once` returns, which is exactly what a module-level singleton needs.",
  },
  "javascript/arrays-and-objects": {
    hint: "`map` to `{ customer, total }` with `reduce` over items, then `sort((a, b) => b.total - a.total)`.",
    solution:
      "~~~javascript\nconst summary = orders\n  .map((order) => ({\n    customer: order.customer,\n    total: order.items.reduce((sum, item) => sum + item.price * item.qty, 0),\n  }))\n  .sort((a, b) => b.total - a.total);\n~~~\n`sort` mutates, so it runs on the new array from `map` — the original `orders` is untouched.",
  },
  "javascript/async-javascript": {
    hint: "`Promise.allSettled` waits for every request and keeps input order; filter the fulfilled results.",
    solution:
      "~~~javascript\nasync function loadAll(urls) {\n  const settled = await Promise.allSettled(\n    urls.map((url) => fetch(url).then((response) => {\n      if (!response.ok) throw new Error(`${response.status} ${url}`);\n      return response.json();\n    })),\n  );\n  const results = settled\n    .filter((item) => item.status === 'fulfilled')\n    .map((item) => item.value);\n  const failures = settled.filter((item) => item.status === 'rejected');\n  return { results, failures };\n}\n~~~\n`allSettled` never rejects, so one dead endpoint cannot lose the other responses.",
  },
  "javascript/the-dom": {
    hint: "Listen on the list, read `event.target.closest('button')`, and build rows with `createElement` + `textContent`.",
    solution:
      "~~~javascript\nconst list = document.querySelector('#todos');\nconst input = document.querySelector('#new-todo');\n\ndocument.querySelector('#add').addEventListener('click', () => {\n  const text = input.value.trim();\n  if (!text) return;\n  const li = document.createElement('li');\n  const label = document.createElement('span');\n  label.textContent = text;\n  const remove = document.createElement('button');\n  remove.textContent = 'Delete';\n  remove.dataset.action = 'remove';\n  li.append(label, remove);\n  list.append(li);\n  input.value = '';\n  count.textContent = list.children.length;\n});\n\nlist.addEventListener('click', (event) => {\n  const button = event.target.closest('button[data-action=\"remove\"]');\n  if (!button) return;\n  button.closest('li').remove();\n  count.textContent = list.children.length;\n});\n~~~\n`textContent` cannot execute injected markup, which is why it replaces `innerHTML` for user input.",
  },
  "kotlin/getting-started": {
    hint: "`when` on a pair of conditions: divisible by 15 first, then 3, then 5.",
    solution:
      "~~~kotlin\nfun fizzBuzz(n: Int): List<String> = (1..n).map { i ->\n    when {\n        i % 15 == 0 -> \"FizzBuzz\"\n        i % 3 == 0 -> \"Fizz\"\n        i % 5 == 0 -> \"Buzz\"\n        else -> i.toString()\n    }\n}\n\nfun main() = println(fizzBuzz(20))\n~~~\nChecking 15 first matters: a number divisible by both would otherwise stop at `Fizz`.",
  },
  "kotlin/null-safety-and-classes": {
    hint: "A `sealed interface` makes the `when` exhaustive without `else`; the extension adds formatting to `Money` from outside the class.",
    solution:
      "~~~kotlin\nsealed interface Payment {\n    data class Card(val last4: String, val amount: Money) : Payment\n    data class Bank(val iban: String, val amount: Money) : Payment\n}\n\nfun fee(payment: Payment): Money = when (payment) {\n    is Payment.Card -> payment.amount.percent(2)\n    is Payment.Bank -> Money(0)\n}\n\nfun Money.formatted(): String = \"%.2f %s\".format(cents / 100.0, currency)\n~~~\nAdding a new variant breaks compilation at every `when`, which is the point of sealing.",
  },
  "kotlin/collections": {
    hint: "`groupBy` the customer, `fold` the amounts, then sort the entries by value descending.",
    solution:
      "~~~kotlin\nval totals = orders\n    .groupBy { it.customer }\n    .mapValues { (_, rows) -> rows.fold(0) { sum, row -> sum + row.amount } }\n    .toList()\n    .sortedByDescending { (_, total) -> total }\n\ntotals.forEach { (customer, total) -> println(\"%-12s %8.2f\".format(customer, total)) }\n~~~\n`mapValues` keeps the map, `toList` + `sortedByDescending` gives the ordering — maps themselves have no order to sort.",
  },
  "kotlin/coroutines": {
    hint: "`coroutineScope { withTimeout(2_000) { async { ... } .awaitAll() } }` runs them concurrently and cancels the group.",
    solution:
      "~~~kotlin\nsuspend fun loadUsers(api: Api): List<User> = coroutineScope {\n    withTimeout(2_000) {\n        listOf(1, 2, 3).map { id -> async { api.user(id) } }.awaitAll()\n    }\n}\n~~~\n`async` starts immediately; `awaitAll` waits for all of them. `withTimeout` cancels the child scope, so a slow call cannot block the batch.",
  },
  "linux-bash/filesystem": {
    hint: "`find . -type f -size +1M -mtime -7 -printf '%s %p\\n'` then sort numerically and write to the file.",
    solution:
      "~~~bash\nfind \"$HOME\" -type f -size +1M -mtime -7 -printf '%s\\t%p\\n' 2>/dev/null \\\n  | sort -rn \\\n  | head -20 \\\n  | tee big-files.txt\n~~~\n`-mtime -7` means modified within the last seven days; `2>/dev/null` hides permission errors from system folders.",
  },
  "linux-bash/permissions-and-processes": {
    hint: "`&` backgrounds it, `$!` is its PID, `ss -ltnp` (or `lsof -i`) shows the port, `kill -TERM` stops it.",
    solution:
      "~~~bash\npython3 -m http.server 8000 &\npid=$!\necho \"pid $pid\"\nss -ltnp | grep 8000\nkill -TERM \"$pid\"\nwait \"$pid\" 2>/dev/null\nss -ltnp | grep 8000 || echo \"port free\"\n~~~\n`TERM` asks the process to shut down cleanly; only escalate to `kill -9` when it ignores that.",
  },
  "linux-bash/pipes-and-text": {
    hint: "`awk` to pick the fields, `sort | uniq -c | sort -rn` for the ranking, and a second `awk` filtered on status and time.",
    solution:
      "~~~bash\nawk '{print $7}' access.log | sort | uniq -c | sort -rn | head -5\n\nawk '$9 == 500 {print}' access.log | wc -l\n~~~\nIf the log has an ISO timestamp in `$4`, restrict with `awk -v since=\"$(date -d '-1 hour' +%FT%H)\" '$4 ~ since && $9 == 500'`.",
  },
  "linux-bash/scripting": {
    hint: "`set -euo pipefail`, parse `--dry-run` in a `case`, loop with `find ... -mtime +7`, and `tar -czf` each batch.",
    solution:
      "~~~bash\n#!/usr/bin/env bash\nset -euo pipefail\n\ndir=\"${1:?usage: archive.sh DIR [--dry-run]}\"\ndry_run=false\n[[ \"${2:-}\" == \"--dry-run\" ]] && dry_run=true\nstamp=$(date +%Y-%m-%d)\n\nfind \"$dir\" -type f -mtime +7 -print0 | while IFS= read -r -d '' file; do\n  if $dry_run; then\n    echo \"would archive $file\"\n    continue\n  fi\n  tar -czf \"archive-$stamp.tar.gz\" -r \"$file\"\n  echo \"archived $file\" >> archive.log\n  rm -- \"$file\"\n done\n~~~\n`set -euo pipefail` stops on the first error, unset variable or failed pipe stage — the three classic silent failures.",
  },
  "nodejs/runtime-and-modules": {
    hint: "`readFile` + `JSON.parse`, walk the object recursively, and time it with `performance.now()`.",
    solution:
      "~~~javascript\nimport { readFile, writeFile } from 'node:fs/promises';\nimport { performance } from 'node:perf_hooks';\n\nconst started = performance.now();\nconst data = JSON.parse(await readFile('input.json', 'utf8'));\n\nconst double = (value) =>\n  Array.isArray(value) ? value.map(double)\n  : value && typeof value === 'object'\n    ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, double(v)]))\n    : typeof value === 'number' ? value * 2 : value;\n\nawait writeFile('output.json', JSON.stringify(double(data), null, 2));\nconsole.log(`done in ${(performance.now() - started).toFixed(1)}ms`);\n~~~\n`perf_hooks` is monotonic, unlike `Date.now()`, so it is safe for measuring durations.",
  },
  "nodejs/express-api": {
    hint: "Validate the body, return 404 for a missing id, 400 for bad input, and 204 with no body on success.",
    solution:
      "~~~javascript\napp.put('/api/courses/:id', (req, res) => {\n  const course = store.find((c) => c.id === req.params.id);\n  if (!course) return res.status(404).json({ error: 'not found' });\n\n  const { title, level } = req.body ?? {};\n  if (typeof title !== 'string' || !title.trim()) {\n    return res.status(400).json({ error: 'title is required' });\n  }\n\n  course.title = title.trim();\n  if (level) course.level = level;\n  res.status(204).end();\n});\n~~~\n204 means \"it worked, there is nothing to return\"; sending a body with it confuses clients.",
  },
  "nodejs/data-and-structure": {
    hint: "Split `app.js`, `routes/`, `services/` and `repository.js`; mount a `/health` route and test the service with the repository stubbed.",
    solution:
      "~~~javascript\n// repository.js\nexport const courses = {\n  all: () => db.query('SELECT * FROM courses'),\n  byId: (id) => db.query('SELECT * FROM courses WHERE id = $1', [id]),\n};\n\n// services/courses.js\nimport { courses } from '../repository.js';\nexport const listCourses = () => courses.all();\n\n// app.js\napp.get('/health', (_, res) => res.json({ ok: true }));\napp.use('/api/courses', coursesRouter);\n~~~\nThe route never touches SQL, so a test can pass a fake repository and stay fast.",
  },
  "nodejs/deploy-and-operate": {
    hint: "Read `process.env.DATABASE_URL`, run migrations on deploy, then hit `/health` and one CRUD route on the live URL.",
    solution:
      "~~~bash\ncurl -s https://your-app.onrender.com/health\ncurl -s https://your-app.onrender.com/api/courses | head -c 200\ncurl -s -X POST https://your-app.onrender.com/api/courses \\\n  -H 'content-type: application/json' \\\n  -d '{\"title\":\"Smoke test\",\"level\":\"Beginner\"}'\n~~~\nIf `/health` passes but CRUD fails, the environment variable or migration is wrong, not the deploy. Never commit the connection string — set it in the host's dashboard.",
  },
  "php/getting-started": {
    hint: "`htmlspecialchars($value, ENT_QUOTES, 'UTF-8')` on every printed field, and accumulate the total in a variable inside the loop.",
    solution:
      "~~~php\n<?php\n$products = [\n  ['name' => 'Pen', 'price' => 2.50],\n  ['name' => 'Notebook', 'price' => 6.00],\n];\n$total = 0.0;\n?>\n<table>\n  <?php foreach ($products as $product):\n    $total += $product['price']; ?>\n    <tr>\n      <td><?= htmlspecialchars($product['name'], ENT_QUOTES, 'UTF-8') ?></td>\n      <td><?= number_format($product['price'], 2) ?></td>\n    </tr>\n  <?php endforeach; ?>\n</table>\n<p>Total: <?= number_format($total, 2) ?></p>\n~~~\nEscaping at the point of output is the rule that prevents cross-site scripting.",
  },
  "php/arrays-and-functions": {
    hint: "`array_reduce` into `[category => total]`, then `arsort` to order by value without writing a loop.",
    solution:
      "~~~php\n$totals = array_reduce($products, function (array $carry, array $p) {\n    $carry[$p['category']] = ($carry[$p['category']] ?? 0) + $p['price'];\n    return $carry;\n}, []);\n\narsort($totals);\nprint_r($totals);\n~~~\n`arsort` sorts by value and keeps the keys, which is exactly what a category report needs.",
  },
  "php/forms-and-databases": {
    hint: "Validate first, then `prepare` once and `execute` with bound parameters — never concatenate input into SQL.",
    solution:
      "~~~php\n$text = trim($_POST['note'] ?? '');\nif ($text === '') {\n    $error = 'A note cannot be empty.';\n} else {\n    $stmt = $pdo->prepare('INSERT INTO notes (body, created_at) VALUES (?, ?)');\n    $stmt->execute([$text, date('c')]);\n}\n\n$notes = $pdo->query('SELECT body, created_at FROM notes ORDER BY id DESC')->fetchAll();\n~~~\nPrepared statements send the SQL and the data separately, so quotes in the note can never change the query.",
  },
  "php/composer-and-structure": {
    hint: "Add `autoload.psr-4` to `composer.json`, run `composer dump-autoload`, and front every request through `public/index.php`.",
    solution:
      "~~~json\n{\n  \"autoload\": {\n    \"psr-4\": { \"App\\\\\": \"src/\" }\n  }\n}\n~~~\n~~~php\n<?php\n// public/index.php\nrequire __DIR__ . '/../vendor/autoload.php';\n\n$controller = new App\\Http\\NoteController();\n$controller->index();\n~~~\nOne entry point means one place to bootstrap config, error handling and routing.",
  },
  "python/getting-started": {
    hint: "`python3 -m venv .venv` then activate; guard the prompt with `if __name__ == \"__main__\":` so importing the module stays silent.",
    solution:
      "~~~bash\npython3 -m venv .venv\nsource .venv/bin/activate\nwhich python           # .../project/.venv/bin/python\n~~~\n~~~python\n# greet.py\ndef greet(name: str) -> str:\n    return f\"Hello, {name}!\"\n\nif __name__ == \"__main__\":\n    print(greet(input(\"Name: \")))\n~~~\n~~~python\n# app.py\nimport greet\nprint(\"imported without prompting\")\n~~~\nThe guard is false during an import, so only direct execution runs the prompt.",
  },
  "python/values-and-types": {
    hint: "`strip()` the whitespace, `split(':')` on the colon, then `int()` the second part.",
    solution:
      "~~~python\nraw = \"  item: 42 \"\nnumber = int(raw.strip().split(\":\")[1])\nprint(number, type(number))   # 42 <class 'int'>\n~~~\nChaining the calls works because each one returns a new string; nothing is mutated in place.",
  },
  "python/control-flow-and-functions": {
    hint: "Split on whitespace once, count characters with `len(text)`, and use `max(words, key=len)` with a guard for empty input.",
    solution:
      "~~~python\ndef summarise(text: str) -> dict:\n    words = text.split()\n    if not words:\n        return {\"words\": 0, \"chars\": len(text), \"longest\": \"\"}\n    return {\n        \"words\": len(words),\n        \"chars\": len(text),\n        \"longest\": max(words, key=len),\n    }\n\nprint(summarise(\"the quick brown fox\"))\nprint(summarise(\"\"))\n~~~\nReturning early for empty input avoids `ValueError` from `max()`.",
  },
  "python/collections-and-comprehensions": {
    hint: "Accumulate totals in a `defaultdict(int)`, then `max(totals, key=totals.get)`.",
    solution:
      "~~~python\nfrom collections import defaultdict\n\norders = [{\"customer\": \"ada\", \"total\": 42}, {\"customer\": \"ada\", \"total\": 8}, {\"customer\": \"grace\", \"total\": 30}]\n\ntotals = defaultdict(int)\nfor order in orders:\n    totals[order[\"customer\"]] += order[\"total\"]\n\ntop = max(totals, key=totals.get)\nprint(totals, \"top:\", top)\n~~~\n`defaultdict` removes the `if key not in dict` dance and keeps the loop linear.",
  },
  "python/files-errors-and-modules": {
    hint: "Use `csv.reader` with `enumerate(..., start=1)` so the line number in the message is the file's line number.",
    solution:
      "~~~python\nimport csv\n\nwith open(\"people.csv\", newline=\"\", encoding=\"utf-8\") as src, \\\n     open(\"clean.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as out:\n    reader = csv.reader(src)\n    writer = csv.writer(out)\n    writer.writerow([\"name\", \"email\"])\n    for line_no, row in enumerate(reader, start=1):\n        if len(row) < 2 or not row[1].strip():\n            print(f\"line {line_no}: missing email\")\n            continue\n        writer.writerow([row[0].strip(), row[1].strip()])\n~~~\nBoth files close on exit from the `with` block, including when a row raises.",
  },
  "react/components-and-jsx": {
    hint: "`Tag` takes `label` and optional `onRemove`; `TagList` maps labels and uses the label itself as the key.",
    solution:
      "~~~tsx\nfunction Tag({ label, onRemove }: { label: string; onRemove?: () => void }) {\n  return (\n    <span className=\"tag\">\n      {label}\n      {onRemove && (\n        <button type=\"button\" onClick={onRemove} aria-label={`Remove ${label}`}>\n          ×\n        </button>\n      )}\n    </span>\n  );\n}\n\nexport function TagList({ labels, onRemove }: { labels: string[]; onRemove: (label: string) => void }) {\n  return (\n    <div className=\"tags\">\n      {labels.map((label) => (\n        <Tag key={label} label={label} onRemove={() => onRemove(label)} />\n      ))}\n    </div>\n  );\n}\n~~~\nStable keys let React reuse the right DOM node when a tag is removed from the middle.",
  },
  "react/state-and-events": {
    hint: "Keep `todos` and `filter` in state, derive the visible list and the progress during render — never store them.",
    solution:
      "~~~tsx\nconst [todos, setTodos] = useState<Todo[]>([]);\nconst [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');\nconst visible = todos.filter((t) =>\n  filter === 'all' ? true : filter === 'done' ? t.done : !t.done,\n);\nconst percent = todos.length ? Math.round((todos.filter((t) => t.done).length / todos.length) * 100) : 0;\n\nconst toggle = (id: string) =>\n  setTodos((current) => current.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));\n~~~\nDeriving `visible` and `percent` keeps state minimal, so they can never disagree with the list.",
  },
  "react/effects-and-data": {
    hint: "Set a 300ms `setTimeout` inside `useEffect`, return a cleanup that clears it and aborts the previous request.",
    solution:
      "~~~tsx\nuseEffect(() => {\n  if (!query) return;\n  const controller = new AbortController();\n  const timer = setTimeout(async () => {\n    setLoading(true);\n    try {\n      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });\n      setData(await res.json());\n      setError(null);\n    } catch (err) {\n      if ((err as Error).name !== 'AbortError') setError(err as Error);\n    } finally {\n      setLoading(false);\n    }\n  }, 300);\n\n  return () => {\n    clearTimeout(timer);\n    controller.abort();\n  };\n}, [query]);\n~~~\nThe cleanup runs before the next effect, so only the last keystroke's request survives.",
  },
  "react/structure-and-rules": {
    hint: "A custom hook is just a function starting with `use`; each call gets its own state, which proves the isolation.",
    solution:
      "~~~tsx\nfunction useFetch<T>(url: string) {\n  const [data, setData] = useState<T | null>(null);\n  const [error, setError] = useState<Error | null>(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setLoading(true);\n    fetch(url, { signal: controller.signal })\n      .then((r) => r.json())\n      .then(setData)\n      .catch((e) => { if (e.name !== 'AbortError') setError(e); })\n      .finally(() => setLoading(false));\n    return () => controller.abort();\n  }, [url]);\n\n  return { data, error, loading };\n}\n~~~\nCalling `useFetch` in two components creates two independent `data` values — hooks share logic, not state.",
  },
  "ruby/getting-started": {
    hint: "`text.split`, `max_by(&:length)`, and `sort_by(&:length)`; read `ARGV.first` to accept a sentence from the terminal.",
    solution:
      "~~~ruby\ntext = ARGV.first || \"the quick brown fox\"\nwords = text.split\n\nputs \"words: #{words.length}\"\nputs \"longest: #{words.max_by(&:length)}\"\nputs words.sort_by(&:length).inspect\n~~~\n`ARGV` holds the arguments after the script name, so the same file works interactively and in a loop.",
  },
  "ruby/blocks-and-enumerables": {
    hint: "`each_with_object(Hash.new(0))` accumulates totals; `max_by(3)` returns the top three entries.",
    solution:
      "~~~ruby\ntotals = orders.each_with_object(Hash.new(0)) do |order, sum|\n  sum[order[:customer]] += order[:amount]\nend\n\ntotals.max_by(3) { |_customer, total| total }.each do |customer, total|\n  puts format(\"%-10s %8.2f\", customer, total)\nend\n~~~\n`Hash.new(0)` gives missing keys a default of zero, which removes the nil check inside the block.",
  },
  "ruby/classes-and-modules": {
    hint: "Raise a custom error from `check_out`, return a due date, and put the shared `due_date` calculation in a `Loanable` module.",
    solution:
      "~~~ruby\nmodule Loanable\n  LOAN_DAYS = 14\n  def due_date = Date.today + LOAN_DAYS\nend\n\nclass Library\n  class Unavailable < StandardError; end\n\n  include Loanable\n\n  def initialize(books) = @books = books\n\n  def check_out(isbn)\n    book = @books.find { |b| b[:isbn] == isbn }\n    raise Unavailable, \"#{isbn} is not on the shelf\" unless book && !book[:out]\n    book[:out] = true\n    due_date\n  end\nend\n~~~\nA specific error class lets callers rescue this failure without swallowing unrelated ones.",
  },
  "ruby/gems-and-rails": {
    hint: "`rails new`, `rails g model Note title:string body:text`, migrate, add `validates :title, presence: true`, then try a blank title in the console.",
    solution:
      "~~~bash\nrails new notes_app && cd notes_app\nrails g model Note title:string body:text\nrails db:migrate\n~~~\n~~~ruby\nclass Note < ApplicationRecord\n  validates :title, presence: true\nend\n~~~\n~~~ruby\nNote.create(title: \"\").errors.full_messages\n# => [\"Title can't be blank\"]\n~~~\n`create` returns an unsaved record with errors; `create!` raises instead.",
  },
  "rust/cargo-setup": {
    hint: "`cargo add rand`, use `rng.gen_range(1..=100)`, and run `cargo clippy -- -D warnings`.",
    solution:
      "~~~rust\nuse rand::Rng;\n\nfn main() {\n    let n: u32 = rand::thread_rng().gen_range(1..=100);\n    println!(\"{n}\");\n}\n~~~\n~~~bash\ncargo add rand\ncargo clippy -- -D warnings\n~~~\nThe `..=` range is inclusive; `1..100` would only reach 99.",
  },
  "rust/ownership": {
    hint: "Return `&str` tied to the inputs with a lifetime, and take `&mut Vec<String>` to add without moving ownership.",
    solution:
      "~~~rust\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn add(mut items: Vec<String>) -> Vec<String> {\n    items.push(String::from(\"new\"));\n    items\n}\n~~~\nReturning the vector moves it back to the caller; taking `&mut Vec<String>` would mutate in place without moving.",
  },
  "rust/structs-enums-match": {
    hint: "An enum `match` must cover every variant — that is what makes adding a variant a compile error rather than a runtime surprise.",
    solution:
      "~~~rust\n#[derive(Debug, Clone, Copy)]\nenum Light { Red, Green, Yellow }\n\nimpl Light {\n    fn next(self) -> Light {\n        match self {\n            Light::Red => Light::Green,\n            Light::Green => Light::Yellow,\n            Light::Yellow => Light::Red,\n        }\n    }\n}\n\nenum Payment { Card(String), Bank { iban: String } }\n\nimpl Payment {\n    fn label(&self) -> &str {\n        match self {\n            Payment::Card(_) => \"card\",\n            Payment::Bank { .. } => \"bank\",\n        }\n    }\n}\n~~~\nDeleting an arm breaks the build, which is exhaustive matching doing its job.",
  },
  "rust/errors-and-traits": {
    hint: "Define the trait first, implement it for a struct with a `HashMap`, and have the service take `&impl Repository` so tests can swap it.",
    solution:
      "~~~rust\ntrait Repository {\n    fn save(&mut self, id: u32, name: String);\n    fn find(&self, id: u32) -> Option<&String>;\n}\n\n#[derive(Default)]\nstruct MemoryRepo { items: std::collections::HashMap<u32, String> }\n\nimpl Repository for MemoryRepo {\n    fn save(&mut self, id: u32, name: String) { self.items.insert(id, name); }\n    fn find(&self, id: u32) -> Option<&String> { self.items.get(&id) }\n}\n\nstruct Service<R: Repository> { repo: R }\n\nimpl<R: Repository> Service<R> {\n    fn rename(&mut self, id: u32, name: &str) -> Result<(), String> {\n        self.repo.find(id).ok_or_else(|| format!(\"no item {id}\"))?;\n        self.repo.save(id, name.to_string());\n        Ok(())\n    }\n}\n~~~\nThe generic bound is the dependency injection: tests build `Service { repo: MemoryRepo::default() }` and need no database.",
  },
  "sql/select-basics": {
    hint: "Filter with `WHERE year > 2015`, ranges with `BETWEEN`, and sort with `ORDER BY pages DESC LIMIT 3`.",
    solution:
      "~~~sql\nCREATE TABLE books (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  author TEXT NOT NULL,\n  year INTEGER NOT NULL,\n  pages INTEGER NOT NULL\n);\n\nINSERT INTO books (title, author, year, pages) VALUES\n  ('Sapiens', 'Harari', 2011, 498),\n  ('Dune', 'Herbert', 1965, 412),\n  ('Educated', 'Westover', 2018, 334),\n  ('Piranesi', 'Clarke', 2020, 245),\n  ('The Hobbit', 'Tolkien', 1937, 310);\n\nSELECT title FROM books WHERE year > 2015 ORDER BY year;\nSELECT title FROM books WHERE pages BETWEEN 200 AND 400;\nSELECT title, pages FROM books ORDER BY pages DESC LIMIT 3;\n~~~\n`BETWEEN` is inclusive on both ends; that is why the 200- and 400-page books appear.",
  },
  "sql/joins": {
    hint: "`LEFT JOIN` from courses keeps empty ones; a second query joins from students to show who is enrolled.",
    solution:
      "~~~sql\nSELECT c.title, COUNT(e.student_id) AS students\nFROM courses c\nLEFT JOIN enrolments e ON e.course_id = c.id\nGROUP BY c.id, c.title\nORDER BY students DESC;\n\nSELECT s.name, c.title\nFROM students s\nJOIN enrolments e ON e.student_id = s.id\nJOIN courses c ON c.id = e.course_id\nORDER BY s.name, c.title;\n~~~\n`LEFT JOIN` + `COUNT(column)` counts enrolments (0 for empty courses); `COUNT(*)` would wrongly return 1.",
  },
  "sql/aggregation": {
    hint: "Group by the month expression and use `COUNT(DISTINCT customer_id)` for paying customers.",
    solution:
      "~~~sql\nSELECT strftime('%Y-%m', created_at) AS month,\n       SUM(amount) AS revenue,\n       COUNT(DISTINCT customer_id) AS paying_customers\nFROM orders\nWHERE status = 'paid'\nGROUP BY month\nORDER BY month;\n~~~\nIn PostgreSQL use `date_trunc('month', created_at)`. Filtering in `WHERE` (not `HAVING`) keeps the aggregate over paid orders only.",
  },
  "sql/schema-and-indexes": {
    hint: "Model users, courses, enrolments and progress with foreign keys; then compare `EXPLAIN` before and after `CREATE INDEX`.",
    solution:
      "~~~sql\nCREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT now());\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, slug TEXT UNIQUE NOT NULL);\nCREATE TABLE enrolments (\n  user_id INTEGER REFERENCES users(id),\n  course_id INTEGER REFERENCES courses(id),\n  enrolled_at TIMESTAMP NOT NULL DEFAULT now(),\n  PRIMARY KEY (user_id, course_id)\n);\nCREATE TABLE progress (\n  user_id INTEGER REFERENCES users(id),\n  lesson_slug TEXT NOT NULL,\n  completed_at TIMESTAMP NOT NULL DEFAULT now(),\n  PRIMARY KEY (user_id, lesson_slug)\n);\n\nEXPLAIN SELECT * FROM enrolments WHERE course_id = 7;\nCREATE INDEX enrolments_course_idx ON enrolments (course_id);\nEXPLAIN SELECT * FROM enrolments WHERE course_id = 7;\n~~~\nThe plan changes from a sequential scan to an index scan; the composite primary key already covers lookups by `user_id`.",
  },
  "swift/getting-started": {
    hint: "One pass with `min()`, `max()` and `reduce(0, +) / Double(count)`; return a labelled tuple.",
    solution:
      "~~~swift\nfunc stats(_ values: [Int]) -> (min: Int, max: Int, average: Double)? {\n    guard let low = values.min(), let high = values.max(), !values.isEmpty else { return nil }\n    let total = values.reduce(0, +)\n    return (low, high, Double(total) / Double(values.count))\n}\n\nif let s = stats([4, 9, 1, 7]) {\n    print(s.min, s.max, s.average)   // 1 9 5.25\n}\n~~~\nThe `guard` returns `nil` for an empty array instead of dividing by zero.",
  },
  "swift/optionals-and-types": {
    hint: "Use an `enum` with associated values, and a protocol extension to give every conforming type a default `receipt()`.",
    solution:
      "~~~swift\nenum Payment {\n    case card(last4: String, amount: Double)\n    case bank(iban: String, amount: Double)\n}\n\nprotocol Receiptable { var amount: Double { get } }\nextension Receiptable {\n    func receipt() -> String { String(format: \"Total: %.2f\", amount) }\n}\n\nextension Payment: Receiptable {\n    var amount: Double {\n        switch self {\n        case .card(_, let amount), .bank(_, let amount): return amount\n        }\n    }\n}\n~~~\nThe enum refuses to compile if a case lacks an `amount`, and the extension removes duplicate receipt code.",
  },
  "swift/collections": {
    hint: "`compactMap` drops nil emails, `Dictionary(grouping:by:)` counts domains, and `max(by:)` finds the winner.",
    solution:
      "~~~swift\nstruct User { let email: String? }\n\nlet users = [User(email: \"ada@example.com\"), User(email: nil), User(email: \"grace@navy.mil\"), User(email: \"lin@example.com\")]\n\nlet emails = users.compactMap { $0.email }.sorted()\nlet perDomain = emails.reduce(into: [String: Int]()) { counts, email in\n    let domain = email.split(separator: \"@\").last.map(String.init) ?? \"\"\n    counts[domain, default: 0] += 1\n}\nlet top = perDomain.max { $0.value < $1.value }?.key\n~~~\n`compactMap` turns `[String?]` into `[String]` in one step, which is safer than force-unwrapping.",
  },
  "swift/swiftui": {
    hint: "`@State private var notes: [Note]`, a `List` with `.onDelete`, and `.navigationTitle` + `NavigationLink` for detail.",
    solution:
      "~~~swift\nstruct Note: Identifiable { let id = UUID(); var text: String }\n\nstruct NotesView: View {\n    @State private var notes: [Note] = []\n\n    var body: some View {\n        NavigationStack {\n            List {\n                ForEach(notes) { note in\n                    NavigationLink(note.text) { Text(note.text).padding() }\n                }\n                .onDelete { offsets in notes.remove(atOffsets: offsets) }\n            }\n            .navigationTitle(\"Notes\")\n            .toolbar {\n                Button(\"Add\") { notes.append(Note(text: \"New note\")) }\n            }\n        }\n    }\n}\n~~~\n`@State` owns the array; `Identifiable` gives `ForEach` stable identity for animations and deletion.",
  },
  "typescript/why-typescript": {
    hint: "`total([\"1\", \"2\"])` fails because `string[]` is not `number[]`; turning off `strict` only removes `null` checks, not this error.",
    solution:
      "~~~typescript\nfunction total(items: number[]): number {\n  return items.reduce((sum, n) => sum + n, 0);\n}\n\ntotal([1, 2]);        // ok → 3\ntotal([\"1\", \"2\"]); // error: string[] is not assignable to number[]\n\nfunction sumUnknown(input: unknown): number {\n  if (!Array.isArray(input) || !input.every((n) => typeof n === 'number')) {\n    throw new TypeError('expected an array of numbers');\n  }\n  return input.reduce((sum, n) => sum + n, 0);\n}\n~~~\nWith `strict` off, `null`/`undefined` errors disappear — that silence is exactly the class of bug strict mode exists to catch.",
  },
  "typescript/types-and-interfaces": {
    hint: "Give both variants the shared fields, then `switch` on `payment.method` with an exhaustive `never` check.",
    solution:
      "~~~typescript\ntype Payment =\n  | { method: 'card'; amount: number; currency: string; last4: string }\n  | { method: 'bank'; amount: number; currency: string; iban: string };\n\nfunction label(payment: Payment): string {\n  switch (payment.method) {\n    case 'card': return `Card ending ${payment.last4}: ${payment.amount} ${payment.currency}`;\n    case 'bank': return `Bank transfer to ${payment.iban}: ${payment.amount} ${payment.currency}`;\n    default: {\n      const exhaustive: never = payment;\n      return exhaustive;\n    }\n  }\n}\n~~~\nThe `never` assignment turns a forgotten variant into a compile error instead of a runtime `undefined`.",
  },
  "typescript/generics": {
    hint: "Use `Record<K, T[]>` and let `K extends string` infer the literal union from the key function.",
    solution:
      "~~~typescript\nfunction groupBy<T, K extends string>(items: T[], key: (item: T) => K): Record<K, T[]> {\n  return items.reduce((groups, item) => {\n    const k = key(item);\n    (groups[k] ??= []).push(item);\n    return groups;\n  }, {} as Record<K, T[]>);\n}\n\nconst orders = [{ status: 'paid' as const }, { status: 'open' as const }];\nconst byStatus = groupBy(orders, (o) => o.status);\n// Record<'paid' | 'open', {status: 'paid' | 'open'}[]>\n~~~\nThe return type is keyed by the literal union, so `byStatus.paid` type-checks and `byStatus.nope` does not.",
  },
  "typescript/typescript-in-practice": {
    hint: "Parse with `JSON.parse` into `unknown`, validate with a type guard, and only then narrow to your type.",
    solution:
      "~~~typescript\ntype Course = { id: number; title: string };\n\nfunction isCourse(value: unknown): value is Course {\n  return (\n    typeof value === 'object' && value !== null &&\n    typeof (value as Course).id === 'number' &&\n    typeof (value as Course).title === 'string'\n  );\n}\n\nasync function loadCourses(path: string): Promise<Course[]> {\n  const raw: unknown = JSON.parse(await readFile(path, 'utf8'));\n  if (!Array.isArray(raw) || !raw.every(isCourse)) {\n    throw new Error('unexpected course data');\n  }\n  return raw;\n}\n~~~\n`JSON.parse` returns `any`, so annotating the result as `unknown` is what forces the check before use.",
  },
  "dbms-theory/relational-model": {
    hint: "Give every table a surrogate id, put a UNIQUE constraint on the natural key, and use NOT NULL plus REFERENCES for everything that must exist.",
    solution:
      "~~~sql\nCREATE TABLE members (\n  id        bigserial PRIMARY KEY,\n  email     text NOT NULL UNIQUE,\n  joined_at date NOT NULL DEFAULT current_date\n);\n\nCREATE TABLE books (\n  isbn   text PRIMARY KEY,\n  title  text NOT NULL,\n  author text NOT NULL\n);\n\nCREATE TABLE copies (\n  barcode text PRIMARY KEY,\n  isbn    text NOT NULL REFERENCES books(isbn) ON DELETE CASCADE\n);\n\nCREATE TABLE loans (\n  id          bigserial PRIMARY KEY,\n  barcode     text NOT NULL REFERENCES copies(barcode),\n  member_id   bigint NOT NULL REFERENCES members(id),\n  loaned_on   date NOT NULL DEFAULT current_date,\n  due_on      date NOT NULL,\n  returned_at date,\n  CHECK (due_on > loaned_on)\n);\n\nSELECT m.email, b.title, l.due_on\nFROM loans l\nJOIN members m ON m.id = l.member_id\nJOIN copies c ON c.barcode = l.barcode\nJOIN books b ON b.isbn = c.isbn\nWHERE l.returned_at IS NULL AND l.due_on < current_date;\n\nSELECT b.title\nFROM books b\nWHERE NOT EXISTS (\n  SELECT 1 FROM copies c JOIN loans l ON l.barcode = c.barcode\n  WHERE c.isbn = b.isbn\n);\n~~~\nThe barcode is a separate key from the ISBN because one title has many physical copies; loans reference the copy, never the title.",
  },
  "dbms-theory/normalization": {
    hint: "Find the functional dependencies first: carrier → phone, sku → name and price, shipment → carrier and warehouse. Then split so each dependency's left side is a key.",
    solution:
      "~~~text\ncarriers(id, name, phone)\nwarehouses(id, city)\nitems(sku, name, price_cents)\nshipments(id, carrier_id, warehouse_id, shipped_at)\nshipment_items(shipment_id, sku, quantity)\n~~~\n~~~sql\nSELECT c.name, sum(si.quantity * i.price_cents) / 100.0 AS value\nFROM shipments s\nJOIN carriers c ON c.id = s.carrier_id\nJOIN shipment_items si ON si.shipment_id = s.id\nJOIN items i ON i.sku = si.sku\nGROUP BY c.name\nORDER BY value DESC;\n~~~\nThe carrier phone stays in `carriers`, its single home. If every label needed it, you would copy it onto the label at print time (a deliberate snapshot), not store it again in `shipments`.",
  },
  "dbms-theory/transactions-acid": {
    hint: "Do the check and the two updates in one transaction, lock the row you read with `FOR UPDATE`, and retry the whole function when the database raises a serialization failure.",
    solution:
      "~~~sql\nBEGIN;\nSELECT balance_cents FROM accounts WHERE id = 1 FOR UPDATE;\n-- 50000 >= 5000, so proceed\nUPDATE accounts SET balance_cents = balance_cents - 5000 WHERE id = 1;\nUPDATE accounts SET balance_cents = balance_cents + 5000 WHERE id = 2;\nCOMMIT;\n~~~\n~~~python\nimport psycopg\n\ndef transfer(conn, src, dst, cents, attempts=3):\n    for _ in range(attempts):\n        try:\n            with conn.transaction():\n                row = conn.execute(\n                    \"SELECT balance_cents FROM accounts WHERE id = %s FOR UPDATE\", [src]\n                ).fetchone()\n                if row[0] < cents:\n                    raise ValueError(\"insufficient funds\")\n                conn.execute(\"UPDATE accounts SET balance_cents = balance_cents - %s WHERE id = %s\", [cents, src])\n                conn.execute(\"UPDATE accounts SET balance_cents = balance_cents + %s WHERE id = %s\", [cents, dst])\n            return\n        except psycopg.errors.SerializationFailure:\n            continue\n    raise RuntimeError(\"could not complete transfer\")\n~~~\nRead committed is not enough on its own: without `FOR UPDATE` two transfers can both read the old balance and both pass the check. `SELECT ... FOR UPDATE` locks the row, and serializable isolation turns any remaining conflict into an error you can retry.",
  },
  "dbms-theory/storage-and-indexes": {
    hint: "Match each query's leftmost column to the column it filters on, and use a partial index for the rare value.",
    solution:
      "~~~sql\n-- 1. filter by user, then ordered by time: one composite index serves both\nCREATE INDEX idx_events_user_time ON events (user_id, created_at DESC);\n\n-- 2. equality on kind followed by a range on created_at\nCREATE INDEX idx_events_kind_time ON events (kind, created_at);\n\n-- 3. expression index on a JSON field\nCREATE INDEX idx_events_plan ON events ((payload->>'plan'));\n\n-- a partial index is smaller and enough if you only query queued rows\nCREATE INDEX idx_events_pro ON events (created_at) WHERE payload->>'plan' = 'pro';\n~~~\n~~~sql\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM events WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;\n~~~\nLook for `Index Scan` or `Index Only Scan` instead of `Seq Scan`, and confirm the rows actually read are close to the limit rather than two million.",
  },
  "operating-systems/processes-and-threads": {
    hint: "Fork in a loop and check for `pid == 0`, sleep in the child, `waitpid` in the parent; the thread version needs its own start routine and a shared counter with a mutex.",
    solution:
      "~~~c\n#include <stdio.h>\n#include <stdlib.h>\n#include <sys/wait.h>\n#include <time.h>\n#include <unistd.h>\n\nint main(void) {\n    struct timespec start, now;\n    clock_gettime(CLOCK_MONOTONIC, &start);\n\n    for (int i = 1; i <= 3; i++) {\n        pid_t pid = fork();\n        if (pid == 0) {\n            sleep((unsigned)i);\n            printf(\"child %d finished\\n\", i);\n            fflush(stdout);\n            _exit(0);\n        }\n    }\n    for (int i = 0; i < 3; i++) wait(NULL);\n\n    clock_gettime(CLOCK_MONOTONIC, &now);\n    printf(\"elapsed %.1fs\\n\", (now.tv_sec - start.tv_sec) + (now.tv_nsec - start.tv_nsec) / 1e9);\n    return 0;\n}\n~~~\nThe thread version shares the address space, so a crash in one thread kills the whole process and any shared counter needs a mutex. The forked children each own their memory, so one segfault leaves the parent running.",
  },
  "operating-systems/scheduling": {
    hint: "Write the timeline first, then read completion times off it; waiting time is completion minus arrival minus burst.",
    solution:
      "~~~text\nFCFS:  P1 0-6, P2 6-14, P3 14-17, P4 17-20\nSJF:   P1 0-6, P3 6-9, P2 9-17, P4 17-20\nRR(3): P1 0-3, P2 3-6, P3 6-9, P4 9-11, P1 11-14, P2 14-17\n~~~\nAverage waiting time is lowest under SJF because short jobs are not stuck behind long ones; round robin has the best worst-case response time because every job runs within the first few quanta. FCFS suffers the convoy effect, and RR pays extra context switches when the quantum is small.",
  },
  "operating-systems/memory-and-paging": {
    hint: "Divide the address space by the page size to count pages, then explain that a multi-level table only stores the branches a process actually touches.",
    solution:
      "~~~text\n2^32 bytes / 2^12 bytes per page = 2^20 pages = 1,048,576 entries\nAt 4 bytes each that is 4 MB of page table per process, even for an empty process.\n~~~\nTwo levels split the 20-bit page number into 10 + 10 bits, so the top table has 1,024 entries and lower tables exist only for the regions a process uses — a few kilobytes instead of 4 MB. On a fault the kernel finds a free frame or evicts one, reads the page from disk, updates the page table and the TLB, then re-executes the faulting instruction, because the CPU cannot resume halfway through one.",
  },
  "operating-systems/deadlock-and-io": {
    hint: "Locking order is the fix: derive a total order from the account ids and always acquire the smaller one first.",
    solution:
      "~~~python\ndef transfer(a, b, cents):\n    first, second = sorted([a, b], key=lambda account: account.id)\n    with first.lock:\n        with second.lock:\n            if first.balance < cents:\n                raise ValueError(\"insufficient funds\")\n            first.balance -= cents\n            second.balance += cents\n~~~\nBoth threads now take the same two locks in the same order, so no cycle can form. On fork the child inherits copies of the descriptors, and after exec they stay open unless marked close-on-exec; a server that opens a file per request without closing it exhausts its descriptor limit and then cannot accept connections.",
  },
  "networks/how-requests-travel": {
    hint: "Use `dig +short` for the address, `dig NS` for the nameservers, then read the TTL to explain caching.",
    solution:
      "~~~bash\ndig github.com +short\ndig example.com +short\ndig example.com NS +short\ndig example.com +noall +answer\nnc -vz github.com 443\nnc -vz example.com 443\n~~~\nThe answer line carries a TTL; the resolver keeps the record until it expires, then asks the authoritative server again. The full path is: parse the URL, resolve the name (browser cache → OS cache → recursive resolver → root → TLD → authoritative), open a TCP connection to port 443, complete the TLS handshake, send the HTTP request, and only then receive the first byte.",
  },
  "networks/http-and-tls": {
    hint: "`curl -v` prints the request and response headers; `curl -I` shows the headers and certificate details.",
    solution:
      "~~~bash\ncurl -sv https://api.github.com/zen 2>&1 | grep -E '^(>|<) ' | head -20\ncurl -sI https://example.com | head -12\ncurl -o /dev/null -w 'status=%{http_code} dns=%{time_namelookup} tls=%{time_appconnect} total=%{time_total}\\n' https://example.com\n~~~\nThe second request with an `ETag` sends `If-None-Match`, and a `304` means the cached body is still valid, so no bytes are transferred. `Cache-Control: max-age=3600` lets the client skip the request entirely for an hour.",
  },
  "networks/tcp-vs-udp": {
    hint: "Ask whether a late or duplicated message is worse than a missing one, and whether ordering matters.",
    solution:
      "~~~text\nREST API        TCP  — every request and response must arrive intact and in order\nLive chess      TCP  — moves are state changes, losing one corrupts the game\nBackup upload   TCP  — integrity matters more than latency\nDNS lookup      UDP  — one small question, retry is cheap\nVideo call      UDP  — a late frame is useless, drop it and move on\nStock ticker    UDP  — only the latest price matters, not every intermediate value\n~~~\nQUIC runs on UDP because UDP is available everywhere and lets the application implement its own reliability per stream: a lost packet blocks only the stream it belonged to, unlike TCP where every stream shares one ordered byte sequence.",
  },
  "networks/debugging-networks": {
    hint: "Work outward: name, then port, then protocol, then application — each command rules out one layer.",
    solution:
      "~~~bash\ndig api.staging.example.com +short       # empty → DNS\nnc -vz api.staging.example.com 443       # timeout → firewall, refused → not listening\ncurl -v https://api.staging.example.com/health   # TLS or HTTP layer\n~~~\nIf DNS returns an address, name resolution is fine. If the port connects, the firewall is fine. If TLS completes without a certificate error, the transport is fine. A 504 that appears only through the proxy means the upstream never answered — the proxy log shows the timeout, but only the app's log shows why the handler took 30 seconds. Check the upstream's own logs and its database latency.",
  },
  "oop/classes-and-objects": {
    hint: "Validate in `__init__`, keep the fields private, and implement `__eq__` together with `__hash__`.",
    solution:
      "~~~python\nclass Rectangle:\n    def __init__(self, width: float, height: float):\n        if width <= 0 or height <= 0:\n            raise ValueError(\"dimensions must be positive\")\n        self._width, self._height = width, height\n\n    @classmethod\n    def square(cls, size: float) -> \"Rectangle\":\n        return cls(size, size)\n\n    @property\n    def width(self) -> float:\n        return self._width\n\n    @property\n    def height(self) -> float:\n        return self._height\n\n    def area(self) -> float:\n        return self._width * self._height\n\n    def perimeter(self) -> float:\n        return 2 * (self._width + self._height)\n\n    def __eq__(self, other: object) -> bool:\n        if not isinstance(other, Rectangle):\n            return NotImplemented\n        return (self._width, self._height) == (other._width, other._height)\n\n    def __hash__(self) -> int:\n        return hash((self._width, self._height))\n\nprint(Rectangle.square(3).area())        # 9\nprint(Rectangle(2, 3) == Rectangle(2, 3))  # True\n~~~\nDefining `__eq__` removes the default identity hash, so `__hash__` must be defined too or the object cannot be used in a set or as a dict key. Keeping it immutable means the hash never changes after insertion.",
  },
  "oop/encapsulation-and-invariants": {
    hint: "Store lines in a dict keyed by product id, expose a copy of the values, and compute the total from the lines rather than storing it.",
    solution:
      "~~~python\nclass ShoppingCart:\n    def __init__(self):\n        self._lines = {}\n\n    def add(self, product_id: str, unit_price_cents: int, quantity: int = 1):\n        if quantity <= 0 or unit_price_cents < 0:\n            raise ValueError(\"invalid line\")\n        line = self._lines.get(product_id)\n        if line is None:\n            self._lines[product_id] = [unit_price_cents, quantity]\n        else:\n            line[1] += quantity\n\n    @property\n    def total_cents(self) -> int:\n        return sum(price * qty for price, qty in self._lines.values())\n\n    @property\n    def items(self):\n        return tuple((pid, price, qty) for pid, (price, qty) in self._lines.items())\n\ncart = ShoppingCart()\ncart.add(\"py\", 1200, 2)\ncart.add(\"py\", 1200, 1)\nprint(cart.total_cents, cart.items)   # 3600 (('py', 1200, 3),)\n~~~\n`total_cents` is derived, so it cannot drift from the lines; `items` returns a tuple so callers cannot mutate internal state; `add` is the only way in, so both invariants hold.",
  },
  "oop/inheritance-and-polymorphism": {
    hint: "Define the contract once, give each method a dataclass holding what it needs, and let the checkout function accept the interface.",
    solution:
      "~~~python\nfrom dataclasses import dataclass\nfrom typing import Protocol\n\n@dataclass(frozen=True)\nclass Receipt:\n    reference: str\n\nclass PaymentMethod(Protocol):\n    def pay(self, amount_cents: int) -> Receipt: ...\n\nclass Card:\n    def __init__(self, last4: str): self.last4 = last4\n    def pay(self, amount_cents: int) -> Receipt:\n        return Receipt(f\"card-{self.last4}-{amount_cents}\")\n\nclass Wallet:\n    def __init__(self, balance: int): self.balance = balance\n    def pay(self, amount_cents: int) -> Receipt:\n        if amount_cents > self.balance:\n            raise ValueError(\"insufficient wallet balance\")\n        self.balance -= amount_cents\n        return Receipt(f\"wallet-{amount_cents}\")\n\ndef checkout(method: PaymentMethod, amount_cents: int) -> Receipt:\n    return method.pay(amount_cents)\n\nprint(checkout(Card(\"4242\"), 999).reference)   # card-4242-999\n~~~\n`checkout` depends only on `pay`, so adding a fourth method is a new class and no edit to checkout — that is the open/closed principle in practice, not a diagram.",
  },
  "oop/composition-and-solid": {
    hint: "Give each responsibility its own class, accept them in the constructor, and call them in order from one orchestrating method.",
    solution:
      "~~~python\nclass Validator:\n    def validate(self, data: dict) -> None:\n        if not data.get(\"email\"):\n            raise ValueError(\"email required\")\n\nclass PasswordHasher:\n    def hash(self, raw: str) -> str:\n        return \"hashed:\" + raw[::-1]\n\nclass UserRepository:\n    def __init__(self): self.rows = {}\n    def save(self, email: str, password_hash: str) -> None:\n        self.rows[email] = password_hash\n\nclass Notifier:\n    def welcome(self, email: str) -> None:\n        print(\"welcome\", email)\n\nclass UserSignup:\n    def __init__(self, validator, hasher, repo, notifier):\n        self.validator, self.hasher = validator, hasher\n        self.repo, self.notifier = repo, notifier\n\n    def run(self, data: dict) -> None:\n        self.validator.validate(data)\n        self.repo.save(data[\"email\"], self.hasher.hash(data[\"password\"]))\n        self.notifier.welcome(data[\"email\"])\n\nclass FakeNotifier:\n    def __init__(self): self.sent = []\n    def welcome(self, email): self.sent.append(email)\n\nfake = FakeNotifier()\nUserSignup(Validator(), PasswordHasher(), UserRepository(), fake).run(\n    {\"email\": \"ada@example.com\", \"password\": \"secret\"}\n)\nprint(fake.sent)   # ['ada@example.com']\n~~~\nEach collaborator can be replaced by a fake, so the test needs no database and no SMTP server; `UserSignup` has one reason to change — the order of the signup steps.",
  },
  "system-design/scaling-basics": {
    hint: "Sessions, uploads and cron each need a shared home once more than one process exists.",
    solution:
      "~~~text\n1. Sessions: sign a cookie and store the payload in Redis (or a sessions table),\n   so any instance can validate any request.\n2. Uploads: stream to object storage (S3/R2) and store only the key in the database.\n3. Cleanup: run it as a scheduled job that claims work from a queue with a lock,\n   not from inside the web process.\n~~~\nWithout graceful shutdown the load balancer keeps routing to an instance that is mid-upload; the process dies, the user sees a failed upload and the partial file is orphaned. Handle SIGTERM by marking the instance unready, finishing in-flight requests, then exiting.",
  },
  "system-design/caching": {
    hint: "Read the cache, fall back to the database, write with `setex`, and delete the key on updates.",
    solution:
      "~~~python\nimport json\n\ndef get_product(redis, db, slug):\n    key = f\"product:{slug}\"\n    raw = redis.get(key)\n    if raw is not None:\n        return json.loads(raw)\n    product = db.query_one(\"SELECT * FROM products WHERE slug = %s\", [slug])\n    redis.setex(key, 300, json.dumps(product))\n    return product\n\ndef update_product(redis, db, slug, fields):\n    db.execute(\"UPDATE products SET ... WHERE slug = %s\", [slug])\n    redis.delete(f\"product:{slug}\")     # delete after the write, never before\n~~~\nAt expiry a thousand requests miss at once and stampede the database. Two fixes: a short lock so one request recomputes while the rest wait, and jittered TTLs (300 + random 0–30s) so keys do not expire in the same second.",
  },
  "system-design/queues-and-async": {
    hint: "Generate the key at the API boundary, store it in the same transaction as the action, and make the worker check it before sending.",
    solution:
      "~~~sql\nCREATE TABLE email_jobs (\n  idempotency_key text PRIMARY KEY,\n  user_id         bigint NOT NULL,\n  sent_at         timestamptz,\n  attempts        integer NOT NULL DEFAULT 0\n);\n~~~\n~~~text\n1. POST /signup returns 201 and enqueues {job: welcome, key: signup:<user_id>}.\n2. Worker inserts the job into email_jobs ON CONFLICT DO NOTHING; if no row is\n   returned, the email already went out — acknowledge and stop.\n3. Send; on timeout retry with backoff 1s, 2s, 4s, 8s, 16s (+ jitter).\n4. After five failures move the message to the dead-letter queue and alert.\n~~~\nThe queue delivers at least once, so the duplicate is expected; the primary key makes the second delivery a no-op instead of a second email.",
  },
  "system-design/databases-at-scale": {
    hint: "Cheapest and least risky first: index, then cache, then read replicas, and only then partition.",
    solution:
      "~~~text\n1. Index — the dashboard queries filter by tenant_id and created_at; a composite\n   index removes the scan without changing architecture.\n2. Cache — the same 40 reads repeat per page load; cache the response per tenant\n   with a short TTL and invalidate on write.\n3. Read replica — send reporting and list queries there; keep the dashboard's\n   own-write reads on the primary.\n4. Partition — only if write volume or table size still exceeds one machine.\n~~~\nSharding by `tenant_id` makes a global \"total users\" count a scatter-gather across every shard: you must query all shards and sum, which is slow and fails if one shard is down. Keep global aggregates in a rollup table updated asynchronously.",
  },
  "docker/images-and-containers": {
    hint: "Publish port 5432, mount a named volume at the data directory, then `docker rm -f` the container and start a new one on the same volume.",
    solution:
      "~~~bash\ndocker run -d --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:16-alpine\nsleep 5\ndocker exec -it pg psql -U postgres -c 'CREATE TABLE keep(id int);'\ndocker rm -f pg\ndocker run -d --name pg2 -e POSTGRES_PASSWORD=secret -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:16-alpine\nsleep 5\ndocker exec -it pg2 psql -U postgres -c 'SELECT count(*) FROM keep;'\ndocker history postgres:16-alpine\n~~~\nThe table survives because `/var/lib/postgresql/data` is a volume, not the container's writable layer. `docker history` shows the base layers, largest first — usually the OS packages.",
  },
  "docker/dockerfile": {
    hint: "Install into a wheel-based layer before copying source, then copy the installed packages into a slim runtime stage.",
    solution:
      "~~~dockerfile\n# syntax=docker/dockerfile:1\nFROM python:3.12-slim AS build\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir --prefix=/install -r requirements.txt\n\nFROM python:3.12-slim\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nRUN useradd --create-home --uid 10001 app\nWORKDIR /app\nCOPY --from=build /install /usr/local\nCOPY . .\nUSER app\nEXPOSE 8000\nCMD [\"python\", \"-m\", \"uvicorn\", \"app.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\n~~~\n\n\nEditing `requirements.txt` invalidates the `COPY` layer and everything after it, so dependencies reinstall. Editing `app.py` only rebuilds the final source copy — the pip layer is reused from cache.",
  },
  "docker/compose": {
    hint: "`condition: service_healthy` needs a real healthcheck; service names are DNS names inside the Compose network.",
    solution:
      "~~~yaml\nservices:\n  api:\n    build: .\n    ports: [\"3000:3000\"]\n    env_file: .env\n    environment:\n      DATABASE_URL: postgres://app:secret@db:5432/app\n      REDIS_URL: redis://cache:6379\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: secret\n      POSTGRES_DB: app\n    volumes: [\"pgdata:/var/lib/postgresql/data\"]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U app\"]\n      interval: 5s\n      retries: 10\n  cache:\n    image: redis:7-alpine\nvolumes:\n  pgdata:\n~~~\n`docker compose down` removes the containers and the network but keeps named volumes; `down -v` deletes the volumes too. The API reaches the database at `db:5432` because Compose registers each service name in its internal DNS.",
  },
  "docker/deploy-and-secrets": {
    hint: "Config arrives as environment variables at runtime; the image only contains code. Rollback is redeploying the previous immutable tag.",
    solution:
      "~~~bash\ngit rev-parse --short HEAD            # 4f2c1a9\ndocker build -t ghcr.io/acme/api:4f2c1a9 .\ndocker push ghcr.io/acme/api:4f2c1a9\ndocker run -d --name api --env-file .env.production -p 3000:3000 ghcr.io/acme/api:4f2c1a9\n~~~\nCommit → build → tag with the SHA → push → the platform pulls that exact digest → healthcheck passes → traffic shifts.\n\nA leaked key inside an image layer stays readable in the image history even if a later layer deletes the file, and the image may already be pulled. Rotate the key immediately, rebuild without it, and push with a new tag; treat the old value as public.",
  },
  "android/kotlin-for-android": {
    hint: "Use `data class` for value types, `sumOf` for the total, `filter` for the search, and the elvis operator for the nullable name.",
    solution:
      "~~~kotlin\ndata class Lesson(val slug: String, val minutes: Int)\ndata class Course(val slug: String, val title: String, val lessons: List<Lesson>, val instructor: String?)\n\nfun totalMinutes(course: Course): Int = course.lessons.sumOf { it.minutes }\n\nfun search(courses: List<Course>, term: String): List<Course> =\n    courses.filter { it.title.contains(term, ignoreCase = true) }\n\nfun instructorLabel(course: Course): String =\n    course.instructor ?: \"Staff\"\n\nval course = Course(\"python\", \"Python\", listOf(Lesson(\"intro\", 12), Lesson(\"types\", 18)), null)\nprintln(totalMinutes(course))       // 30\nprintln(instructorLabel(course))    // Staff\n~~~\n`instructor` is `String?`, so the compiler refuses to use it as a non-null `String` until you handle the null with `?:` or `?.` — that is the null safety the type system enforces.",
  },
  "android/android-anatomy": {
    hint: "Opening runs onCreate → onStart → onResume; pressing home runs onPause → onStop; rotating recreates the activity.",
    solution:
      "~~~text\nopen        onCreate → onStart → onResume\nhome        onPause → onStop\nreturn      onRestart → onStart → onResume\nrotate      onPause → onStop → onDestroy → onCreate → onStart → onResume\nback        onPause → onStop → onDestroy\n~~~\nOn rotation, save the query text with `rememberSaveable` or `savedInstanceState`; do not restart a network load in `onCreate` without checking for an existing ViewModel, or every rotation fires a second request. Never start long work in `onCreate` unconditionally — it runs again after every configuration change.",
  },
  "android/compose-ui": {
    hint: "Keep the query in `rememberSaveable`, derive the filtered list with `remember(query, lessons)`, and give `items` a stable key.",
    solution:
      "~~~kotlin\n@Composable\nfun SearchScreen(lessons: List<Lesson>) {\n    var query by rememberSaveable { mutableStateOf(\"\") }\n    val visible = remember(query, lessons) {\n        lessons.filter { it.title.contains(query, ignoreCase = true) }\n    }\n\n    Column(Modifier.padding(16.dp)) {\n        OutlinedTextField(\n            value = query,\n            onValueChange = { query = it },\n            label = { Text(\"Search lessons\") },\n            modifier = Modifier.fillMaxWidth(),\n        )\n        TextButton(onClick = { query = \"\" }) { Text(\"Clear\") }\n\n        if (visible.isEmpty()) {\n            Text(\"No lessons match\\\"$query\\\"\", modifier = Modifier.padding(vertical = 24.dp))\n        } else {\n            LazyColumn {\n                items(visible, key = { it.slug }) { lesson ->\n                    Text(lesson.title, modifier = Modifier.padding(vertical = 12.dp))\n                }\n            }\n        }\n    }\n}\n~~~\nWriting `query` recomposes `SearchScreen`; the `remember(query, lessons)` block recomputes the filtered list, and `LazyColumn` only re-lays-out the visible rows. `rememberSaveable` keeps the text across rotation.",
  },
  "android/state-and-navigation": {
    hint: "Loading, lesson, progress and error belong in the ViewModel; the message channel belongs there too, as an event rather than state.",
    solution:
      "~~~kotlin\ndata class LessonUiState(\n    val loading: Boolean = true,\n    val title: String = \"\",\n    val progress: Float = 0f,\n    val completed: Boolean = false,\n    val error: String? = null,\n)\n\nclass LessonViewModel(private val repo: LessonRepository) : ViewModel() {\n    private val _state = MutableStateFlow(LessonUiState())\n    val state: StateFlow<LessonUiState> = _state.asStateFlow()\n\n    private val _messages = Channel<String>(Channel.BUFFERED)\n    val messages = _messages.receiveAsFlow()\n\n    fun load(slug: String) {\n        viewModelScope.launch {\n            _state.update { it.copy(loading = true, error = null) }\n            runCatching { repo.lesson(slug) }\n                .onSuccess { lesson -> _state.update { it.copy(loading = false, title = lesson.title) } }\n                .onFailure { e -> _state.update { it.copy(loading = false, error = e.message) } }\n        }\n    }\n\n    fun complete() {\n        if (_state.value.completed) return\n        _state.update { it.copy(completed = true) }\n        viewModelScope.launch {\n            repo.markComplete()\n            _messages.send(\"Lesson complete\")\n        }\n    }\n}\n~~~\nRotation keeps the ViewModel, so the loaded lesson and progress survive. A failed request sets `error` and leaves the screen retryable. A double tap hits the `completed` guard and does not enqueue two writes.",
  },
  "numpy-pandas/numpy-arrays": {
    hint: "Use `mean`, a mask for days above the mean, `argsort` for the hottest days, and min–max scaling with broadcasting.",
    solution:
      "~~~python\nimport numpy as np\n\ntemps = np.array([21.5, 23.0, 19.8, 25.4, 27.1, 26.0, 22.3, 18.9, 24.6, 28.2, 29.0, 25.1, 20.4, 23.7])\nmean = temps.mean()\nprint(f\"mean {mean:.1f}\")                      # 24.0\n\nhottest = temps[np.argsort(temps)[-3:]][::-1]\nprint(hottest)                                 # [29.  28.2 27.1]\n\nprint(int((temps > mean).sum()))               # 7\n\nnormalised = (temps - temps.min()) / (temps.max() - temps.min())\nprint(np.round(normalised[:4], 2))             # [0.26 0.41 0.09 0.64]\n~~~\nEvery step is vectorised: no loop, one pass per operation, and `(temps - min) / (max - min)` relies on broadcasting a scalar across the array.",
  },
  "numpy-pandas/pandas-basics": {
    hint: "Read with `pd.read_csv`, filter with a parenthesised mask, and derive `hours` with a vectorised division.",
    solution:
      "~~~python\nimport pandas as pd\nfrom io import StringIO\n\ndf = pd.read_csv(StringIO(\"\"\"title,level,minutes,students\nPython,beginner,85,1200\nSQL,beginner,70,980\nReact,intermediate,95,760\nRust,advanced,90,\n\"\"\"))\n\nprint(df.shape, df.dtypes.to_dict())\nfiltered = df[(df[\"level\"] == \"beginner\") & (df[\"students\"] > 800)]\nprint(filtered[\"title\"].tolist())            # ['Python', 'SQL']\n\ndf[\"hours\"] = (df[\"minutes\"] / 60).round(1)\nprint(df.sort_values(\"hours\", ascending=False)[[\"title\", \"hours\"]])\nprint(int(df[\"students\"].isna().sum()))     # 1\n~~~\nThe `students` column is `float64` rather than `int64` precisely because one value is missing — check dtypes before assuming whole numbers.",
  },
  "numpy-pandas/grouping-and-joins": {
    hint: "Merge first with `validate`, then `groupby` the merged table so revenue can be attributed to a country.",
    solution:
      "~~~python\nimport pandas as pd\n\norders = pd.DataFrame({\n    \"order_id\": [1, 2, 3, 4],\n    \"customer_id\": [10, 10, 11, 12],\n    \"amount\": [40.0, 60.0, 25.0, 90.0],\n})\ncustomers = pd.DataFrame({\"customer_id\": [10, 11, 12], \"country\": [\"IN\", \"US\", \"IN\"]})\n\nmerged = orders.merge(customers, on=\"customer_id\", how=\"left\", validate=\"many_to_one\")\n\nprint(merged.groupby(\"country\", as_index=False).agg(\n    revenue=(\"amount\", \"sum\"),\n    avg_order=(\"amount\", \"mean\"),\n).sort_values(\"revenue\", ascending=False))\n\nprint(merged.groupby(\"customer_id\").size().rename(\"orders\"))\n~~~\nWith a duplicate `customer_id` in `customers`, `validate=\"many_to_one\"` raises instead of silently doubling the revenue — the join would otherwise multiply order rows.",
  },
  "numpy-pandas/cleaning-and-analysis": {
    hint: "`pd.to_numeric(..., errors=\"coerce\")`, `pd.to_datetime`, string cleanup with `.str`, dedupe on the business key, then assert.",
    solution:
      "~~~python\nimport pandas as pd\nfrom io import StringIO\n\ndf = pd.read_csv(StringIO(\"\"\"id,name,signup,spend,plan\n1,Ada,2024-01-15,49.99,pro\n2,grace,2024-02-01,0,basic\n3,Ada,2024-03-10,n/a,pro\n4,linus,2024-03-11,120.50,pro\n5,linus,2024-03-11,120.50,pro\n\"\"\"))\n\ndf[\"spend\"] = pd.to_numeric(df[\"spend\"], errors=\"coerce\")\ndf[\"signup\"] = pd.to_datetime(df[\"signup\"])\ndf[\"name\"] = df[\"name\"].str.strip().str.title()\ndf[\"plan\"] = df[\"plan\"].str.lower()\ndf[\"spend\"] = df[\"spend\"].fillna(0)      # unknown spend counted as zero, documented\ndf = df.drop_duplicates(subset=[\"name\", \"signup\"], keep=\"first\")\n\nassert df[\"id\"].is_unique\nassert df[\"spend\"].ge(0).all()\n\nmonthly = df.set_index(\"signup\").resample(\"MS\")[\"spend\"].sum()\nprint(monthly)\nprint(df.groupby(\"plan\")[\"spend\"].mean().round(2))\n~~~\nFilling with zero is a claim that the customer spent nothing; if the value were genuinely unknown, dropping the row or reporting the count of unknowns would be the honest choice.",
  },
  "statistics/describing-data": {
    hint: "One 30-second value dominates the mean; the median and p95 describe the typical and the slow-tail request without it.",
    solution:
      "~~~python\nimport statistics as stats\n\nfast = [80, 95, 110, 120, 130, 140, 150, 165, 180, 200, 210, 220, 240, 260, 280, 300, 320, 350, 400]\ntimes = fast + [30000]\n\nprint(round(stats.mean(times)))                 # 1738 ms\nprint(stats.median(times))                      # 200 ms\nprint(round(stats.pstdev(times)))               # ~6400 ms\nq1, _, q3 = stats.quantiles(times, n=4)\nprint(q1, q3, q3 - q1)                          # 135 305 170\nprint([t for t in times if t > q3 + 1.5 * (q3 - q1)])   # [30000]\n~~~\nThe mean says 1.7 s, which no user experienced; the median says 200 ms and p95 sits near 400 ms after excluding the pathological call. Write both, and name the outlier.",
  },
  "statistics/sampling-and-clt": {
    hint: "SE = sd / sqrt(n); the interval is mean ± 1.96 × SE, and error shrinks with the square root of n.",
    solution:
      "~~~python\nimport math\n\nn, mean, sd = 400, 18.0, 9.0\nse = sd / math.sqrt(n)\nlo, hi = mean - 1.96 * se, mean + 1.96 * se\nprint(round(se, 2), (round(lo, 2), round(hi, 2)))   # 0.45 (17.12, 18.88)\n\nn2 = 1600\nse2 = sd / math.sqrt(n2)\nprint(round(se2, 2), (round(18 - 1.96 * se2, 2), round(18 + 1.96 * se2, 2)))  # 0.23 (17.56, 18.44)\n~~~\nQuadrupling the sample halves the standard error. The interval still only describes the people you could reach: a survey of logged-in desktop users, or one sent only to active accounts, is biased no matter how large it is.",
  },
  "statistics/hypothesis-tests": {
    hint: "8.2% versus 9.7% is 1.5 points absolute and about 18% relative — but with 1,000 per arm the interval includes zero.",
    solution:
      "~~~text\nH0: conversion is the same in both variants (pB - pA = 0)\nH1: conversion differs\nTest: two-proportion z-test (or chi-square); alpha = 0.05, decided in advance\n\nabsolute difference: 9.7% - 8.2% = 1.5 points\nrelative difference: 1.5 / 8.2 = 18%\nstandard error: sqrt(p(1-p)(1/nA + 1/nB)) ~ 1.2 points\nso the 95% interval is roughly -0.9 to +3.9 points\n~~~\nA p-value of 0.24 means data this extreme would appear 24% of the time if there were no effect — no evidence of a difference, not proof of none. Shipping on it would be shipping noise; run longer or accept the null and move to a bigger idea.",
  },
  "statistics/correlation-and-regression": {
    hint: "Tickets may be a consequence of engagement, a cause of churn, or both may follow from company size; only randomisation settles it.",
    solution:
      "~~~text\n1. Heavier users open more tickets and also stay longer (usage drives both).\n2. Users who are about to churn open tickets trying to fix problems (reverse cause).\n3. Company size / plan drives both ticket volume and retention (confounder).\n\nCheck first: plan or account size, plus tickets in the first 30 days vs later\n(does the order in time support one direction?).\n\nExperiment: randomly assign a support tier (fast vs standard response) and compare\n30-day retention. Randomisation breaks the link between the treatment and the\nconfounders, which no regression on observational data can do.\n\nR2 = 0.12 means tickets explain 12% of the variance in retention: the line is\nbarely better than predicting the mean, so it cannot support a retention story.\n~~~",
  },
  "machine-learning/what-ml-is": {
    hint: "Classification or regression by label type; grouping has no label; and any feature that only exists after the outcome is leakage.",
    solution:
      "~~~text\nnext month's revenue   supervised regression   label: revenue_next_30d\ngroup users by behaviour  unsupervised clustering  no label\nduplicate tickets     supervised classification  label: is_duplicate\n\nfeatures for revenue: trailing 30/90-day revenue, plan, seats, support tickets,\nfeature adoption count\nleakage: \"cancellation reason\" or \"refund issued\" — they exist only after the\nperiod being predicted, so the model would learn the answer\n~~~\nAlso split by time: train on months 1–9, validate on 10, test on 11. A random split lets the future leak into training when rows are not independent.",
  },
  "machine-learning/regression": {
    hint: "Print the loss every 200 steps for each learning rate; too small crawls, too large diverges, and 0.01 converges in a few hundred steps.",
    solution:
      "~~~python\nxs = [1, 2, 3, 4, 5]\nys = [2.0, 4.1, 5.8, 8.2, 9.9]\n\ndef train(lr, steps=2000, report=200):\n    w, b = 0.0, 0.0\n    for step in range(steps):\n        preds = [w * x + b for x in xs]\n        errors = [p - y for p, y in zip(preds, ys)]\n        loss = sum(e * e for e in errors) / len(errors)\n        dw = 2 * sum(e * x for e, x in zip(errors, xs)) / len(xs)\n        db = 2 * sum(errors) / len(errors)\n        w -= lr * dw\n        b -= lr * db\n        if step % report == 0:\n            print(f\"lr={lr} step={step} loss={loss:.3f} w={w:.2f}\")\n    return w, b, loss\n\ntrain(0.001)\ntrain(0.01)\ntrain(0.5)\n~~~\nlr = 0.001 barely moves in 2,000 steps; lr = 0.01 converges to w ≈ 1.97, b ≈ 0.03; lr = 0.5 overshoots and the loss jumps upward or becomes enormous. The loss stops improving because it has reached the minimum for this model — a straight line cannot fit the points any better.",
  },
  "machine-learning/classification": {
    hint: "TP = 70, FN = 30, FP = 240, TN = 9,660. Precision divides by everything you flagged; recall divides by everything that was real.",
    solution:
      "~~~text\nTP 70   FN 30\nFP 240  TN 9660\n\nprecision = 70 / (70 + 240) = 22.6%\nrecall    = 70 / (70 + 30)  = 70%\nF1        = 2 * 0.226 * 0.70 / (0.226 + 0.70) = 0.34\naccuracy  = (70 + 9660) / 10000 = 97.3%\nbase rate = 100 / 10000 = 1%\n~~~\nAccuracy is 97.3% while the model flags 310 transactions to catch 70 — three false alarms for every real one. If a false alarm costs an analyst five minutes, that is 20 hours of review per 70 catches. Optimise precision if review time is the constraint, recall if a missed fraud is catastrophic; F1 or a cost-weighted score if both matter.",
  },
  "machine-learning/overfitting-and-evaluation": {
    hint: "Look for target leakage, temporal leakage, preprocessing leakage, duplicate entities and a distribution shift; then rebuild the split to match deployment.",
    solution:
      "~~~text\n1. Target leakage — is any feature derived from the label? (refund flag, outcome text)\n2. Temporal leakage — was any feature computed after the prediction time?\n3. Preprocessing leakage — was scaling/imputation fit on the full dataset?\n4. Duplicate entities — do the same users appear in train and test? dedupe by user\n5. Distribution shift — does production traffic match the training window?\n\nRebuild: split by time (train months 1-9, validate 10, test 11), fit every\ntransformation on the training window only, dedupe by user, and report the\nbase rate next to the score.\n~~~\nIf the rebuilt offline score tracks production closely, the original gap was evaluation; if it stays high while production fails, the features are not available or not stable at prediction time.",
  },
  "projects/scoping-a-project": {
    hint: "Write the core loop in one sentence, then delete every feature that is not on it.",
    solution:
      "~~~text\nProblem: I track finished lessons in a spreadsheet and forget what is next.\nCore loop: open the list -> mark a lesson done -> see the next lesson.\n\nStories (all with acceptance criteria):\n- see lessons grouped by course\n- mark done, persisted across reloads\n- show next incomplete lesson\n- search by title\n- clear all progress with a confirm\n\nIn this version: local storage, one course, keyboard-friendly toggles.\nNot in this version: accounts, sync, sharing, ratings, dark mode, import.\n\nEstimate: data model 1h, list 3h, toggle 2h, persistence 2h, next-lesson 1h,\nsearch 1h, empty states 2h, polish 4h = 16h.\n~~~\nSixteen hours is one weekend if nothing else appears — so the out-of-scope list is what makes the estimate real.",
  },
  "projects/building-it": {
    hint: "Four milestones ending in something demonstrable: skeleton, loop, polish, publish.",
    solution:
      "~~~text\nM1 Walking skeleton — done when the app deploys and one page renders.\nM2 Core loop — done when a lesson can be marked done and survives a reload.\nM3 Polish — done when empty state, error state, 375px layout and keyboard\n   toggling all work.\nM4 Publish — done when README, screenshot, live URL and case study exist.\n\nFirst commits:\n1. chore: vite + react + tailwind scaffold\n2. feat: render the lesson list from a fixture\n3. feat: persist completion to localStorage\n\nTime-box: styling. Two hours maximum in M2; everything visual waits for M3.\n~~~\nDeploying in M1 turns deployment into a five-minute step rather than a day of surprises at the end.",
  },
  "projects/shipping-and-writing-up": {
    hint: "Deploy from the repository, put configuration in env vars, then write the problem, the decisions and the hard bug.",
    solution:
      "~~~markdown\n# Reading List\n\nTrack the lessons you have finished, in one page, without a spreadsheet.\n\n![screenshot](docs/screenshot.png)\n\n**Live:** https://reading-list.example.dev\n\n## What it does\n- Lists lessons by course and marks them done\n- Shows the next incomplete lesson\n- Keeps everything in your browser\n\n## Decisions\n- localStorage over a backend: single user, no accounts, zero ops. A database\n  would be right the moment sync or sharing appears.\n- No router: one screen, so a modal beat a route table.\n\n## Hardest part\nProgress briefly reset on reload because the write happened inside a render.\nMoving it into an effect fixed the race; the fix is covered by a test.\n\n## Next\nExport/import JSON, then syncing across devices with an account.\n~~~\nThree sentences for the interview: what it is, the hardest decision, what you would build next.",
  },
};
