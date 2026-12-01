import type { Course } from "@/lib/types";

export const android: Course = {
  slug: "android",
  title: "Android with Kotlin",
  glyph: "robot",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "Kotlin, activities, Compose and app state — how an Android app is actually built.",
  description:
    "Android development from the language up: the Kotlin you need on day one, the manifest and activity lifecycle, building UI with Jetpack Compose, and holding state in a ViewModel so rotation does not wipe the screen.",
  tags: ["android", "kotlin", "compose", "mobile"],
  outcomes: [
    "Write Kotlin with null safety, data classes and lambdas",
    "Explain the activity lifecycle and where work belongs in it",
    "Build a Compose screen with state and a scrolling list",
    "Move UI state into a ViewModel and navigate between screens",
  ],
  lessons: [
    {
      slug: "kotlin-for-android",
      title: "Kotlin you need on day one",
      minutes: 17,
      summary: "val, types, null safety, data classes and lambdas.",
      content: `Kotlin is concise, statically typed and null-safe. Android code is mostly Kotlin with a little XML and Gradle configuration.

## Values and types

~~~kotlin
val appName = "CodeShelf"        // immutable binding
var count = 0                    // reassignable
count += 1

val minutes: Int = 15
val ratio: Double = 0.75
val isOpen: Boolean = true
~~~

Prefer \`val\`. A \`var\` that is never reassigned is noise, and immutability removes a whole class of bug.

Type inference covers most declarations; write the type when it is not obvious from the right-hand side.

## Null safety

The type system distinguishes nullable from non-null:

~~~kotlin
var nickname: String? = null
println(nickname?.length)        // null, no crash
println(nickname ?: "anonymous") // elvis: fallback when null
nickname?.let { println(it.uppercase()) }

val len = nickname!!.length      // throws if null — avoid
~~~

\`!!\` is a promise you cannot keep. Use \`?.\`, \`?:\` or an early return (\`val name = nickname ?: return\`).

## Functions and lambdas

~~~kotlin
fun greet(name: String, greeting: String = "Hello"): String =
    "$greeting, $name"

val lengths = listOf("a", "bb", "ccc").map { it.length }
val evens = (1..10).filter { n -> n % 2 == 0 }
val total = evens.sum()
~~~

A lambda in parentheses is the last parameter, so it moves outside them. \`it\` is the implicit single parameter.

## Data classes

~~~kotlin
data class Lesson(
    val slug: String,
    val title: String,
    val minutes: Int = 10,
)

val lesson = Lesson("kotlin-basics", "Kotlin you need on day one")
println(lesson.minutes)                 // 10
println(lesson.copy(minutes = 15))      // equals/hashCode/toString for free
~~~

\`data class\` generates \`equals\`, \`hashCode\`, \`toString\` and \`copy\`. This is the type you pass to Compose; stable equality is what lets the UI skip work.

## when

~~~kotlin
fun label(minutes: Int) = when {
    minutes < 5 -> "short"
    minutes < 20 -> "medium"
    else -> "long"
}

sealed interface Screen {
    data object Home : Screen
    data class Lesson(val slug: String) : Screen
}
~~~

A \`when\` over a sealed type is exhaustive: the compiler refuses to build if you forget a branch. That is how navigation and UI state are usually modelled.

## Collections

\`listOf\` is read-only, \`mutableListOf\` is not. \`map\`, \`filter\`, \`groupBy\`, \`associateBy\` and \`sortedBy\` cover most data shaping, and each returns a new list rather than mutating in place.

> If a value cannot be null in your domain, do not type it as nullable "just in case". The compiler is doing the work; let it.

## What to notice

- \`val\` cannot be reassigned, and a \`var\` that is never reassigned is noise the reader has to verify.
- A nullable type forces \`?.\`, \`?:\` or an early return, while \`!!\` is a promise you cannot keep.
- \`data class\` generates \`equals\`, \`hashCode\`, \`copy\` and \`toString\`, and that stable equality is what lets Compose skip work.
- A \`when\` over a sealed type is exhaustive, so a forgotten branch stops the build instead of showing up as a runtime surprise.

## Exercise

Model a course catalogue with a \`data class Course(slug, title, lessons)\` and \`data class Lesson(slug, minutes)\`. Write a function that returns the total minutes of a course, one that filters courses containing a keyword in the title, and one that formats a nullable instructor name with a fallback. Explain where Kotlin forces you to handle null.`,
    },
    {
      slug: "android-anatomy",
      title: "The manifest, activities and lifecycle",
      minutes: 18,
      summary: "What Android starts, and in what order.",
      content: `An Android app is a set of components declared in \`AndroidManifest.xml\`. The system launches them; your code does not run \`main\`.

~~~xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:label="@string/app_name"
        android:theme="@style/Theme.CodeShelf">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
~~~

The launcher intent-filter is what puts an icon on the home screen. \`exported="true"\` is required for an activity other apps may start — and should be false for everything else.

## The activity lifecycle

~~~kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { CodeShelfTheme { CatalogueScreen() } }
    }
    override fun onStart() { super.onStart() }
    override fun onResume() { super.onResume() }
    override fun onPause() { super.onPause() }
    override fun onStop() { super.onStop() }
    override fun onDestroy() { super.onDestroy() }
}
~~~

- \`onCreate\` — build the UI once. Do not start long work here.
- \`onStart\`/\`onStop\` — visible or not.
- \`onResume\`/\`onPause\` — in the foreground, interacting.
- \`onDestroy\` — the activity is going away.

Rotation destroys and recreates the activity. Anything held only in an activity field is lost unless it is saved in \`savedInstanceState\` or lives in a ViewModel.

## Resources

Strings, colours, dimensions and images live in \`res/\` and are addressed by id:

~~~xml
<!-- res/values/strings.xml -->
<string name="course_count">%1$d lessons</string>
~~~

~~~kotlin
Text(text = stringResource(R.string.app_name))
~~~

Never hard-code user-visible strings: resource files are how translation and dark-mode variants work.

## Gradle

~~~kotlin
android {
    namespace = "dev.codeshelf.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "dev.codeshelf.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }
    buildFeatures { compose = true }
}

dependencies {
    implementation("androidx.activity:activity-compose:1.9.3")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.7")
}
~~~

\`minSdk\` decides which devices can install the app; every API level you raise or lower changes that audience. \`compileSdk\` is what you build against.

> Android owns your process lifecycle. Assume your activity can be destroyed at any moment and design state so that survives.

## What to notice

- The system launches the components declared in the manifest — there is no \`main\` for you to write.
- \`exported="true"\` should only appear on components other apps are meant to start.
- Rotation destroys and recreates the activity, so anything held only in an activity field is lost.
- \`onCreate\` builds the UI once: leave long-running work out of it, because Android can destroy the activity at any moment.

## Exercise

Explain the exact callbacks that run when a user opens your app, presses home, returns, rotates the device, and presses back. For each transition, state one thing that must be saved and one thing that must not be started twice.`,
    },
    {
      slug: "compose-ui",
      title: "Building UI with Compose",
      minutes: 19,
      summary: "Composables, state and recomposition.",
      content: `Jetpack Compose describes UI as functions of state. There are no XML layouts to inflate; a composable emits UI, and when its inputs change, Compose re-runs it.

~~~kotlin
@Composable
fun LessonRow(title: String, minutes: Int, done: Boolean) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.titleMedium)
            Text("$minutes min", style = MaterialTheme.typography.bodySmall)
        }
        if (done) Icon(Icons.Default.Check, contentDescription = "Completed")
    }
}
~~~

Composables are ordinary Kotlin functions marked \`@Composable\`. They must be side-effect free: no network calls, no database writes while composing.

## State

~~~kotlin
@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }

    Column(Modifier.padding(16.dp)) {
        Text("Tapped $count times")
        Button(onClick = { count++ }) { Text("Tap") }
    }
}
~~~

\`remember\` keeps the value across recompositions; \`mutableIntStateOf\` makes writes observable. Writing \`count\` schedules a recomposition of the composables that read it — nothing else.

To survive rotation, use \`rememberSaveable\`. To survive the screen entirely, the state belongs in a ViewModel.

## Layouts

\`Column\` stacks vertically, \`Row\` horizontally, \`Box\` overlays. \`Modifier\` chains size, padding, background and click handling in order — \`padding().background()\` paints a different area than \`background().padding()\`.

## Lists

Never put a \`Column\` of 500 items inside a scroll container. \`LazyColumn\` composes only what is visible:

~~~kotlin
LazyColumn(contentPadding = PaddingValues(16.dp)) {
    items(lessons, key = { it.slug }) { lesson ->
        LessonRow(lesson.title, lesson.minutes, lesson.done)
        HorizontalDivider()
    }
}
~~~

A stable \`key\` lets Compose move items instead of rebuilding them when the list changes.

## Previews

~~~kotlin
@Preview(showBackground = true)
@Composable
private fun LessonRowPreview() {
    CodeShelfTheme { LessonRow("Values and types", 12, done = true) }
}
~~~

The preview renders in Android Studio without a device — the fastest feedback loop in Android development.

> State flows down, events flow up. A composable that both owns data and renders it is the thing to split next.

## What to notice

- A composable must stay side-effect free: no network call, no database write while composing.
- \`remember\` survives recomposition, \`rememberSaveable\` survives rotation, and a ViewModel survives the screen.
- Modifier order changes the result — \`padding().background()\` paints a different area than \`background().padding()\`.
- \`LazyColumn\` with a stable \`key\` composes only the visible items and moves them instead of rebuilding them.

## Exercise

Build a screen with a text field, a button and a list. Typing filters the list live, the button clears the field, and an empty state appears when nothing matches. Use \`rememberSaveable\` for the query, \`LazyColumn\` with keys for the list, and explain which composables recompose when the query changes.`,
    },
    {
      slug: "state-and-navigation",
      title: "ViewModels, state flow and navigation",
      minutes: 19,
      summary: "Where screen state lives and how screens connect.",
      content: `A composable can hold UI state, but business state belongs in a **ViewModel** — it survives configuration changes and keeps the screen testable.

## The ViewModel

~~~kotlin
data class CatalogueUiState(
    val loading: Boolean = true,
    val lessons: List<Lesson> = emptyList(),
    val error: String? = null,
)

class CatalogueViewModel(private val repo: LessonRepository) : ViewModel() {
    private val _state = MutableStateFlow(CatalogueUiState())
    val state: StateFlow<CatalogueUiState> = _state.asStateFlow()

    init { load() }

    fun load() {
        viewModelScope.launch {
            _state.update { it.copy(loading = true, error = null) }
            runCatching { repo.lessons() }
                .onSuccess { list -> _state.update { it.copy(loading = false, lessons = list) } }
                .onFailure { e -> _state.update { it.copy(loading = false, error = e.message) } }
        }
    }
}
~~~

\`viewModelScope\` is cancelled when the ViewModel clears, so an in-flight request does not leak. \`StateFlow\` always has a current value; \`SharedFlow\` is for events.

## Collecting in Compose

~~~kotlin
@Composable
fun CatalogueScreen(vm: CatalogueViewModel = viewModel()) {
    val state by vm.state.collectAsStateWithLifecycle()

    when {
        state.loading -> CircularProgressIndicator()
        state.error != null -> ErrorMessage(state.error!!, onRetry = vm::load)
        else -> LessonList(state.lessons, onLesson = { /* navigate */ })
    }
}
~~~

\`collectAsStateWithLifecycle\` stops collecting when the screen is not visible — use it instead of \`collectAsState\` in screens.

## Navigation

~~~kotlin
val nav = rememberNavController()
NavHost(nav, startDestination = "catalogue") {
    composable("catalogue") {
        CatalogueScreen(onLesson = { nav.navigate("lesson/$it") })
    }
    composable("lesson/{slug}") { entry ->
        val slug = entry.arguments?.getString("slug").orEmpty()
        LessonScreen(slug = slug, onBack = { nav.popBackStack() })
    }
}
~~~

Screens receive callbacks, never the NavController itself. That keeps them previewable and testable.

## Where state should live

| State | Lives in |
| --- | --- |
| Text field being typed | \`rememberSaveable\` in the composable |
| Loaded list, loading flag, error | ViewModel |
| Login token, user profile | Repository / data layer, cached |
| Selected tab index | \`rememberSaveable\` or ViewModel |

## One-off effects

Navigation and snackbars should not re-fire on recomposition. Use a \`Channel\` exposed as a flow collected in a \`LaunchedEffect\`, not a boolean in the state.

> If rotating the device loses it, it was in the wrong place. Move it to the ViewModel, not to a bigger \`remember\`.

## What to notice

- \`viewModelScope\` is cancelled when the ViewModel clears, so an in-flight request cannot leak.
- \`collectAsStateWithLifecycle\` stops collecting while the screen is not visible.
- Screens receive callbacks instead of the NavController, which keeps them previewable and testable.
- One-off navigation belongs in a Channel collected by \`LaunchedEffect\`, not in a boolean that re-fires on recomposition.

## Exercise

Design the state for a lesson screen that loads a lesson, shows reading progress, and lets the user mark it complete. Name each field, say which class holds it, and describe what happens to the screen during rotation, during a failed request, and when the user taps complete twice quickly.`,
    },
  ],
};
