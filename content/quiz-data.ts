/**
 * Compact quiz rows: "question|option A|option B|option C|option D|answerIndex|explanation"
 * Keyed by `${courseSlug}/${lessonSlug}`.
 */
import { dsaIntermediateQuiz } from "./quiz-data-dsa-intermediate";
import { dsaAdvancedQuiz } from "./quiz-data-dsa-advanced";

export const quizData: Record<string, string[]> = {
  ...dsaIntermediateQuiz,
  ...dsaAdvancedQuiz,
  "c/compilation": [
    "Which gcc flag turns warnings into build failures?|-Wall|-Werror|-O2|-g|1|`-Werror` promotes every warning to an error, so the build stops instead of shipping suspicious code.",
    "Which stage turns object files into an executable?|Preprocessing|Compiling|Assembling|Linking|3|The linker resolves symbols between object files and libraries and produces the final binary.",
    "What does `gcc -E hello.c` print?|The executable|Assembly code|Preprocessed source with headers expanded|A memory dump|2|`-E` stops after preprocessing, so you see the source after `#include` and macro expansion.",
  ],
  "c/types-and-io": [
    "Which format specifier prints a `double`?|%d|%f|%s|%c|1|`%f` (or `%.1f` for one decimal) matches a `double`; `%d` expects an `int`.",
    "What is the usual size of a C `int` on 64-bit desktop platforms?|1 byte|2 bytes|4 bytes|8 bytes|2|It is typically 4 bytes (32 bits), but the standard only guarantees at least 16 bits — that is why `<stdint.h>` exists.",
    "Which call prints 42 padded to five columns?|printf(\"%5d\", 42)|printf(\"%-d\", 42)|printf(\"%5s\", 42)|printf(\"%f\", 42)|0|The field width goes between `%` and the conversion: `%5d` right-aligns in five columns.",
  ],
  "c/pointers": [
    "What does `*p` give you when `p` is an `int *`?|The address of p|The value p points to|The size of p|A copy of p|1|`*p` dereferences the pointer; `p` alone is the address.",
    "Why does a swap function take `int *a, int *b`?|Pointers are faster|C passes arguments by value, so pointers let you modify the caller's variables|Arrays require pointers|It avoids copying the integers|1|Without a pointer you edit local copies; the pointer lets the callee write to the caller's storage.",
    "What should a function do before dereferencing a pointer argument?|Check it for NULL|Free it|Cast it to int|Print it|0|Dereferencing NULL is undefined behaviour, so guard the pointer first.",
  ],
  "c/memory-and-structs": [
    "Which function resizes an existing heap allocation?|malloc|calloc|realloc|free|2|`realloc` grows or shrinks a block, copying the contents when it has to move.",
    "What causes a memory leak in C?|Calling free twice|Losing the last pointer to an allocation without freeing it|Using a struct|Passing a pointer to a function|1|Nothing can free memory once every pointer to it is gone.",
    "Why should you assign `realloc` to a temporary pointer?|It is faster|If realloc fails it returns NULL and the original block would leak|It avoids warnings|It keeps the size|1|Overwriting the only pointer with NULL loses the original block; assign to a temp, check, then replace.",
  ],
  "cpp/getting-started": [
    "Which file usually contains the definition of a function declared in a header?|A .h file|A .cpp file|CMakeLists.txt|A .o file|1|Headers declare, source files define — that is what lets several files share one declaration.",
    "What does `#pragma once` do?|Runs the file once|Prevents the header being included twice|Optimises the build|Includes a library|1|It is the common include guard against duplicate definitions in one translation unit.",
    "Which CMake command creates an executable target?|add_library|add_executable|target_link_libraries|project|1|`add_executable(app main.cpp)` lists the sources that become the program.",
  ],
  "cpp/classes-and-raii": [
    "Which operation is `std::unique_ptr` missing?|Destruction|Copying|Moving|Dereferencing|1|Unique ownership means copy is deleted; you `std::move` the pointer instead.",
    "When is a local object's destructor called?|At program exit only|When it goes out of scope|When you call delete|Never|1|Scope exit runs the destructor, which is why RAII frees resources deterministically.",
    "What does `std::make_unique<Node>(5)` return?|Node*|std::unique_ptr<Node>|std::shared_ptr<Node>|void|1|`make_unique` constructs the object and wraps it in a `unique_ptr` in one exception-safe step.",
  ],
  "cpp/stl": [
    "What is the average lookup complexity of `std::unordered_map`?|O(1)|O(log n)|O(n)|O(n log n)|0|Hashing gives constant average lookup, though worst case degrades with collisions.",
    "Which container keeps its keys sorted?|std::unordered_map|std::map|std::vector|std::deque|1|`std::map` is a balanced tree, so iteration is in key order at O(log n) per operation.",
    "Why copy a map into a vector before sorting by value?|Vectors are faster|You cannot reorder a map by value in place|Maps cannot be sorted|It saves memory|1|A map's order is fixed by its key; copying the pairs into a vector lets you sort them any way you like.",
  ],
  "cpp/modern-cpp": [
    "Which keyword defines a named template requirement in C++20?|typename|concept|require|constraint|1|`concept` names a constraint so it can be reused and produces clearer errors.",
    "Which constraint accepts any iterable range?|std::ranges::input_range|std::copyable|std::integral|std::same_as|0|`input_range` is the weakest readable range concept.",
    "What happens if a template argument fails its concept?|Silent runtime error|Compile error naming the failed constraint|Undefined behaviour|A warning|1|Concepts move the failure to the call site with a readable diagnostic.",
  ],
  "csharp/dotnet-setup": [
    "Which command creates a new console project?|dotnet new console|dotnet build console|dotnet run console|dotnet init|0|`dotnet new console` scaffolds Program.cs and a csproj.",
    "Which csproj property enables nullable reference analysis?|<Nullable>enable</Nullable>|<Strict>true</Strict>|<Warnings>all</Warnings>|<LangVersion>latest</LangVersion>|0|`Nullable` turns missing null checks into compiler warnings.",
    "How do you reference a class library from a console app?|dotnet add reference ../Lib/Lib.csproj|dotnet install Lib|Add a using statement only|Copy the dll by hand|0|The project reference makes the build order and assembly reference automatic.",
  ],
  "csharp/classes-and-records": [
    "How does a `record` compare two instances by default?|By reference|By value across all fields|By hash code only|It cannot be compared|1|Records generate value equality, `Equals`, `GetHashCode` and a readable `ToString`.",
    "Can an interface declare a field?|Yes|No, only members such as methods and properties|Only private fields|Only static fields|1|Interfaces describe behaviour; storage belongs to the implementing type.",
    "What does `sealed` prevent?|Inheritance from the type|Instantiation|Serialisation|Overriding ToString|0|A sealed class cannot be used as a base class, which lets the compiler reason about it more precisely.",
  ],
  "csharp/linq": [
    "When does a LINQ query actually run?|When it is written|When it is enumerated, for example by ToList|When the file compiles|When the object is constructed|1|LINQ is deferred: nothing executes until you enumerate the sequence.",
    "Which operator groups rows by a key?|Select|GroupBy|Where|Join|1|`GroupBy` produces one group per key, each holding the matching rows.",
    "Where should a date filter go when aggregating?|In a `Where` before grouping|In `Select` after grouping|In `OrderBy`|It cannot be done|0|Filtering first reduces the rows that the aggregation has to process.",
  ],
  "csharp/async-await": [
    "How do you start three requests concurrently?|await each in sequence|Task.WhenAll over the tasks|Task.Run for each and ignore them|Thread.Sleep|1|Creating every task before awaiting them is what makes the calls overlap.",
    "What does `await` do to the current thread?|Blocks it|Releases it while the operation runs|Deletes it|Starts a new one|1|Awaiting yields control; the thread can serve other work until the operation completes.",
    "Which call cancels after a fixed delay?|cts.Cancel()|cts.CancelAfter(TimeSpan.FromSeconds(5))|Task.Delay(5000)|HttpClient.Timeout|1|`CancelAfter` schedules cancellation, which the token then signals to the running operations.",
  ],
  "dsa/complexity": [
    "What is the time complexity of binary search on a sorted array of n items?|O(1)|O(log n)|O(n)|O(n log n)|1|Each comparison halves the remaining range, so at most log₂ n steps run.",
    "Two sequential loops over the same n items cost what?|O(1)|O(log n)|O(n)|O(n²)|2|Sequential loops add, and Big-O drops the constant factor.",
    "Which operation is O(1) on a Python list?|Index access by position|Searching with `in`|Inserting at index 0|Slicing the whole list|0|A list stores references contiguously, so an index is computed directly.",
    "A loop whose range halves every iteration runs how many times?|Once|log₂ n|n|n²|1|Halving the range is the defining shape of a logarithmic algorithm.",
    "Why does a recursive function need O(depth) extra space?|It stores every return value|Each unfinished call keeps a stack frame|It copies its input|Python caches all calls|1|Frames of pending calls coexist, so peak memory follows the maximum recursion depth.",
  ],
  "dsa/arrays-and-two-pointers": [
    "Which two-pointer technique requires sorted input?|Finding a pair with a given sum|Reversing an array|Removing duplicates in place|Rotating with three reversals|0|Only order tells you which pointer to move when the sum is too small or too large.",
    "What does `nums.insert(0, value)` cost on a list of n items?|O(1)|O(log n)|O(n)|O(n²)|2|Every existing element shifts one slot to the right to free the front.",
    "In a sliding window, why does the left pointer only move forward?|To keep the window sorted|Each element enters and leaves once, so the scan stays O(n)|To avoid copying|Because the array is sorted|1|A left pointer that moved backwards could re-scan elements and become quadratic.",
    "What does the write pointer mark in the in-place duplicate removal?|The last duplicate found|The end of the valid result prefix|The midpoint|The maximum value|1|Everything before the write pointer is the deduplicated answer; the read pointer scans ahead.",
    "Rotating an array by k with three reversals uses how much extra space?|O(1)|O(k)|O(n)|O(n log n)|0|The reversals swap elements in place, so no extra array is allocated.",
  ],
  "dsa/strings": [
    "Why can you not assign to `text[0]` in Python?|Strings are immutable|Strings are tuples|Indexes start at 1|Characters are interned|0|Every string operation returns a new string; a position cannot be overwritten.",
    "Which is the efficient way to build a large string from many pieces?|`result += piece` in a loop|`\"\".join(pieces)`|`str(pieces)`|Repeated slicing|1|Join walks the pieces once and allocates the output once.",
    "What does `len(\"🙂\")` return in Python 3?|0|1|2|4|1|Python counts Unicode code points, and this emoji is a single code point.",
    "Counting characters with `Counter` to test anagrams costs what?|O(1)|O(log n)|O(n)|O(n log n)|2|One pass counts every character, then one comparison checks the two maps.",
    "How should two strings be compared for equal content?|With `is`|With `==`|With `id()`|With `hash()`|1|`is` compares identity and interning makes its result unreliable for values.",
  ],
  "dsa/recursion": [
    "What two parts must every recursive function have?|A loop and a counter|A base case and a call on smaller input|A cache and a stack|Two return values|1|Without a base case it never stops; without a smaller input it never reaches the base case.",
    "What does Python raise when recursion goes too deep?|StackOverflowError|RecursionError|IndexError|MemoryError|1|The interpreter checks its recursion limit and raises RecursionError when the limit is passed.",
    "Naive recursive Fibonacci is slow because it...|Uses too much memory|Recomputes the same subproblems|Sorts the input|Uses a loop inside|1|The call tree computes the same values on many different branches.",
    "Memoising Fibonacci changes its time complexity to what?|O(1)|O(log n)|O(n)|O(n²)|2|Each value from 0 to n is computed once and then looked up.",
    "Which task is a poor fit for recursion?|Traversing a tree|Splitting a list in half repeatedly|Scanning a 100,000-item list one by one|Generating all subsets|2|Depth would equal the input size, so the recursion limit is reached; a loop is the right tool.",
  ],
  "dsa/basic-math": [
    "What does `7 // 2` evaluate to?|3.5|3|4|1|1|Floor division keeps the integer part; plain `/` would return 3.5.",
    "What does `-7 % 2` evaluate to in Python?|-1|0|1|-2|2|Python's remainder follows the divisor's sign, and the result must satisfy a = b * (a // b) + a % b.",
    "Euclid's GCD loop ends when...|a equals b|b becomes 0|a is even|the remainder is 1|1|When b is 0, the current a is the greatest common divisor.",
    "Why does the sieve start marking at `p * p`?|Smaller multiples already have a smaller prime factor|It avoids even numbers|It shrinks the array|p² is always prime|0|Any smaller multiple of p was already marked by a prime below p.",
    "Which test identifies a power of two for n greater than 0?|`n % 2 == 0`|`n & (n - 1) == 0`|`n ^ (n - 1) == 0`|`n ^ 2 == 0`|1|A power of two has exactly one set bit, so clearing it leaves zero.",
  ],
  "dsa/binary-search": [
    "Binary search requires the input to be...|Sorted|Unique|All positive|Even length|0|Each step discards half the range based on order, so unsorted data gives wrong answers.",
    "In the inclusive binary-search template, which update can cause an infinite loop?|`left = mid + 1`|`right = mid - 1`|`left = mid`|`right = mid`|2|If mid equals left, assigning left = mid never shrinks the range.",
    "What does `bisect_left([1, 3, 3, 5], 3)` return?|0|1|2|3|1|It returns the first index where 3 could be inserted, before the existing 3s.",
    "What does `bisect_right([1, 3, 3, 5], 3)` return?|1|2|3|4|2|It returns the index after the last value not greater than 3.",
    "The first-true binary-search template is useful when...|The array is unsorted|A predicate is false then true across the answer range|There are duplicates|The data is text|1|The boundary between false and true is the answer, even when there is no array to search.",
  ],
  "dsa/sorting": [
    "Which sort is stable and guarantees O(n log n)?|Quick sort|Merge sort|Selection sort|Bubble sort|1|Merge sort always splits evenly and merges in linear time.",
    "Quicksort's worst-case time complexity is what?|O(n log n)|O(n²)|O(2ⁿ)|O(n)|1|Consistently unbalanced pivots create n levels of recursion instead of log n.",
    "What does `xs.sort()` return?|A new sorted list|None|The number of swaps|The original list|1|It sorts in place and returns None; use `sorted(xs)` for a new list.",
    "Insertion sort is fastest on which input?|Reverse-sorted data|Nearly sorted data|Random data|Data with many duplicates only|1|Each element is already close to its place, so the inner while loop barely runs.",
    "Merge sort's extra space in the worst case is what?|O(1)|O(log n)|O(n)|O(n²)|2|Each merge allocates a combined list, so peak extra memory is linear.",
  ],
  "dsa/hashing-and-stacks": [
    "Average lookup time in a Python dict is what?|O(1)|O(log n)|O(n)|O(n²)|0|Hashing maps the key directly to a bucket, so lookup does not scan the data.",
    "Which key is valid for a Python dictionary?|A list|A dict|A tuple of strings|A set|2|Keys must be hashable, which in practice means immutable; a tuple of strings qualifies.",
    "Why use `collections.deque` instead of a list as a queue?|It sorts items|`popleft` is O(1) while `list.pop(0)` is O(n)|It hashes keys|It stores unique items|1|Removing the first list element shifts every remaining element.",
    "Which structure evaluates a postfix expression?|Queue|Stack|Heap|Set|1|Operators pop their two most recent operands, which is exactly LIFO order.",
    "A monotonic stack solves next-greater in O(n) because...|It sorts the array|Each index is pushed and popped at most once|It uses hashing|It skips half the elements|1|The total number of push and pop operations is bounded by n.",
  ],
  "dsa/trees-and-graphs": [
    "Which traversal of a binary search tree returns sorted values?|Pre-order|In-order|Post-order|Breadth-first|1|In-order visits left subtree, node, right subtree, which matches the BST ordering rule.",
    "BFS and DFS both cost what on a graph?|O(1)|O(log V)|O(V + E)|O(V²)|2|Every node is visited once and every edge examined once.",
    "BFS finds shortest paths when...|Edges have weights|Every edge costs the same|The graph is a tree|The graph is directed|1|It explores by distance, so the first arrival is minimal when each step costs one.",
    "Dijkstra requires which pair of conditions?|Negative weights and a stack|A priority queue and non-negative weights|A sorted matrix and no cycles|A queue and unit weights|1|Always expanding the cheapest node is only correct when no later edge can reduce a settled distance.",
    "What prevents a graph traversal from looping forever on a cycle?|Sorting the nodes|A visited set|A stack of values|Recursion alone|1|Marking nodes as seen means a cycle's repeated node is skipped instead of revisited.",
  ],
  "dsa/project-practice-set": [
    "What is the best first step on a timed practice problem?|Start coding immediately|Restate the problem and confirm input and output with an example|Open the solution|Optimise the complexity first|1|Confirming the contract catches wrong assumptions before any code is written.",
    "How long should you struggle before reading a solution?|About 5 minutes|About 25 minutes|Two hours|Never|1|The lesson's routine allows 25 minutes of real attempts so the pattern is learned, not copied.",
    "Why re-solve a problem after 48 hours?|To memorise the code|To reconstruct the reasoning without short-term memory|To improve typing speed|Because the platform requires it|1|Reconstructing the approach is the skill an interview tests, and fading memory exposes gaps.",
    "Which details belong in the practice log?|Only the problem title|Pattern, minutes, solved status and whether the solution was needed|The full solution text|The number of lines written|1|Those fields turn practice into data you can use to find weak patterns.",
    "What does a working brute-force solution demonstrate in an interview?|Nothing useful|Correctness and a baseline complexity to improve from|That you memorised the optimal answer|That the input is small|1|A correct slow solution is a better signal than silence, and it gives you something to optimise.",
  ],
  "git/basics": [
    "Which command shows the history one line per commit?|git status|git log --oneline|git diff|git show|1|`--oneline` compresses each commit to its short SHA and subject.",
    "What does `git show HEAD~1` display?|The working tree|The commit before HEAD and its diff|The remote|The index|1|`~1` means one commit before HEAD, and `show` prints that commit plus its patch.",
    "What belongs in `.gitignore`?|Source files|Generated files such as node_modules|The README|Commits|1|Ignore anything produced by a build or install; it can always be regenerated.",
  ],
  "git/branching": [
    "What does a merge conflict mean?|Git is broken|Both branches changed the same lines and a human must choose|The branch is deleted|The remote is ahead|1|Git cannot know which version is correct, so it marks the region and asks you.",
    "Which markers delimit a conflict in a file?|<<<<<<< ======= >>>>>>>|[[[ ]]]|<!-- -->|{ }|0|Delete the markers and keep the content you want, then `git add` the file.",
    "After editing a conflicted file, what completes the merge?|git merge --abort|git add the file and git commit|git reset --hard|git push|1|Staging the resolution marks it handled; the commit records the merge.",
  ],
  "git/remotes-and-prs": [
    "How does a pull request get the rebased commits?|You open a new PR|The branch is force-pushed with --force-with-lease|You delete the branch|GitHub syncs automatically from main|1|The PR tracks the branch name, so updating the branch updates the PR.",
    "Why prefer `--force-with-lease` over `--force`?|It is faster|It refuses to overwrite commits you have not fetched|It keeps a backup|It rebases automatically|1|The lease check protects work pushed by someone else since your last fetch.",
    "What does `git push -u origin feature` set?|The upstream branch|The commit message|A tag|The remote URL|0|`-u` records the upstream so later `git push` and `git pull` need no arguments.",
  ],
  "git/undo": [
    "Which command finds a commit removed by `reset --hard`?|git log|git reflog|git status|git fsck|1|The reflog records every HEAD movement, including resets.",
    "Which command undoes a pushed commit without rewriting history?|git reset --hard|git revert|git rebase -i|git checkout|1|`revert` adds an inverse commit, which is safe on shared branches.",
    "What does `git reset --hard HEAD~1` do to your working files?|Keeps them|Discards uncommitted changes and moves HEAD back one commit|Stages them|Pushes them|1|`--hard` resets the index and working tree to the target commit.",
  ],
  "go/getting-started": [
    "Which command creates a Go module?|go init|go mod init example.com/demo|go new|go build|1|`go mod init` writes go.mod, which names the module and its import prefix.",
    "How is an identifier exported from a package?|Prefix it with public|Start it with a capital letter|Add an export keyword|Declare it in main|1|Capitalisation controls visibility in Go; there is no `public` keyword.",
    "Which command reports suspicious constructs?|go fmt|go vet|go test|go run|1|`go vet` checks for likely mistakes such as bad format strings, while `gofmt` only formats.",
  ],
  "go/structs-and-methods": [
    "How does `Pop` report an empty stack?|It panics|It returns (0, false)|It returns nil|It blocks|1|The comma-ok result lets the caller decide, instead of crashing the program.",
    "What does a pointer receiver let a method do?|Copy the struct|Mutate the original value|Run faster always|Access private fields|1|The method receives the address, so changes are visible to the caller.",
    "Why write table-driven tests?|They run faster|One test loop covers many cases with readable names|They need no assertions|They replace benchmarks|1|Adding a case is one line, and the failure message names the case that broke.",
  ],
  "go/interfaces-and-errors": [
    "Which function detects a missing file wrapped with %w?|errors.Is|errors.New|fmt.Errorf|panic|0|`errors.Is` walks the wrap chain looking for the target error.",
    "What does `%w` do in `fmt.Errorf`?|Wraps the error so it stays inspectable|Formats a float|Writes a warning|Panics|0|The wrapped error can still be matched with `errors.Is` and `errors.As`.",
    "How do you distinguish a validation error from an I/O error?|Compare the message strings|Define a typed error and use errors.As|Use a boolean|Check the file size|1|A typed error survives wrapping and lets callers branch on the cause.",
  ],
  "go/goroutines": [
    "What closes the results channel safely?|The producer goroutine after Wait|The consumer|main immediately|Nothing|0|Waiting for every worker first guarantees no sender panics on a closed channel.",
    "Why select on `ctx.Done()` inside a worker?|To log|So cancellation returns immediately instead of blocking on a full channel|To slow it down|To close the channel|1|It makes shutdown responsive even when the results channel is busy.",
    "Which flag detects data races?|-race|-vet|-cover|-bench|0|`go test -race` instruments memory access and reports unsynchronised sharing.",
  ],
  "html-css/semantic-html": [
    "Which element marks the main content of a page?|<main>|<section>|<div>|<article>|0|There should be one `<main>` per page, and it skips the header, nav and footer.",
    "When should you use `<article>`?|For any grouped content|For a self-contained piece such as a post or card|For navigation|For the footer|1|An article should make sense on its own, for example in a feed or search result.",
    "Why give an image real alt text?|It makes the page heavier|Screen readers and broken images rely on it|It improves SEO only|It is required by CSS|1|Alt text is the image's content for anyone who cannot see it; empty alt marks decorative images.",
  ],
  "html-css/css-and-box-model": [
    "With `box-sizing: content-box`, a 300px box with 20px padding is how wide?|300px|320px|340px|280px|2|Content-box adds padding and border outside the declared width: 300 + 40 = 340px.",
    "Which declaration makes width include padding and border?|box-sizing: border-box|display: block|position: relative|overflow: hidden|0|`border-box` is the intuitive model, which is why most resets apply it everywhere.",
    "Which CSS property adds space inside an element's border?|margin|padding|gap|outline|1|Padding is inside the border; margin is outside it.",
  ],
  "html-css/flexbox-and-grid": [
    "Which value makes a grid reflow without media queries?|repeat(3, 1fr)|repeat(auto-fit, minmax(220px, 1fr))|1fr 1fr|grid-auto-rows: 1fr|1|`auto-fit` removes empty tracks and `minmax` sets the smallest sensible column.",
    "What is `position: sticky` relative to?|The viewport always|The nearest scrolling ancestor, until its container ends|The parent only|The document root|1|Sticky behaves like relative until it hits the offset, then sticks within its container.",
    "Which property names grid areas for layout by name?|grid-template-areas|grid-auto-flow|place-items|align-content|0|You draw the layout as strings and assign children with `grid-area`.",
  ],
  "html-css/responsive-and-forms": [
    "What does `clamp(1.6rem, 4vw, 2.6rem)` do?|Fixes the size at 4vw|Scales between a minimum and maximum|Sets four sizes|Only works on headings|1|Clamp picks the middle value but never goes below the first or above the third.",
    "Why pair every input with a `<label for>`?|It looks better|Clicking the label focuses the input and screen readers announce it|It validates input|It is required for CSS|1|A programmatic label is the accessible name of the field.",
    "Which pseudo-class shows a focus ring only for keyboard users?|:hover|:focus-visible|:active|:target|1|`focus-visible` avoids an outline on mouse clicks while keeping keyboard navigation visible.",
  ],
  "java/getting-started": [
    "What must the filename match?|The package name|The public class name|The main method|The JDK version|1|A public class must live in a file named after it, or `javac` refuses to compile.",
    "Which command runs a compiled class?|javac Main|java Main|java Main.class|jrun Main|1|`java` takes the class name, not the file name.",
    "Why is `main` declared static?|It runs faster|The JVM calls it without creating an instance|It can access private fields|It is required for packages|1|A static method belongs to the class, so no object is needed to start the program.",
  ],
  "java/types-and-classes": [
    "What does a Java `record` generate?|Only getters|A constructor, accessors, equals, hashCode and toString|A builder|A thread|1|Records are the concise form for immutable data carriers.",
    "Are record fields mutable by default?|Yes|No, they are final|Only inside the constructor|Only for primitives|1|The components are final; mutation means creating a new record.",
    "What happens on `\"a\" == new String(\"a\")`?|true|false, because the references differ|A compile error|undefined|1|`==` compares references for objects; use `.equals()` for text.",
  ],
  "java/collections-and-streams": [
    "Which collector groups elements by a key?|toList|groupingBy|partitioningBy|joining|1|`groupingBy` returns a map from key to the collected values.",
    "Are streams reusable after a terminal operation?|Yes|No, a stream is consumed once|Only if it is a list|Only with parallel|1|A stream pipeline can be evaluated once; create a new stream for a second pass.",
    "Which method turns a stream into a list in modern Java?|collect(Collectors.toList()) only|toList()|asList()|list()|1|`Stream.toList()` returns an unmodifiable list; the collector form still works.",
  ],
  "java/exceptions-and-project": [
    "Which exception should wrap an IOException in a lambda?|RuntimeException only|UncheckedIOException|Error|Throwable|1|`UncheckedIOException` keeps the original IOException as the cause and fits functional interfaces.",
    "What does try-with-resources guarantee?|Faster I/O|The resource is closed even when an exception is thrown|No exceptions|Buffering|1|`close()` runs automatically at the end of the block.",
    "Checked exceptions must be...|ignored|declared or handled|logged|converted to errors|1|The compiler requires a `throws` clause or a catch block.",
  ],
  "javascript/running-javascript": [
    "What is `typeof null`?|'null'|'object'|'undefined'|'number'|1|A historical bug kept for compatibility; use `=== null` to test for null.",
    "Why is `[] == false` true?|Arrays are falsy|Both sides coerce to the number 0|It is false|JSON converts it|1|The loose operator converts `[]` to `''` then `0`, and `false` to `0`.",
    "Which binding should you use by default?|var|let|const|global|2|`const` prevents rebinding; use `let` only when the variable must change.",
  ],
  "javascript/functions-and-scope": [
    "What does a closure capture?|A copy of the source|The variables of the scope where it was created|Only globals|Nothing|1|The inner function keeps a live reference to its outer bindings.",
    "What does `once(fn)` return on the second call?|A new result|The cached first result|undefined|An error|1|The closure remembers that it already ran and returns the stored value.",
    "Which statement about `var` is true?|Block scoped|Function scoped and hoisted|Immutable|Only for loops|1|`var` leaks out of blocks and is initialised as undefined, which causes subtle bugs.",
  ],
  "javascript/arrays-and-objects": [
    "Which method creates a new array of the same length?|filter|map|reduce|find|1|`map` transforms every element and keeps the length.",
    "Does `sort` mutate the array?|No|Yes, it sorts in place|Only for numbers|Only with a comparator|1|`sort` reorders the original; copy first with `[...arr]` if you need both orders.",
    "What does `reduce` need besides a callback?|An index|An initial value|A comparator|A key|1|The initial value seeds the accumulator and defines its type.",
  ],
  "javascript/async-javascript": [
    "Which call waits for all promises and never rejects?|Promise.all|Promise.allSettled|Promise.race|Promise.any|1|`allSettled` resolves with a status per promise, so one failure does not lose the rest.",
    "Does `await` block the browser thread?|Yes|No, it pauses the async function only|Only in Node|Only for fetch|1|Other work continues while the awaited promise is pending.",
    "What keeps the results of `allSettled` aligned with the inputs?|Sorting|The array order matches the input order|A map|The response time|1|Results are positional, so index i belongs to the i-th input.",
  ],
  "javascript/the-dom": [
    "Why prefer `textContent` over `innerHTML` for user input?|It is faster|It cannot execute injected markup|It is shorter|It supports more tags|1|`textContent` treats input as text, which closes the cross-site scripting hole.",
    "What does event delegation rely on?|One listener on a parent|A listener per child|Inline handlers|MutationObserver|0|Events bubble to the parent, which can inspect `event.target`.",
    "Which call finds the nearest ancestor matching a selector?|closest|querySelector|matches|contains|0|`event.target.closest('button')` walks up from the clicked node.",
  ],
  "kotlin/getting-started": [
    "Which function prints a value to stdout?|echo|println|console.log|printLine|1|`println` is the Kotlin standard library function; `print` omits the newline.",
    "Why is `val` preferred over `var`?|It is faster|It cannot be reassigned, which rules out a class of bugs|It is required for strings|It allows null|1|Immutability by default makes code easier to reason about.",
    "What does `when` replace in this lesson?|Loops|A chain of if/else checks|Classes|Imports|1|`when` branches on conditions or values and is exhaustive over enums and sealed types.",
  ],
  "kotlin/null-safety-and-classes": [
    "What does `String?` mean?|A string that may be null|An empty string|A nullable type alias|A compile error|0|The `?` marks a nullable type, so the compiler forces you to handle null.",
    "Which call reads a nullable safely and returns null instead of throwing?|!!|?.|as|require|1|`?.` short-circuits the whole chain when the receiver is null.",
    "Why use a `sealed interface`?|It is faster|It limits implementations to the same module and makes `when` exhaustive|It allows multiple inheritance|It is required for data classes|1|The compiler knows every variant, so a missing branch is a compile error.",
  ],
  "kotlin/collections": [
    "Which function groups a list into a map?|groupBy|associate|partition|chunked|0|`groupBy` returns a map of key to list of matching elements.",
    "What does `mapValues` change?|The keys|The values, keeping the keys|The order|The type|1|It transforms each value while preserving the map's keys.",
    "What is the difference between `sortedBy` and `sortedWith`?|None|`sortedBy` takes a selector, `sortedWith` takes a comparator|`sortedWith` is in place|`sortedBy` is deprecated|1|Use `sortedBy` for one property and `sortedWith` for custom ordering.",
  ],
  "kotlin/coroutines": [
    "What does `async` return?|A Deferred|A Job only|A Thread|A Future|0|`Deferred` is an awaitable result, so `awaitAll` can collect them.",
    "Which builder cancels a block after a time limit?|withTimeout|delay|runBlocking|launch|0|`withTimeout` throws `TimeoutCancellationException` and cancels its children.",
    "Why is `coroutineScope` used here?|To log|To keep the children in one structured scope that fails together|To start a thread|To block|1|Structured concurrency ties the children's lifetime to the parent scope.",
  ],
  "linux-bash/filesystem": [
    "What does `find . -size +1M` match?|Files under 1MB|Files larger than 1MB|Directories of 1MB|Exactly 1MB|1|The plus means greater than; `-1M` would mean less than.",
    "What does `-mtime -7` mean?|Modified exactly 7 days ago|Modified within the last 7 days|Older than 7 days|Created 7 days ago|1|A negative value counts backwards from now, so `-7` is the last week.",
    "Why add `2>/dev/null`?|To speed it up|To discard permission-denied errors on stderr|To hide results|To sort output|1|Redirecting stderr keeps the useful list readable when some folders are unreadable.",
  ],
  "linux-bash/permissions-and-processes": [
    "Which command shows listening ports with process names?|ls -l|ss -ltnp|ps aux|df -h|1|`-l` listening, `-t` TCP, `-n` numeric, `-p` process.",
    "What does `$!` contain?|The last exit code|The PID of the last background job|The current directory|The shell name|1|`$!` is the PID of the most recent process you put in the background.",
    "Which signal asks a process to shut down cleanly?|SIGKILL|SIGTERM|SIGHUP|SIGSTOP|1|`SIGTERM` can be handled; `SIGKILL` cannot and skips cleanup.",
  ],
  "linux-bash/pipes-and-text": [
    "What does `uniq -c` require of its input?|Sorted input|Numeric input|A file|JSON|0|`uniq` only collapses adjacent duplicates, so you sort first.",
    "Which pipeline shows the five most common values?|sort then uniq -c|sort, then uniq -c, then sort -rn, then head -5|grep -c|awk print the first field|1|Count, then sort the counts numerically in reverse, then take five.",
    "Which tool extracts a column from text?|awk|tar|chmod|find|0|`awk '{print $7}'` prints the seventh whitespace-separated field.",
  ],
  "linux-bash/scripting": [
    "What does `set -euo pipefail` do?|Prints the script|Stops on errors, unset variables and failed pipes|Enables logging|Runs in parallel|1|It converts three common silent failures into immediate exits.",
    "What should `--dry-run` do?|Delete files|Print what would happen and change nothing|Run twice|Compress twice|1|A dry run is the safety check before a destructive batch.",
    "Why quote `\"$dir\"` in commands?|It is required|Paths with spaces would split into several arguments|It makes it faster|It expands globs|1|Unquoted variables are word-split, which breaks on spaces and empty values.",
  ],
  "nodejs/runtime-and-modules": [
    "Which API reads a file without blocking?|readFileSync|fs/promises readFile|require|process.cwd|1|The promise version yields the event loop while the disk works.",
    "Which module measures durations reliably?|node:perf_hooks|node:os|node:path|node:url|0|`performance.now()` is monotonic, unlike wall-clock time.",
    "What does `JSON.parse` return in TypeScript terms?|unknown|any|object|never|1|The built-in signature is `any`, which is why you validate before trusting it.",
  ],
  "nodejs/express-api": [
    "Which status code means updated with no response body?|200|201|204|304|2|204 means success with nothing to return, which is the REST convention for PUT.",
    "When should a PUT return 404?|Always|When the id does not exist|When validation fails|When the body is empty|1|404 means the resource is unknown; 400 is for malformed input.",
    "Where does `req.params.id` come from?|The query string|The route pattern `:id`|The body|A header|1|Named segments in the path become keys on `req.params`.",
  ],
  "nodejs/data-and-structure": [
    "Why move SQL into a repository module?|To make files longer|Routes stay thin and the data layer can be swapped or faked in tests|Node requires it|It improves performance|1|Separating concerns means a test can inject a fake repository.",
    "What should a health endpoint check?|Only that the process is up|That the process and its critical dependencies respond|The git hash|The number of users|1|A useful health check catches a dead database before users do.",
    "What is a service layer for?|Serving static files|Business rules that do not depend on HTTP or SQL|Logging|Routing|1|Keeping rules framework-free makes them reusable and testable.",
  ],
  "nodejs/deploy-and-operate": [
    "Where should the database URL live?|In the repo|In the host's environment variables|In the HTML|In a comment|1|Secrets belong in the platform's config, never in version control.",
    "What is a smoke test after deploy?|A load test|Hitting health and one real endpoint|Reading the source|Restarting the app|1|It proves the deploy can reach its database and serve real data.",
    "If /health works but CRUD fails, what is the likely cause?|The deploy failed|A missing environment variable or migration|The browser|DNS|1|The process is running, so the failure is in configuration or schema.",
  ],
  "php/getting-started": [
    "Which function escapes output for HTML?|htmlspecialchars|html_entity_decode|strip_tags|urlencode|0|`htmlspecialchars($v, ENT_QUOTES, 'UTF-8')` prevents markup injection.",
    "What does `<?= $x ?>` do?|Prints the value, like echo|Defines a variable|Includes a file|Starts a session|0|It is shorthand for `echo`, so escape the value yourself.",
    "How do you start a PHP file?|<?php|<php>|<?|#php|0|The open tag tells the server to switch into PHP mode.",
  ],
  "php/arrays-and-functions": [
    "Which function sorts an array by value keeping keys?|sort|asort|ksort|usort|1|`asort` sorts by value and preserves the key association.",
    "What does `array_reduce` do?|Filters an array|Folds an array into a single value|Sorts an array|Merges two arrays|1|The callback receives the accumulator and the current item.",
    "What is the null coalescing operator?|??|?:|?:?|?->|0|`$a ?? $b` returns `$a` when it exists and is not null.",
  ],
  "php/forms-and-databases": [
    "Why use prepared statements?|They are faster to type|Data is sent separately from SQL, preventing injection|They cache results|They format output|1|Binding keeps user input out of the query text.",
    "Which superglobal holds POSTed form fields?|$_GET|$_POST|$_SERVER|$_SESSION|1|Form submissions with method post land in `$_POST`.",
    "What should you do before using a form field?|Print it|Trim and validate it|Store it in a cookie|Hash it|1|Validate first, then bind the clean value to the statement.",
  ],
  "php/composer-and-structure": [
    "Which composer key maps namespaces to folders?|autoload.psr-4|require|scripts|config|0|PSR-4 maps a namespace prefix to a directory, so class names resolve to files.",
    "Why route every request through public/index.php?|It is faster|One entry point bootstraps config, errors and routing|PHP requires it|It hides files|1|A front controller keeps setup in one place and the web root clean.",
    "Which command regenerates the autoloader?|composer install only|composer dump-autoload|composer update only|php -l|1|`dump-autoload` rewrites the class map without touching dependencies.",
  ],
  "python/getting-started": [
    "Which command creates a virtual environment?|python -m venv .venv|pip install venv|python venv new|virtualenv --create|0|`venv` ships with Python 3, so no extra install is needed.",
    "What does `if __name__ == \"__main__\":` guard?|Imports|Code that should run only when the file is executed directly|Exceptions|Functions|1|On import `__name__` is the module name, so the block is skipped.",
    "What does `pip freeze > requirements.txt` record?|Installed package versions|Python version only|Your code|Virtualenv path|0|It pins exact versions so another machine installs the same set.",
  ],
  "python/values-and-types": [
    "What does `7 // 2` return?|3.5|3|4|1|1|`//` is floor division, so it drops the remainder.",
    "Which value is falsy?|'0'|[]|'False'|1|1|Empty containers, `0`, `None` and empty strings are falsy; the string `'0'` is truthy.",
    "What does `lang[::-1]` do to a string?|Sorts it|Reverses it|Removes characters|Raises an error|1|A step of -1 walks the slice backwards.",
  ],
  "python/control-flow-and-functions": [
    "Why avoid `def f(items=[])`?|It is invalid syntax|The default list is created once and shared between calls|Lists cannot be defaults|It copies the list|1|Mutable defaults persist, so appends leak across calls; use `None` and build inside.",
    "What does a function return without a `return` statement?|0|None|An error|The last expression|1|Python implicitly returns `None`.",
    "What is the asterisk in `def area(w, h=1.0, *, label=None)` for?|Multiplication|Parameters after it are keyword-only|It unpacks a list|It marks a docstring|1|Keyword-only parameters force readable call sites.",
  ],
  "python/collections-and-comprehensions": [
    "Which container guarantees uniqueness?|list|tuple|set|dict values|2|Sets reject duplicates; `dict.fromkeys` also deduplicates while keeping order.",
    "What does `dict.get('age', 0)` do?|Raises KeyError|Returns the default when the key is missing|Deletes the key|Adds the key|1|`get` avoids a KeyError for optional keys.",
    "When does a comprehension stop being readable?|Never|With nested loops and several filters|With one condition|When it builds a list|1|If it needs more than one line, a loop is clearer.",
  ],
  "python/files-errors-and-modules": [
    "Why open files with `with`?|It is shorter|The file closes even if an exception is raised|It reads faster|It encodes automatically|1|The context manager guarantees `close()` on exit.",
    "Which block runs when no exception occurred?|except|else|finally|raise|1|`else` runs after a successful `try`, keeping success-only code separate.",
    "What makes a directory a package?|A README|An `__init__.py` file (or namespace packaging)|A main.py|A setup.cfg|1|The package marker tells Python to treat the folder as importable.",
  ],
  "react/components-and-jsx": [
    "Why does a list need `key`?|For CSS|React matches elements between renders by key|It sorts the list|It is required by JSX|1|Stable keys let React update the right nodes instead of recreating them.",
    "What does a component return?|HTML text|JSX describing the UI|A DOM node|A string only|1|JSX is compiled to `React.createElement` calls that build the tree.",
    "How do you render nothing for an optional prop?|Return null|Return false|Throw|Use an empty string|0|`return null` renders nothing while keeping the component mounted in the tree.",
  ],
  "react/state-and-events": [
    "Why derive the filtered list instead of storing it?|It is faster|Stored copies can disagree with the source of truth|State cannot hold arrays|It saves memory|1|Deriving during render keeps one source of truth.",
    "Why use the updater form `setTodos(current => ...)`?|It is shorter|It avoids stale state when updates are batched|It runs once|It memoises|1|The callback receives the latest state, so rapid updates do not overwrite each other.",
    "What triggers a re-render?|Changing a variable|Setting state to a new value|Calling a function|Reading props|1|React re-renders when state or props change, not when locals change.",
  ],
  "react/effects-and-data": [
    "What does the cleanup function of useEffect do?|Runs after every render only|Runs before the next effect and on unmount|Runs on mount|Nothing|1|It clears timers and aborts requests from the previous run.",
    "How do you debounce a search input?|A while loop|setTimeout inside the effect plus a clearTimeout in cleanup|useMemo|A promise|1|Each keystroke replaces the pending timer, so only the last one fires.",
    "Why abort the previous request?|To save bandwidth only|To prevent an older response overwriting a newer one|Because fetch requires it|To clear the cache|1|Out-of-order responses are a classic source of stale UI.",
  ],
  "react/structure-and-rules": [
    "What makes a function a custom hook?|Its name starts with `use` and it calls hooks|It returns JSX|It is exported|It uses state|0|The naming convention lets lint rules enforce the rules of hooks.",
    "Do two components calling the same hook share state?|Yes|No, each call gets its own state|Only with context|Only if memoised|1|Hooks share logic, not state.",
    "Where may hooks be called?|Inside loops|At the top level of a component or hook|Inside conditions|In event handlers|1|The order must be identical on every render, which top-level calls guarantee.",
  ],
  "ruby/getting-started": [
    "What does `ARGV` contain?|Environment variables|Command-line arguments|The script name|Standard input|1|Arguments after the script name land in `ARGV`.",
    "Which method returns the longest word?|max_by(&:length)|sort_by(&:length)|map(&:length)|find(&:length)|0|`max_by` takes a block (or symbol) and returns the element with the largest result.",
    "How do you interpolate a variable in a string?|'#{name}'|\"#{name}\"|{{name}}|$name|1|Double quotes allow interpolation; single quotes are literal.",
  ],
  "ruby/blocks-and-enumerables": [
    "What does `each_with_object(Hash.new(0))` give the block?|Only the item|The item and the accumulator|An index|A copy|1|The second parameter is the object you mutate and return.",
    "What does `Hash.new(0)` do?|Creates an empty hash with a default of 0|Raises on missing keys|Creates one item|Sorts the hash|0|The default removes nil checks when accumulating.",
    "Which method returns the three largest pairs?|max_by(3)|first(3)|sort(3)|take(3)|0|`max_by(n)` returns the n greatest elements by the block value.",
  ],
  "ruby/classes-and-modules": [
    "How do you raise a custom error?|raise Unavailable, \"message\"|throw Unavailable|error Unavailable|fail Unavailable|0|`raise` with an exception class and message creates and throws it.",
    "What does `include Loanable` do?|Inherits a class|Mixes the module's methods into the class as instance methods|Imports a gem|Creates a subclass|1|Mixins add behaviour without inheritance.",
    "What is the difference between `create` and `create!` in Rails?|None|`create!` raises on validation failure|`create` is faster|`create!` skips validations|1|`create` returns an unsaved record with errors; `create!` raises.",
  ],
  "ruby/gems-and-rails": [
    "Which command generates a model?|rails g model Note title:string|rails new model|bundle add model|rails db:model|0|The generator writes the model, migration and test.",
    "What must you run after adding a model?|npm install|rails db:migrate|rails routes only|bundle update|1|The migration creates the table.",
    "How do you require a title?|validates :title, presence: true|validate :title, true|attr_required :title|before_save :title|0|`presence: true` rejects nil and blank strings.",
  ],
  "rust/cargo-setup": [
    "Which command adds a dependency?|cargo add rand|cargo install rand|cargo get rand|cargo new rand|0|`cargo add` edits Cargo.toml with a compatible version.",
    "What does `gen_range(1..=100)` include?|1 to 99|1 to 100|0 to 100|0 to 99|1|`..=` is an inclusive range, so both ends are possible.",
    "Which command runs the linter?|cargo fmt|cargo clippy|cargo test|cargo doc|1|Clippy catches idiomatic and likely-buggy patterns beyond the compiler.",
  ],
  "rust/ownership": [
    "What happens when you pass a `String` to a function by value?|It is copied|Ownership moves and the caller cannot use it afterwards unless returned|It is borrowed|It is cloned|1|Move semantics are the core of Rust's memory safety.",
    "Why does `longest` need a lifetime parameter?|Rust requires it for all functions|The returned reference could point into either input|Strings are heap allocated|To allow mutation|1|The lifetime ties the output to the inputs so it cannot outlive them.",
    "What does `&mut Vec<String>` allow?|Reading only|Mutating the vector without taking ownership|Copying the vector|Freeing it|1|A mutable borrow lets the callee change the caller's vector.",
  ],
  "rust/structs-enums-match": [
    "What does a `match` on an enum require?|A default arm always|Every variant covered, or `_`|A return type|A lifetime|1|Exhaustiveness is checked at compile time.",
    "What happens when you add a variant to a matched enum?|Nothing|Compilation fails where the match is incomplete|It panics at runtime|It logs a warning|1|That compile error is the feature: it finds every place that must handle the new case.",
    "How do you read data from an enum variant?|Pattern match it|Cast it|Use as|Call unwrap|0|`match` or `if let` binds the payload.",
  ],
  "rust/errors-and-traits": [
    "How does `?` behave in a function returning `Result`?|Panics|Returns the error early to the caller|Ignores it|Logs it|1|It propagates the error, converting types when `From` is implemented.",
    "Why make the service generic over the trait?|For speed only|Tests can substitute an in-memory implementation|Rust requires it|To allow mutation|1|That is dependency injection without a framework.",
    "What does `ok_or_else` convert?|Result to Option|Option to Result with a lazy error|String to int|A panic|1|It turns `None` into your error value.",
  ],
  "sql/select-basics": [
    "Is `BETWEEN 200 AND 400` inclusive?|Yes|No|Only the lower bound|Only the upper bound|0|Both endpoints are included, which surprises people using it for lengths.",
    "Which clause filters rows before grouping?|HAVING|WHERE|ORDER BY|LIMIT|1|`WHERE` filters rows; `HAVING` filters groups after aggregation.",
    "Which statement limits rows after sorting?|TOP|LIMIT|HAVING|DISTINCT|1|`ORDER BY ... LIMIT n` — LIMIT applies to the sorted result.",
  ],
  "sql/joins": [
    "Which join keeps courses with no students?|INNER JOIN|LEFT JOIN|CROSS JOIN|SELF JOIN|1|The left side is preserved and missing matches become NULL.",
    "Why does `COUNT(e.student_id)` return 0 for an empty course?|It counts NULLs|It ignores NULLs, unlike COUNT(*)|It errors|It counts rows|1|`COUNT(column)` skips NULL, so unmatched LEFT JOIN rows count zero.",
    "What does an INNER JOIN drop?|Nothing|Rows with no match on either side|Duplicates only|Null columns|1|Only matching pairs survive.",
  ],
  "sql/aggregation": [
    "Which function counts unique customers?|COUNT(*)|COUNT(DISTINCT customer_id)|SUM(customer_id)|COUNT(customer_id)|1|`DISTINCT` makes each customer count once per group.",
    "Where should the paid-status filter go?|HAVING|WHERE|ORDER BY|GROUP BY|1|Row filters belong in `WHERE`; `HAVING` is for aggregated conditions.",
    "What does `GROUP BY` produce?|One row per input row|One row per group|A sorted table|A view|1|Every selected non-aggregated column must be grouped.",
  ],
  "sql/schema-and-indexes": [
    "What does a foreign key enforce?|Uniqueness|That the referenced row exists|Sorting|A default value|1|It blocks orphan rows and keeps relationships valid.",
    "When does an index help most?|On tiny tables|On columns used to filter or join large tables|On every column|On boolean columns|1|Indexes trade write cost and space for faster lookups.",
    "What does EXPLAIN show?|The data|The query plan the database will use|The schema|The indexes only|1|Compare plans before and after adding an index to confirm it is used.",
  ],
  "swift/getting-started": [
    "How do you declare an immutable binding?|var|let|const|final|1|`let` is a constant; `var` is mutable.",
    "What does `compactMap` do?|Removes duplicates|Drops nil results and unwraps the rest|Sorts|Maps and filters by a predicate|1|It turns `[T?]` into `[T]` in one pass.",
    "Why does `stats` return an optional tuple?|Tuples cannot be returned|An empty array has no minimum|Swift requires it|To allow mutation|1|Returning nil avoids dividing by zero.",
  ],
  "swift/optionals-and-types": [
    "What does `if let x = optional` do?|Forces unwrap|Binds the value only when it is not nil|Casts the type|Creates an optional|1|Optional binding keeps the non-nil value in a new constant.",
    "What happens on force unwrap of nil?|Returns nil|Crashes at runtime|Compiles to 0|Throws a catchable error|1|`!` traps, which is why safer binding is preferred.",
    "What can a protocol extension provide?|Stored properties|Default method implementations|Initializers only|Subclassing|1|Protocol extensions add shared behaviour without inheritance.",
  ],
  "swift/collections": [
    "Which method turns `[String?]` into `[String]`?|map|compactMap|flatMap|filter|1|`compactMap` drops nils and unwraps the values.",
    "What does `reduce(into:)` avoid?|Allocation of a new value each step|Type checking|Sorting|Copying keys|0|It mutates a single accumulator, which is faster for dictionaries.",
    "What does `max(by:)` return?|The maximum value|An optional element|An index|A count|1|It returns an optional because the collection may be empty.",
  ],
  "swift/swiftui": [
    "Which property wrapper owns local view state?|@Binding|@State|@ObservedObject|@Environment|1|`@State` is the view's own storage; `@Binding` is a reference to someone else's.",
    "What does `.onDelete` require?|An Identifiable model|A sorted array|A dictionary|A Binding|0|Stable identity is what lets SwiftUI map the swipe to the right element.",
    "What does `NavigationStack` provide?|Networking|A navigation container for push and pop|State storage|Layout|1|`NavigationLink` pushes onto the stack it is inside.",
  ],
  "typescript/why-typescript": [
    "When do types exist at runtime?|Always|Never, they are erased at build time|Only in Node|Only in strict mode|1|The output is plain JavaScript; types cost nothing at runtime.",
    "What does `strict` enable?|Only noImplicitAny|A group of checks including strictNullChecks and noImplicitAny|Formatting|Tree shaking|1|It is the single switch that makes TypeScript worth using.",
    "Which value needs validation despite a type annotation?|A literal|Data from JSON, fetch or a form|A function parameter|A constant|1|The annotation is a claim; runtime data has to be checked.",
  ],
  "typescript/types-and-interfaces": [
    "What makes a union exhaustive?|A default case|A `never` check in the default branch|Optional fields|Readonly fields|1|Assigning the value to `never` fails to compile if a variant is unhandled.",
    "When is a discriminated union useful?|For arrays|When variants share a literal tag such as `method`|For constants|For generics only|1|The tag narrows the type inside a switch.",
    "What does `interface` support that a type alias does not?|Unions|Declaration merging|Intersections|Generics|1|Interfaces can be reopened and merged, which libraries rely on.",
  ],
  "typescript/generics": [
    "What does `<T, K extends string>` mean?|K must be a string literal type or subtype|K is optional|T is a string|K is a number|0|The constraint keeps the key usable as an object key.",
    "What type does `groupBy(orders, o => o.status)` return for two statuses?|Record<string, T[]>|A Record keyed by the two literal status values|Map<K, T[]>|T[][]|1|The literal union is inferred from the key function's return type.",
    "Why annotate the empty accumulator `as Record<K, T[]>`?|For readability|An empty object literal is inferred as `{}`|To enable mutation|To avoid generics|1|The assertion tells the compiler the shape that the loop will fill in.",
  ],
  "typescript/typescript-in-practice": [
    "What does a type guard function return?|boolean|A value is T predicate|void|any|1|`value is Course` narrows the type for the caller after the check.",
    "Why annotate `JSON.parse` output as `unknown`?|It is required|`JSON.parse` returns any, which silences checks|For performance|To allow mutation|1|`unknown` forces validation before the value is used.",
    "What should happen when the shape is wrong?|Return an empty array silently|Throw or return an error|Cast it|Log and continue|1|Failing loudly stops corrupt data from spreading through the app.",
  ],
  "dbms-theory/relational-model": [
    "What does a foreign key enforce?|Uniqueness across the whole table|Referential integrity to an existing parent row|That the column is not null|That values are sorted|1|A foreign key requires each value to match an existing parent key or be NULL.",
    "Why does `WHERE returned_at = NULL` return no rows?|NULL equals nothing, so the comparison is UNKNOWN|The column is empty|It needs a cast to date|NULL is stored as 0|0|Comparisons with NULL evaluate to UNKNOWN, which WHERE treats as false. Use `IS NULL`.",
    "What key does a junction table usually declare?|A composite primary key of both foreign keys|Only a surrogate id|No key at all|A unique index on one side|0|The pair is unique, which prevents duplicate relationships.",
  ],
  "dbms-theory/normalization": [
    "Which anomaly does normalisation mainly prevent?|The same fact stored in several rows and disagreeing|Slow queries|Missing indexes|Concurrent writes|0|Redundancy is what lets two rows disagree about one fact.",
    "A table in 2NF but where `customer_name` depends on `customer_id` is violating...|1NF|2NF|3NF|BCNF|2|That is a transitive dependency: a non-key column depending on another non-key column.",
    "When is denormalisation reasonable?|For read-heavy aggregates and historical snapshots|Whenever joins are slow|As the default design|Only in NoSQL|0|You trade write correctness for read speed deliberately, keeping one source of truth.",
  ],
  "dbms-theory/transactions-acid": [
    "Which property makes a half-finished transfer invisible after a crash?|Atomicity|Consistency|Isolation|Durability|0|The write-ahead log plus undo records make the whole transaction roll back.",
    "Which anomaly does read committed still allow?|Dirty reads|Non-repeatable reads|Lost updates of committed data|Uncommitted rows|1|Read committed only guarantees you never see uncommitted rows.",
    "What should application code do on `could not serialize access`?|Retry the whole transaction|Ignore it|Commit anyway|Lower the isolation level mid-transaction|0|The database aborted one transaction to keep the guarantee; retrying is the expected path.",
  ],
  "dbms-theory/storage-and-indexes": [
    "Why is a composite index `(user_id, created_at)` unusable for `WHERE created_at > ?`?|The leftmost column is missing, so the tree cannot be searched by the second column|It is too large|Timestamps cannot be indexed|It needs INCLUDE|0|Composite B+ trees are ordered by the first column first.",
    "What does a covering index allow?|Answering the query from the index without reading the table|Skipping the WHERE clause|Writing without a transaction|Dropping the primary key|0|An index-only scan reads the index entries alone.",
    "What does a Seq Scan on a large table usually indicate?|A missing or unusable index for that predicate|A corrupt table|A full disk|A missing foreign key|0|The planner decided scanning is cheaper, often because no index matches the filter.",
  ],
  "operating-systems/processes-and-threads": [
    "What do threads in one process share?|The address space and open file descriptors|Their stacks|Their registers|Their program counters|0|Each thread has its own stack and registers but shares memory and files.",
    "Which call replaces the current program image?|fork|exec|waitpid|clone|1|`exec` loads a new program into the existing process.",
    "Why is a process switch more expensive than a thread switch?|Page tables and TLB entries change|Threads are not scheduled by the kernel|Processes use more registers|It always writes to disk|0|Switching address space invalidates cached translations.",
  ],
  "operating-systems/scheduling": [
    "Which policy has the lowest average waiting time when burst lengths are known?|FCFS|Shortest job first|Round robin|Priority|1|Running the shortest job first minimises the time everyone else waits.",
    "What does aging fix?|Starvation of low-priority tasks|The convoy effect|Context switch overhead|Page faults|0|Raising a waiting task's priority over time guarantees it eventually runs.",
    "What does Linux CFS use to pick the next task?|Virtual runtime|Arrival order only|Memory usage|Thread count|0|The task with the smallest weighted runtime runs next.",
  ],
  "operating-systems/memory-and-paging": [
    "What does the TLB cache?|Recent virtual-to-physical translations|Recently opened files|Page contents|Process ids|0|It avoids walking the page table for every access.",
    "What happens on a page fault for a mapped but non-resident page?|The kernel loads the page and restarts the instruction|The process is killed|The page table is discarded|The CPU retries without the kernel|0|The fault is handled, the mapping updated, then the instruction re-executes.",
    "What is thrashing?|Spending more time paging than executing|Running out of disk space|Too many threads|A memory lock deadlock|0|The working sets exceed RAM, so pages are constantly evicted and reloaded.",
  ],
  "operating-systems/deadlock-and-io": [
    "Which condition does a global lock order break?|Mutual exclusion|Circular wait|No preemption|Hold and wait|1|If every thread acquires locks in the same order, no cycle can form.",
    "How many Coffman conditions must hold for a deadlock?|One|Two|All four|At least three|2|Mutual exclusion, hold and wait, no preemption and circular wait together.",
    "What does epoll give a server?|Readiness notifications for many descriptors at once|A faster disk cache|A filesystem|Priority scheduling|0|One thread can wait on thousands of sockets without polling each one.",
  ],
  "networks/how-requests-travel": [
    "What does DNS return for a hostname?|An IP address|A MAC address|A port number|A TLS certificate|0|A and AAAA records map the name to an address.",
    "Which port does HTTPS use by default?|80|443|8080|22|1|TLS on 443; plain HTTP is 80.",
    "How many round trips does the TCP handshake take before data flows?|Zero|One|Two|Three|1|SYN, SYN-ACK, ACK is one full round trip.",
  ],
  "networks/http-and-tls": [
    "Which status code means not authenticated?|401|403|404|500|0|401 asks the client to authenticate; 403 means authenticated but not allowed.",
    "What does idempotent mean?|Repeating the request has the same effect as one call|The request has no side effects|The response has no body|The request must use JSON|0|Safe means no side effects; idempotent means repeatable with the same result.",
    "What is the public-key part of TLS used for?|Agreeing on a symmetric session key|Encrypting every packet|Compressing headers|Caching responses|1|Symmetric keys do the bulk encryption once both sides derive them.",
  ],
  "networks/tcp-vs-udp": [
    "Which protocol preserves message boundaries for the application?|TCP|UDP|Both|Neither|1|UDP delivers one datagram per send; TCP is an undelimited byte stream.",
    "What is head-of-line blocking?|A lost segment stalls every later byte on the connection|A full queue|A DNS timeout|An expired certificate|0|TCP delivers in order, so later data waits for the retransmission.",
    "Why is QUIC built on UDP?|It gets per-stream reliability without TCP's shared ordering|UDP is encrypted by default|To avoid port numbers|TCP is deprecated|0|QUIC implements its own reliability and congestion control in userspace.",
  ],
  "networks/debugging-networks": [
    "`Connection refused` usually means...|The host is up but nothing listens on that port|DNS failed|The certificate expired|A firewall dropped the packet|0|A timeout suggests a firewall; a refusal is an active RST from the host.",
    "Which command tests only the TCP handshake to a port?|ping|nc -vz host 443|dig host|traceroute host|1|It connects and closes without sending application data.",
    "Who returns a 504 Gateway Timeout?|The upstream application|The proxy or gateway|The DNS resolver|The browser|1|The gateway waited for the upstream and gave up.",
  ],
  "oop/classes-and-objects": [
    "What is a constructor responsible for?|Leaving the object in a valid state|Printing the object|Freeing memory|Declaring the class|0|Validation in the constructor is what makes invariants hold from the first moment.",
    "Why is a mutable class attribute risky?|Every instance shares it|It cannot be read|It is slower|It breaks inheritance|0|`items = []` on the class is one list for every object.",
    "When are two Python objects equal with `==`?|When `__eq__` says so|When they share an id|When their types match|Always|0|`is` compares identity; `==` calls your equality definition.",
  ],
  "oop/encapsulation-and-invariants": [
    "What is an invariant?|A property that must always hold for a valid object|A field that never changes|A method returning a copy|A private constructor|0|Methods are written so the invariant cannot be broken from outside.",
    "Why is a getter plus setter not encapsulation?|It exposes the field without enforcing a rule|It is slower|It breaks inheritance|It requires a dataclass|0|Encapsulation is exposing behaviour and protecting state, not wrapping a field.",
    "Why are immutable value objects easier to share?|They cannot change under a reader, and they hash safely|They use less memory|They avoid inheritance|They are faster to build|0|Frozen objects are thread-safe and valid dictionary keys.",
  ],
  "oop/inheritance-and-polymorphism": [
    "What does polymorphism let you do?|Call the same method on different types and get each type's behaviour|Inherit fields without overriding|Convert types at runtime|Skip interfaces|0|The caller depends on the operation, not the concrete class.",
    "Why does `Square extends Rectangle` break LSP?|Overriding the width setter breaks Rectangle's area contract|Squares are not shapes|It uses too much memory|It cannot be instantiated|0|Code written against Rectangle gets the wrong area from a Square.",
    "When is an interface the better choice?|When unrelated types must satisfy the same contract|When subclasses share fields|When you need shared code|When there is one implementation|0|An abstract class is for shared identity and code; an interface is a contract.",
  ],
  "oop/composition-and-solid": [
    "What does composition mean here?|Holding a collaborator instead of inheriting from it|Extending a base class|Using multiple inheritance|Copying methods between classes|0|The object has a dependency, so it can be swapped and faked.",
    "Which principle says to depend on abstractions?|Dependency inversion|Single responsibility|Liskov substitution|Interface segregation|0|High-level policy should not import a concrete database driver.",
    "What is the cost of an interface with one implementation?|An extra indirection that buys nothing|Slower runtime dispatch only|More memory at runtime|None at all|0|Additions should earn their place; a test double does not count as an interface.",
  ],
  "system-design/scaling-basics": [
    "What must a service eliminate to scale horizontally?|In-process state|Its database|Its load balancer|HTTP|0|Sessions, uploads and caches move to shared storage so any instance can serve.",
    "Why are sticky sessions dangerous during a deploy?|Users pinned to a replaced instance lose their session|They double bandwidth|They break TLS|They prevent caching|0|The instance disappears and its memory with it.",
    "What typically breaks first when app instances multiply?|Database connections|DNS|The CDN|The load balancer|0|Each instance opens its own pool, multiplying connections.",
  ],
  "system-design/caching": [
    "In cache-aside, what happens after a write?|Update the database, then delete the cache key|Delete the key, then write the database|Write only the cache|Nothing|0|Deleting after the write avoids caching an older value.",
    "What is a cache stampede?|Many requests miss the same expired key simultaneously|A full cache|A slow index|A DNS failure|0|They all hit the database at once.",
    "Why add jitter to TTLs?|So keys do not all expire in the same second|To use less memory|To speed up writes|To avoid encryption|0|Spreading expiry smooths the load.",
  ],
  "system-design/queues-and-async": [
    "What delivery guarantee do most queues provide?|At least once|Exactly once|At most once|Guaranteed order|0|Duplicates are possible, so consumers must be idempotent.",
    "How do you make a consumer safe against duplicates?|Record processed keys and skip repeats|Add more workers|Raise the timeout|Use UDP|0|Idempotency is what turns at-least-once into effectively-once.",
    "What is a dead-letter queue for?|Messages that repeatedly failed|Deleted rows|Static files|Cached responses|0|It preserves failures for inspection instead of retrying forever.",
  ],
  "system-design/databases-at-scale": [
    "What does replication lag cause?|A read replica returning older data|Lost writes|Duplicate keys|Deadlocks|0|A user can read their own stale profile right after writing.",
    "What makes a good shard key?|Present in most queries and evenly distributed|Always the primary key|A timestamp|A boolean flag|0|A poor key creates hotspots or cross-shard queries.",
    "What does CAP force during a partition?|A choice between consistency and availability|A choice between SQL and NoSQL|A choice between speed and storage|Nothing|0|It describes behaviour during a partition, not normal operation.",
  ],
  "docker/images-and-containers": [
    "What is a container?|A process isolated by namespaces and limited by cgroups|A small virtual machine|A filesystem snapshot|A Dockerfile|0|It shares the host kernel and only appears to have its own machine.",
    "Why does data written to a container vanish when it is removed?|It lived in the container's writable layer|Docker deletes volumes|The image was read-only|It was cached in a layer|0|Only volumes and bind mounts survive container deletion.",
    "What does `-p 3000:3000` do?|Publishes container port 3000 on host port 3000|Sets the working directory|Mounts a volume|Sets an environment variable|0|The left side is the host, the right side the container.",
  ],
  "docker/dockerfile": [
    "Why copy the manifest before the source?|Dependency installation stays cached when only source changes|It makes the image smaller|It runs as non-root|It enables healthchecks|1|Layer cache invalidation starts at the first changed instruction.",
    "What does a multi-stage build give you?|A runtime image without compilers and dev dependencies|Faster networking|A writable filesystem|Automatic secrets|0|Only the artefacts are copied into the final stage.",
    "What does `USER app` do?|Runs the container process as an unprivileged user|Creates a home directory|Copies files into the image|Sets the entrypoint|0|Root inside a container is still root against the host kernel.",
  ],
  "docker/compose": [
    "How does the API reach the database service `db`?|By the service name, resolved in the Compose network|Through localhost:5432|Through a container IP env var|Through the host DNS|0|Each service name is a DNS name inside the Compose network.",
    "What does `condition: service_healthy` need to work?|A healthcheck on that service|A published port|A named volume|A build context|0|Without a healthcheck Compose only knows the container started.",
    "What does `docker compose down -v` remove that `down` does not?|Named volumes and their data|The images|The compose file|The network|0|`down` stops and removes containers plus the network; `-v` also deletes volumes.",
  ],
  "docker/deploy-and-secrets": [
    "Why avoid deploying the `latest` tag?|It can be repointed, so rollback is ambiguous|It is slower|It cannot be pushed|It disables healthchecks|0|A commit SHA or version tag identifies exactly what runs.",
    "Where should production configuration live?|Environment variables or secret stores at runtime|Inside the image layers|In the Dockerfile|In a committed .env|0|The same image must run unchanged in every environment.",
    "What is a readiness check for?|Deciding whether traffic should reach the instance|Restarting a wedged process|Measuring CPU usage|Building the image|0|Liveness restarts; readiness routes traffic.",
  ],
  "android/kotlin-for-android": [
    "What does `?.` do?|Calls the member only when the receiver is not null|Throws on null|Converts to non-null|Casts the type|0|It is the safe-call operator; `!!` is the unsafe one.",
    "What does a `data class` generate?|equals, hashCode, toString and copy|Getters and setters|A main method|A companion object|0|Value semantics come for free, which Compose relies on.",
    "What does `when` over a sealed interface guarantee?|Exhaustiveness checked at compile time|Faster runtime dispatch|Null safety|Automatic serialisation|0|A missing branch is a compile error, not a runtime surprise.",
  ],
  "android/android-anatomy": [
    "What marks the launcher activity?|An intent-filter with MAIN and LAUNCHER|The Gradle versionName|A string resource|A ViewModel|0|That pair is what puts the icon on the home screen.",
    "What happens to an activity on rotation?|It is destroyed and recreated|Nothing changes|It only pauses|The process restarts|0|Configuration changes recreate the activity unless you opt out.",
    "Where should user-visible strings live?|res/values/strings.xml|Inline Kotlin|The manifest|Gradle|0|Resources are how translation and variants work.",
  ],
  "android/compose-ui": [
    "Why is `remember` needed?|Recomposition re-runs the function and would reset the value|Compose caches composables|It makes state observable|It persists to disk|0|`rememberSaveable` additionally survives rotation.",
    "What happens when you write to a `mutableIntStateOf`?|Composables that read it recompose|The app restarts|The value is written to disk|Nothing until reload|0|State writes invalidate exactly the readers.",
    "Why prefer `LazyColumn` over a `Column` in a scroll box?|It only composes visible items|It is simpler|It supports text|It avoids state|0|A Column builds every child, visible or not.",
  ],
  "android/state-and-navigation": [
    "What survives a configuration change?|The ViewModel|A local variable|An activity field|A non-remembered composable value|0|ViewModels outlive the activity instance.",
    "Why pass callbacks instead of the NavController?|Screens stay previewable and testable|It compiles faster|It removes routes|It avoids state|0|A screen that only receives callbacks has no navigation dependency.",
    "What shape should UI state take?|One immutable data class|Several mutable vars|A boolean per widget|Nullable everything|0|A single state object makes transitions explicit and testable.",
  ],
  "numpy-pandas/numpy-arrays": [
    "What does a slice of a NumPy array return?|A view onto the same memory|A deep copy|A Python list|A new dtype|0|Mutating the slice mutates the original; use `.copy()` to separate them.",
    "What does broadcasting do?|Stretches size-1 dimensions so shapes align|Copies the array|Changes the dtype|Sorts values|0|It lets a row vector or scalar apply across a matrix.",
    "What does `arr.sum(axis=0)` return?|One value per column|One value per row|A single scalar|A sorted array|0|The axis you name is the one being collapsed.",
  ],
  "numpy-pandas/pandas-basics": [
    "What is the risk of chained assignment?|It edits a temporary copy and the change is lost|A syntax error|A dtype conversion|A slower frame|0|Assign in one step with `.loc[mask, column] =`.",
    "Why does a numeric column become float64?|It contains NaN|It has many digits|It has a header|It has duplicates|0|NaN is a float, so the column is promoted.",
    "What does `df[\"level\"].isin([\"beginner\"])` return?|A boolean mask|A filtered frame|A list|A count|0|Pass the mask back into `df[...]` to filter rows.",
  ],
  "numpy-pandas/grouping-and-joins": [
    "What does `groupby` return before aggregation?|A grouped object that needs an aggregation|A DataFrame|A Series|A pivot table|0|Nothing is computed until you ask for a summary.",
    "What does `validate=\"many_to_one\"` catch?|Duplicate keys on the right table|Missing columns|Wrong dtypes|Null values|0|It raises instead of silently duplicating rows.",
    "Why can a merge produce more rows than the left frame?|The join key is not unique on the right side|The frames are large|The index is unsorted|The dtypes differ|0|Check duplicates before joining.",
  ],
  "numpy-pandas/cleaning-and-analysis": [
    "What does `errors=\"coerce\"` do?|Turns unparseable values into NaN|Raises an error|Drops the row|Fills with zero|0|It keeps the import going and makes the damage visible.",
    "Why add assertions after cleaning?|A silent mistake becomes a crash at import time|It runs faster|It removes NaN|It types the frame|0|Three assertions beat an hour of debugging a chart.",
    "What does `resample(\"MS\")` do?|Groups by month start on a datetime index|Sorts by month|Converts dates to strings|Pivots the table|0|It needs a DatetimeIndex to work.",
  ],
  "statistics/describing-data": [
    "When is the median better than the mean?|When the data is skewed or has outliers|When data is normal|When n is large|Always|0|The mean is dragged by extreme values; the median is not.",
    "What does the 1.5 × IQR rule flag?|Potential outliers|The median|The mode|The standard error|0|It is where box-plot whiskers end.",
    "What does a p95 latency of 400 ms mean?|95% of requests were faster than 400 ms|The average was 400 ms|The slowest request was 400 ms|5% of requests failed|0|Percentiles describe the tail, which averages hide.",
  ],
  "statistics/sampling-and-clt": [
    "Quadrupling the sample size does what to the standard error?|Halves it|Quarters it|Doubles it|Leaves it unchanged|0|SE = σ/√n, and √4 = 2.",
    "What does a 95% confidence interval mean?|95% of intervals built this way contain the true value|A 95% chance the true value is inside this interval|95% of the sample is in the range|The estimate is 95% accurate|0|The interval varies between studies; the true value does not.",
    "What fixes a biased sample?|Nothing — change the sampling design|A larger sample|A wider interval|A lower alpha|0|Bias does not shrink with n.",
  ],
  "statistics/hypothesis-tests": [
    "What is a p-value?|The probability of data this extreme if H0 is true|The probability H0 is true|The probability you are wrong|The effect size|0|It is a statement about the data under the null hypothesis.",
    "What is a Type I error?|Rejecting a true null hypothesis|Failing to reject a false null|Choosing the wrong test|Drawing a biased sample|0|Its rate is alpha, the false-positive rate.",
    "Why does a significant 0.1% difference still need judgement?|Significance is not effect size|It is not significant|The test was wrong|It needs more data|0|With enough data, trivial differences become detectable.",
  ],
  "statistics/correlation-and-regression": [
    "What does r = 0 tell you?|There is no linear relationship|There is no relationship at all|The variables are independent|The data is normal|0|A perfect U-shape can have r near zero — plot it.",
    "What causes Simpson's paradox?|A grouping variable with unequal group sizes|Small samples|Rounding|Non-normal data|0|A trend can reverse when groups are pooled.",
    "What does R² = 0.12 mean?|The model explains 12% of the variance|The model is 12% accurate|The slope is 0.12|12% of rows are mislabelled|0|The line is barely better than predicting the mean.",
  ],
  "machine-learning/what-ml-is": [
    "What distinguishes supervised learning?|Labelled examples|Unlabelled data|Reward signals|Hand-written rules|0|The label is what the model learns to predict.",
    "Why hold out a test set?|To measure performance on data the model has never seen|To train faster|To avoid writing rules|To balance classes|0|Training scores measure memorisation.",
    "What is a baseline for?|A trivial score any model must beat|A random seed|A regularisation term|A feature|0|Without one, an impressive number may be meaningless.",
  ],
  "machine-learning/regression": [
    "What does mean squared error punish most?|Large errors|Small errors|Outliers not at all|Categorical labels|0|Squaring makes big misses dominate the loss.",
    "What happens when the learning rate is too large?|The loss oscillates or diverges|Training stops early|The gradient vanishes|The model underfits|0|The step overshoots the minimum repeatedly.",
    "What does L1 regularisation tend to do?|Push some weights to exactly zero|Smooth every weight|Drop rows randomly|Raise the learning rate|0|The absolute penalty makes lasso a feature selector.",
  ],
  "machine-learning/classification": [
    "What does precision measure?|How many of the flagged items were real|How many real items were caught|Overall correctness|The base rate|0|Recall is the complement question: how many real items did you catch.",
    "Why is accuracy misleading with 1% positives?|Predicting the majority class alone scores 99%|Accuracy needs more data|It ignores the threshold|It is unstable|0|Use precision, recall and the confusion matrix.",
    "Lowering the decision threshold does what?|Raises recall and lowers precision|Raises both|Lowers both|Changes nothing|0|More items are flagged, so you catch more and false-alarm more.",
  ],
  "machine-learning/overfitting-and-evaluation": [
    "What is the classic sign of overfitting?|Training error much lower than validation error|Both errors high|Both errors low|Validation error falling steadily|0|A wide gap means memorisation.",
    "What is preprocessing leakage?|Fitting a transform on data that includes the test set|Using the wrong dtype|Scaling too slowly|Forgetting a column|0|Fit on the training fold only, then apply.",
    "Why use k-fold cross-validation?|A more stable estimate than one split|Faster training|Fewer features|Stronger regularisation|0|Report the mean and the spread across folds.",
  ],
  "projects/scoping-a-project": [
    "What is the core loop?|The one path a user must complete for the app to be useful|The main menu|The deploy pipeline|The design system|0|Everything not on the loop is a candidate to cut.",
    "Why write an out-of-scope list?|It protects the schedule and explains your decisions|Git requires it|It improves performance|It replaces tests|0|It also becomes interview material.",
    "What does an acceptance criterion do?|Defines when a story is done|Chooses the framework|Names the database|Schedules the deploy|0|Without it, done is a feeling.",
  ],
  "projects/building-it": [
    "What is a walking skeleton?|A deployed app rendering one real page|A design mockup|A test suite|A database schema|0|It proves the whole path works before features pile up.",
    "What belongs in the first milestone?|Deploying something trivial|Every feature|All the styling|Full test coverage|0|Deploying early makes deployment routine.",
    "Why separate data access from rendering?|So components can be tested and reused|Faster builds|To avoid TypeScript|Smaller bundle|0|A component that fetches and renders cannot be reused or tested easily.",
  ],
  "projects/shipping-and-writing-up": [
    "How should the README open?|One sentence on what it does and for whom|The licence|Install instructions|An architecture diagram|0|Most reviewers read the first paragraph and the screenshot.",
    "What makes a case study credible?|Decisions with rejected alternatives and the hardest bug|A feature list|The line count|The stack|0|It shows how you think, which a feature list cannot.",
    "Why deploy during the polish milestone?|Problems surface while there is still time to fix them|It is faster|It improves SEO|It avoids tests|0|The first deploy always reveals a missing env var.",
  ],
};
