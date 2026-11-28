/**
 * Compact quiz rows: "question|option A|option B|option C|option D|answerIndex|explanation"
 * Keyed by `${courseSlug}/${lessonSlug}`.
 */
export const quizData: Record<string, string[]> = {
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
    "What is the time complexity of binary search on a sorted array?|O(1)|O(log n)|O(n)|O(n log n)|1|Each comparison halves the remaining range, so at most log₂ n steps run.",
    "Building a set from n items costs what on average?|O(1)|O(log n)|O(n)|O(n²)|2|Every item is inserted once at amortised O(1).",
    "Checking every pair in a list of n items costs what?|O(n)|O(n log n)|O(n²)|O(2ⁿ)|2|There are n(n−1)/2 pairs, which is quadratic.",
  ],
  "dsa/arrays-and-two-pointers": [
    "Why does the hash-map two-sum run in O(n)?|It sorts first|Each element needs one constant-time lookup|It uses two loops|Arrays are fast|1|One pass with O(1) dictionary lookups beats the O(n²) pair check.",
    "Which input property makes the two-pointer sum trick valid?|Unsorted data|A sorted array|Duplicate values|Negative numbers only|1|Sorting lets you move the left or right pointer based on whether the sum is too small or too large.",
    "In a sliding window, why does the left pointer only move forward?|It is a rule|Each element enters and leaves the window once, keeping the total O(n)|It saves memory|To avoid duplicates|1|A pointer that could move backwards would make the algorithm quadratic.",
  ],
  "dsa/hashing-and-stacks": [
    "Which structure evaluates a postfix expression?|Queue|Stack|Heap|Trie|1|Operators pop their two most recent operands, which is exactly LIFO order.",
    "Average lookup time in a hash table is which complexity?|O(1)|O(log n)|O(n)|O(n²)|0|Hashing maps the key straight to a bucket, so lookup does not scan the data.",
    "Why is a second pass over the string needed for the first unique character?|To sort it|Counting alone does not preserve order|Strings are immutable|To handle Unicode|1|The first pass counts; the second finds the first character whose count is one.",
  ],
  "dsa/trees-and-graphs": [
    "Which traversal finds the shortest path in an unweighted graph?|DFS|BFS|Inorder|Preorder|1|BFS visits nodes in order of distance, so the first time you reach the goal it is via a shortest path.",
    "What does cycle detection in a directed graph need beyond a visited set?|A queue|A recursion stack of nodes on the current path|A heap|A hash of edges|1|A node already on the current path is a back edge, which means a cycle.",
    "Which data structure drives BFS?|Stack|Queue|Priority queue|Set|1|FIFO order is what keeps BFS level by level.",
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
};
