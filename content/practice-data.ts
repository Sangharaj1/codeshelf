export type ExerciseHelpEntry = { hint: string; solution: string };

/** Keyed by `${courseSlug}/${lessonSlug}`. */
export const exerciseHelpData: Record<string, ExerciseHelpEntry> = {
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
      "~~~cmake\ncmake_minimum_required(VERSION 3.20)\nproject(demo CXX)\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_FLAGS \"${CMAKE_CXX_FLAGS} -Wall -Wextra -Werror\")\nadd_executable(app main.cpp greeter.cpp)\n~~~\n~~~cpp\n// greeter.h\n#pragma once\n#include <string>\nstd::string greet(const std::string &name);\n~~~\n~~~cpp\n// greeter.cpp\n#include \"greeter.h\"\nstd::string greet(const std::string &name) { return \"Hello, \" + name; }\n~~~\nBuild with `cmake -S . -B build && cmake --build build`.",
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
    solution:
      "Binary search: **O(log n)** — each step halves the search range.\nBuilding a set from a list: **O(n)** — one pass, each insert amortised O(1).\nChecking every pair: **O(n²)** — n(n−1)/2 comparisons.\nMerging two sorted lists: **O(n + m)** — each element is copied once.\n\nJustify each by counting the operations that touch the input, then drop constants.",
  },
  "dsa/arrays-and-two-pointers": {
    hint: "For two-sum keep a dictionary of value → index; for the longest subarray use a running sum with a shrinking left pointer.",
    solution:
      "~~~python\ndef two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n    return []\n\ndef longest_at_most(nums, limit):\n    left = total = best = 0\n    for right, n in enumerate(nums):\n        total += n\n        while total > limit:\n            total -= nums[left]\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n~~~\nThe sliding window is O(n) because `left` only moves forward.",
  },
  "dsa/hashing-and-stacks": {
    hint: "Count characters in a dictionary for the first unique one; for postfix, push operands and pop two for each operator.",
    solution:
      "~~~python\ndef first_unique(text):\n    counts = {}\n    for ch in text:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in text:\n        if counts[ch] == 1:\n            return ch\n    return None\n\ndef eval_postfix(expr):\n    stack = []\n    for token in expr.split():\n        if token in {\"+\", \"-\", \"*\", \"/\"}:\n            b, a = stack.pop(), stack.pop()\n            stack.append({\"+\": a + b, \"-\": a - b, \"*\": a * b, \"/\": a / b}[token])\n        else:\n            stack.append(float(token))\n    return stack[-1]\n~~~\nBoth are O(n); the second pass over `text` is what keeps it linear instead of O(n²).",
  },
  "dsa/trees-and-graphs": {
    hint: "BFS keeps a queue and a parent map; cycle detection in a directed graph needs a `visiting` set alongside `visited`.",
    solution:
      "~~~python\nfrom collections import deque\n\ndef shortest_path(graph, start, goal):\n    queue, parent = deque([start]), {start: None}\n    while queue:\n        node = queue.popleft()\n        if node == goal:\n            path = []\n            while node is not None:\n                path.append(node)\n                node = parent[node]\n            return path[::-1]\n        for nxt in graph[node]:\n            if nxt not in parent:\n                parent[nxt] = node\n                queue.append(nxt)\n    return None\n\ndef has_cycle(graph):\n    visiting, done = set(), set()\n    def dfs(node):\n        if node in visiting:\n            return True\n        if node in done:\n            return False\n        visiting.add(node)\n        for nxt in graph[node]:\n            if dfs(nxt):\n                return True\n        visiting.discard(node)\n        done.add(node)\n        return False\n    return any(dfs(n) for n in graph if n not in done)\n~~~\nThe `visiting` set distinguishes a back edge (a cycle) from a node reached twice through different paths.",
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
};
