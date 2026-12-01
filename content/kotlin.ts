import type { Course } from "@/lib/types";

export const kotlin: Course = {
  slug: "kotlin",
  title: "Kotlin",
  glyph: "kt",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "Concise, null-safe, JVM-compatible — the standard language for Android.",
  description:
    "Kotlin fixes Java's verbosity and its null problem while running on the same JVM, so it interoperates with every existing library. This course covers the syntax that matters, null safety, data classes, collection operations and coroutines.",
  tags: ["android", "jvm", "backend", "coroutines"],
  outcomes: [
    "Write idiomatic Kotlin with val, data classes and extension functions",
    "Eliminate null pointer exceptions with the type system",
    "Transform collections with the standard scope functions",
    "Run concurrent work with coroutines",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Kotlin",
      minutes: 13,
      summary: "Compile with Gradle or run instantly with kotlinc.",
      content: `Kotlin is statically typed and runs on the JVM, on Android, in browsers (Wasm) and natively. It is fully interoperable with Java: call Java libraries, and Java can call Kotlin.

## Run it

~~~bash
# quick scripts
brew install kotlin      # or use the IntelliJ IDEA bundled compiler
kotlinc -script hello.kts

# a real project
gradle init --type kotlin-application
./gradlew run
~~~

~~~kotlin
fun main() {
    val name = "Ada"
    println("Hello, $name")
}
~~~

## val and var

~~~kotlin
val readOnly = "fixed"     // cannot be reassigned
var counter = 0            // mutable
counter += 1
~~~

Default to \`val\`. Immutable local state removes a class of bugs and makes code easier to reason about.

## Type inference and explicit types

~~~kotlin
val count = 3                 // Int
val price = 19.99             // Double
val label: String = "total"   // explicit when it helps readability
val items = listOf("a", "b")  // List<String>
~~~

## Strings

~~~kotlin
val name = "Ada"
println("Hello, $name")
println("Length: \${name.length}")

val text = """
    Multi-line
    string
""".trimIndent()
~~~

## Functions

~~~kotlin
fun area(width: Double, height: Double = 1.0): Double {
    return width * height
}

fun greet(name: String): String = "Hello, $name"   // expression body

area(3.0)                        // uses the default
area(height = 4.0, width = 2.0)  // named arguments
~~~

## Control flow as expressions

~~~kotlin
val grade = when {
    score >= 90 -> "A"
    score >= 75 -> "B"
    else -> "C"
}

val label = if (ready) "go" else "wait"
~~~

\`when\` is exhaustive over enums and sealed types, and every branch has a value.

> Kotlin's \`when\` replaces long if/else chains. If you are writing three or more else-ifs, the compiler probably wants a \`when\`.

## What to notice

- \`val\` cannot be reassigned and \`var\` can; defaulting to \`val\` removes a whole class of accidental state changes.
- \`fun greet(name: String): String = ...\` is an expression body: no braces, no \`return\`.
- \`when\` is an expression, so every branch produces a value — and over enums or sealed types it must be exhaustive.
- Default and named arguments replace the overload stacks you would write in Java.

## Exercise

Write \`fizzBuzz(n: Int): List<String>\` using \`when\` and a range, and call it for 1..20.`,
    },
    {
      slug: "null-safety-and-classes",
      title: "Null safety, classes and data classes",
      minutes: 19,
      summary: "Making the billion-dollar mistake a compile error.",
      content: `## Nullable types

In Kotlin, \`String\` can never be null; \`String?\` can. The compiler forces you to handle the difference.

~~~kotlin
var nickname: String? = null
// println(nickname.length)   // compile error

println(nickname?.length)          // null-safe call
println(nickname ?: "anonymous")   // elvis: fallback
nickname?.let { println(it.length) }

val length = requireNotNull(nickname) { "nickname is required" }
~~~

\`!!\` asserts non-null and throws \`NullPointerException\` if wrong. Treat it as a last resort and a code smell.

## Smart casts

~~~kotlin
fun describe(value: Any): String {
    return when (value) {
        is String -> "text of \${value.length}"
        is Int -> "number \${value * 2}"
        null -> "nothing"
        else -> "unknown"
    }
}
~~~

After the \`is\` check, the value is treated as that type without a cast.

## Classes

~~~kotlin
class Account(owner: String, openingCents: Long) {
    var owner: String = owner
        private set
    var balanceCents: Long = openingCents
        private set

    init {
        require(openingCents >= 0) { "negative opening balance" }
    }

    fun deposit(cents: Long) {
        require(cents > 0) { "must be positive" }
        balanceCents += cents
    }
}
~~~

## Data classes

~~~kotlin
data class User(val id: Int, val name: String, val email: String? = null)

val user = User(1, "Ada")
val renamed = user.copy(name = "Grace")
println(user)                  // User(id=1, name=Ada, email=null)
println(user == user.copy())   // true — structural equality
~~~

Data classes generate \`equals\`, \`hashCode\`, \`toString\`, \`copy\` and component functions. Use them for models and DTOs.

## Sealed classes

~~~kotlin
sealed interface FetchState {
    data object Loading : FetchState
    data class Error(val message: String) : FetchState
    data class Ready(val users: List<User>) : FetchState
}

fun render(state: FetchState) = when (state) {
    FetchState.Loading -> "Loading…"
    is FetchState.Error -> "Failed: \${state.message}"
    is FetchState.Ready -> "Loaded \${state.users.size}"
}
~~~

The compiler verifies every case is handled. This is the cleanest way to model UI state.

## Extension functions

~~~kotlin
fun String.initials(): String =
    split(" ").filter { it.isNotBlank() }.map { it.first() }.joinToString("")

"Ada Lovelace".initials()   // "AL"
~~~

Extensions do not modify the class; they resolve statically. They are ideal for adding helpers to types you do not own.

> Model absence with a nullable type, model alternatives with a sealed type. Between them you rarely need a mutable boolean flag.

## What to notice

- \`String\` can never be null and \`String?\` can, so the compiler forces \`?.\`, \`?:\` or a smart cast before you touch the value.
- \`!!\` throws \`NullPointerException\` on null; \`requireNotNull(x) { "why" }\` fails with a message worth reading.
- A data class generates \`equals\`, \`hashCode\`, \`toString\`, \`copy\` and \`componentN\`, which gives structural equality.
- A sealed interface makes a \`when\` exhaustive, so a new state cannot be forgotten.
- Extension functions resolve statically: they add a callable syntax to a type without touching the class.

## Exercise

Model a \`Payment\` sealed interface with card and bank variants, write a \`when\` that computes fees, and add an extension \`Money.formatted()\` for display.`,
    },
    {
      slug: "collections",
      title: "Collections and scope functions",
      minutes: 17,
      summary: "map, filter, groupBy, and let/apply/run explained plainly.",
      content: `## Immutable-first collections

~~~kotlin
val numbers = listOf(3, 1, 4, 1, 5)
val mutable = mutableListOf(1, 2)

numbers.first()
numbers.last()
numbers.size
numbers.sum()
numbers.max()
numbers.sorted()
numbers.distinct()          // [3, 1, 4, 5]
numbers.take(2)
numbers.drop(2)
numbers + 9                 // new list
~~~

\`listOf\` produces a read-only list; \`mutableListOf\` a mutable one. Kotlin's read-only interfaces are a promise enforced at compile time, not deep immutability.

## Transformation

~~~kotlin
data class Order(val customer: String, val amount: Double, val paid: Boolean)

val orders = listOf(
    Order("ada", 42.0, true),
    Order("grace", 17.5, false),
    Order("ada", 8.0, true),
)

val unpaid = orders.filter { !it.paid }.map { it.customer }
val totals = orders.groupBy { it.customer }
    .mapValues { (_, list) -> list.sumOf { it.amount } }
val sorted = orders.sortedByDescending { it.amount }
val paidTotal = orders.filter { it.paid }.sumOf { it.amount }
val anyOverdue = orders.any { !it.paid }
~~~

Also: \`associateBy\`, \`partition\`, \`flatMap\`, \`zip\`, \`chunked\`, \`windowed\`, \`fold\`.

~~~kotlin
val byCustomer = orders.associateBy { it.customer }
val (paid, unpaid2) = orders.partition { it.paid }
~~~

## Maps

~~~kotlin
val ages = mapOf("ada" to 36, "grace" to 45)
ages["ada"]                     // 36
ages["linus"] ?: 0              // default with elvis
ages.getOrElse("linus") { 0 }
ages.mapValues { (_, age) -> age + 1 }
~~~

## Scope functions

| Function | Receiver | Returns | Use for |
| --- | --- | --- | --- |
| \`let\` | \`it\` | lambda result | transforming a nullable |
| \`run\` | \`this\` | lambda result | computing with an object |
| \`apply\` | \`this\` | the object | configuring a builder |
| \`also\` | \`it\` | the object | side effects like logging |
| \`with\` | \`this\` | lambda result | calling several methods |

~~~kotlin
val user = User(1, "Ada").apply { println("created $name") }

val upper = name?.let { it.uppercase() }

val request = Request().also { log.info("sending {}", it.id) }
~~~

Use them sparingly. Nested scope functions are a readability tax.

> \`sumOf\`, \`groupBy\` and \`associateBy\` replace most manual loops. If you write \`for (item in list) { map[item.key] = item }\`, you meant \`associateBy\`.

## What to notice

- \`listOf\` returns a read-only list and \`mutableListOf\` a mutable one; the read-only type is a compile-time promise, not deep immutability.
- \`groupBy\` followed by \`mapValues\` replaces the manual loop that builds a map, and \`associateBy\` keys a list in one call.
- \`let\` receives \`it\` and returns the lambda result; \`apply\` receives \`this\` and returns the object so calls chain.
- Nesting scope functions costs more readability than it buys — one per expression is plenty.

## Exercise

From a list of orders, build a map from customer to their total spend, sorted descending, and print a formatted summary line per customer.`,
    },
    {
      slug: "coroutines",
      title: "Coroutines and Android basics",
      minutes: 19,
      summary: "Suspending functions, structured concurrency and lifecycle scopes.",
      content: `## Suspending functions

A coroutine can pause without blocking a thread. \`suspend\` functions can only be called from other suspend functions or a coroutine.

~~~kotlin
import kotlinx.coroutines.*

suspend fun fetchUser(id: Int): User {
    delay(200)                 // non-blocking pause
    return api.getUser(id)
}

fun main() = runBlocking {
    val user = fetchUser(1)
    println(user.name)
}
~~~

\`runBlocking\` bridges blocking and suspending code; it belongs in \`main\` and tests, not in production request paths.

## Structured concurrency

~~~kotlin
suspend fun loadDashboard(id: Int): Dashboard = coroutineScope {
    val user = async { fetchUser(id) }
    val posts = async { fetchPosts(id) }
    Dashboard(user.await(), posts.await())
}
~~~

Independent work runs concurrently with \`async\`/\`await\`. If one child fails, the scope cancels its siblings — no orphaned work.

## Dispatchers

~~~kotlin
withContext(Dispatchers.IO) { file.readText() }      // blocking I/O
withContext(Dispatchers.Default) { heavyComputation() }
~~~

\`Dispatchers.Main\` is for UI. Move blocking work off it explicitly.

## Cancellation

Coroutines are cancellable; blocking APIs are not. Cooperate by checking or using suspend functions that already do.

~~~kotlin
val job = launch {
    repeat(1000) { i ->
        delay(100)          // a suspension point that checks cancellation
        println(i)
    }
}
job.cancelAndJoin()
~~~

## Timeouts and retries

~~~kotlin
val result = withTimeoutOrNull(2000) { fetchUser(1) }
    ?: throw IllegalStateException("timeout")
~~~

## Android in one paragraph

An Android app uses \`lifecycleScope\` or \`viewModelScope\` so work is cancelled when the screen goes away. Compose builds UI as functions of state: \`@Composable fun Screen(state: UiState)\` re-renders when state changes. Nothing touches the network on the main thread.

~~~kotlin
viewModelScope.launch {
    _state.value = FetchState.Loading
    _state.value = try {
        FetchState.Ready(repo.users())
    } catch (e: IOException) {
        FetchState.Error(e.message ?: "network error")
    }
}
~~~

> Every coroutine needs an owner. Launch from a scope tied to a lifecycle, and cancellation, cleanup and tests all follow automatically.

## What to notice

- A \`suspend\` function pauses without blocking a thread, and it can only be called from a coroutine or another suspend function.
- \`coroutineScope\` with \`async\`/\`await\` runs independent work concurrently, and one failing child cancels its siblings.
- \`withContext(Dispatchers.IO)\` is for blocking calls; keep \`Dispatchers.Main\` free for UI.
- Cancellation happens at suspension points, so \`runBlocking\` belongs in \`main\` and tests rather than in request handling.

## Exercise

Write a function that fetches three users concurrently, returns once all finish, and cancels the whole batch if it exceeds two seconds.`,
    },
  ],
};
