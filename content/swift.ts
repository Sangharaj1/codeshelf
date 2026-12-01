import type { Course } from "@/lib/types";

export const swift: Course = {
  slug: "swift",
  title: "Swift",
  glyph: "swift",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "Apple's modern language for iOS, macOS, watchOS and visionOS — and increasingly the server.",
  description:
    "Swift is fast, type-safe and expressive, with optionals that force you to handle absence explicitly. This course covers the language and SwiftUI, the declarative framework used for every modern Apple app.",
  tags: ["ios", "apple", "mobile", "swiftui"],
  outcomes: [
    "Write and run Swift with the command line or Xcode",
    "Use optionals, structs and protocols correctly",
    "Transform collections with map, filter and closures",
    "Build a small SwiftUI screen with state",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Swift",
      minutes: 13,
      summary: "The compiler, playgrounds, and Swift's core syntax.",
      content: `Swift is compiled, statically typed and memory-safe. On macOS it ships with Xcode; on Linux it is available as a standalone toolchain.

## Run it

~~~bash
swift --version
echo 'print("Hello, Swift")' > hello.swift
swift hello.swift
~~~

\`swift\` runs a file directly; \`swiftc\` compiles to a binary. In Xcode, a Playground evaluates expressions live — the fastest way to explore APIs.

## Constants and variables

~~~swift
let name = "Ada"        // constant
var count = 0           // variable
count += 1
~~~

Swift encourages \`let\`. If the compiler says "change let to var", that is often the moment to question the mutation.

## Type inference and annotation

~~~swift
let score = 91              // Int
let price = 19.99           // Double
let title: String = "Swift"
let flags: [String: Bool] = ["ready": true]
let names: [String] = []
~~~

Swift is strongly typed with no implicit numeric conversions: \`Int + Double\` is an error. Convert explicitly with \`Double(count)\`.

## Strings

~~~swift
let name = "Ada"
print("Hello, \\(name)!")            // interpolation
let greeting = "Hello, " + name
name.count                          // 3
name.uppercased()
name.contains("d")
name.split(separator: " ")
~~~

## Control flow

~~~swift
let score = 82

if score >= 90 {
    print("A")
} else if score >= 75 {
    print("B")
}

switch score {
case 90...100: print("A")
case 75..<90: print("B")
case 60..<75: print("C")
default: print("F")
}

for index in 0..<3 { print(index) }
for name in ["a", "b"] { print(name) }
~~~

\`switch\` must be exhaustive and does not fall through. Ranges \`...\` (closed) and \`..<\` (half-open) are first-class.

## Functions

~~~swift
func area(width: Double, height: Double = 1) -> Double {
    return width * height
}

func greet(_ name: String) -> String {
    "Hello, \\(name)"        // single-expression return
}

area(width: 3, height: 4)
greet("Ada")
~~~

Argument labels are part of the API in Swift: \`_\` removes the label at the call site.

> Swift's argument labels make call sites read like sentences. Design them deliberately — \`save(_ note: Note, to folder: Folder)\` documents itself.

## What to notice

- \`let\` is a constant and \`var\` a variable; when the compiler asks you to change one, that is the moment to question the mutation.
- There is no implicit numeric conversion: \`Int + Double\` is an error, so write \`Double(count)\` explicitly.
- \`switch\` must be exhaustive and never falls through, and \`...\` and \`..<\` ranges are ordinary pattern values.
- Argument labels are part of the API — \`greet("Ada")\` reads well only because \`_\` removed the label deliberately.

## Exercise

Write a function that takes an array of integers and returns a tuple of minimum, maximum and average, then print it for a sample array.`,
    },
    {
      slug: "optionals-and-types",
      title: "Optionals, structs and protocols",
      minutes: 20,
      summary: "Handling absence, choosing value types, and programming to protocols.",
      content: `## Optionals

An optional either holds a value or \`nil\`. The compiler requires you to unwrap before use.

~~~swift
var nickname: String? = nil

if let nickname = nickname {
    print(nickname.count)
}

guard let nickname = nickname else {
    print("no nickname")
    return
}
print(nickname.count)       // nickname is now a String

let length = nickname?.count ?? 0
~~~

\`guard let\` exits early and keeps the happy path flat — prefer it inside functions. \`if let\` is for local branches. Never force-unwrap (\`!\`) on data you did not create yourself.

## Optional chaining and maps

~~~swift
let city = user?.address?.city
user?.name = "Ada"
let upper = nickname.map { $0.uppercased() }
~~~

## Structs versus classes

~~~swift
struct Account {
    let owner: String
    private(set) var balanceCents: Int

    init(owner: String, openingCents: Int) {
        precondition(openingCents >= 0, "negative balance")
        self.owner = owner
        self.balanceCents = openingCents
    }

    mutating func deposit(_ cents: Int) {
        guard cents > 0 else { return }
        balanceCents += cents
    }
}

var account = Account(owner: "Ada", openingCents: 4200)
account.deposit(100)
~~~

Structs are value types: assignment copies. Classes are reference types with identity and inheritance. **Default to structs**; use classes for shared mutable state, delegates and identity.

## Protocols

~~~swift
protocol PaymentMethod {
    var label: String { get }
    func charge(cents: Int) throws
}

struct Card: PaymentMethod {
    let label = "card"
    func charge(cents: Int) throws { /* ... */ }
}

func checkout(using method: PaymentMethod, cents: Int) throws {
    try method.charge(cents: cents)
}
~~~

Protocol extensions add default implementations, and protocol-oriented code composes better than class hierarchies.

~~~swift
extension PaymentMethod {
    var description: String { "Payment via \\(label)" }
}
~~~

## Enums with associated values

~~~swift
enum LoadState {
    case idle
    case loading
    case ready([User])
    case failed(Error)
}

switch state {
case .idle: Text("Waiting")
case .loading: ProgressView()
case .ready(let users): Text("\\(users.count) users")
case .failed(let error): Text(error.localizedDescription)
}
~~~

> Model absence with \`Optional\`, alternatives with \`enum\`, and shared data with \`struct\`. Force unwraps are crash reports you wrote in advance.

## What to notice

- \`String?\` may be \`nil\` and every use needs \`if let\`, \`guard let\`, \`?.\` or \`??\` — the compiler does the checking.
- \`guard let\` exits early, which keeps the rest of the function working with the unwrapped value instead of nesting.
- Structs copy on assignment while classes share a reference; start with a struct unless you need identity or shared mutation.
- A protocol extension supplies the default implementation, so each conforming type only writes what is different.
- Enum cases carrying values plus an exhaustive \`switch\` replace flag combinations that can disagree.

## Exercise

Model a \`Payment\` enum with card and bank cases carrying the data each needs. Write a protocol with a default extension method that formats a receipt.`,
    },
    {
      slug: "collections",
      title: "Collections and closures",
      minutes: 17,
      summary: "Array, Dictionary, Set and the functional methods you will use daily.",
      content: `## Collections

~~~swift
var numbers = [3, 1, 4]          // Array
numbers.append(1)
numbers.sort()
numbers.remove(at: 0)

var ages: [String: Int] = ["ada": 36, "grace": 45]
ages["ada"]                      // Int?
ages["linus"] = 30
for (name, age) in ages {
    print(name, age)
}

var tags: Set<String> = ["swift", "ios"]
tags.insert("mobile")
tags.contains("ios")             // O(1)
~~~

Arrays keep order and allow duplicates. Dictionaries are unordered key-value pairs. Sets guarantee uniqueness and give fast membership tests.

## Closures

~~~swift
let double = { (n: Int) -> Int in n * 2 }
let add: (Int, Int) -> Int = { $0 + $1 }

numbers.sorted { $0 < $1 }
numbers.sorted(by: <)
~~~

\`$0\`, \`$1\` refer to parameters by position. Trailing closure syntax moves the last closure outside the parentheses.

## Higher-order functions

~~~swift
let people = [
    Person(name: "Ada", age: 36),
    Person(name: "Grace", age: 45),
    Person(name: "Linus", age: 25),
]

let names = people.map { $0.name }
let adults = people.filter { $0.age >= 30 }
let totalAge = people.reduce(0) { $0 + $1.age }
let oldest = people.max { $0.age < $1.age }
let byAge = Dictionary(grouping: people) { $0.age }

let sorted = people.sorted { $0.name < $1.name }
let grouped = Dictionary(grouping: people, by: { $0.age >= 30 })
~~~

\`compactMap\` drops nils while transforming, which is the idiomatic way to handle a transformation that can fail:

~~~swift
let ids = ["1", "x", "3"].compactMap { Int($0) }   // [1, 3]
~~~

## Copy-on-write

Arrays are value types, but Swift only copies the storage when one copy is mutated. Passing arrays around is cheap until it is not, and you rarely need to think about it.

> Reach for \`map\`, \`filter\` and \`reduce\` before writing a loop. They describe intent and eliminate index arithmetic — the most common source of off-by-one crashes.

## What to notice

- \`ages["ada"]\` returns \`Int?\` because the key may be missing — the optional is the dictionary's honest answer.
- \`compactMap\` drops the nils that \`map\` would keep, which is exactly the tool for a transformation that can fail.
- \`Dictionary(grouping:by:)\` groups in one pass instead of a manual loop with a mutable accumulator.
- Arrays are value types with copy-on-write, so passing one is cheap until a copy is mutated.

## Exercise

Given an array of users with optional email addresses, produce a sorted array of valid emails, a count of users per domain, and the most common domain.`,
    },
    {
      slug: "swiftui",
      title: "SwiftUI essentials",
      minutes: 20,
      summary: "Declarative screens, state and navigation.",
      content: `SwiftUI describes the UI as a function of state. When state changes, the framework re-renders the affected views — you never mutate the view tree by hand.

## A first screen

~~~swift
import SwiftUI

struct ContentView: View {
    @State private var count = 0

    var body: some View {
        VStack(spacing: 16) {
            Text("Tapped \\(count) times")
                .font(.title2)

            Button("Add one") {
                count += 1
            }
            .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}
~~~

\`View\` is a protocol with one requirement: \`body\`. \`@State\` is local, view-owned state.

## Lists and data

~~~swift
struct Note: Identifiable {
    let id = UUID()
    var title: String
}

struct NoteList: View {
    @State private var notes = [Note(title: "Buy milk")]

    var body: some View {
        NavigationStack {
            List(notes) { note in
                Text(note.title)
            }
            .navigationTitle("Notes")
            .toolbar {
                Button("Add") {
                    notes.append(Note(title: "New note"))
                }
            }
        }
    }
}
~~~

\`Identifiable\` gives \`List\` stable identity, which keeps animations and updates correct.

## Passing data

- \`@State\` — owned by the view, simple value types
- \`@Binding\` — a reference to another view's state
- \`@StateObject\` / \`@ObservedObject\` — a reference-type model
- \`@Environment\` — values injected from above (color scheme, dismiss, model context)
- \`@Observable\` (iOS 17+) — modern observation for models

~~~swift
@Observable
final class CartModel {
    var items: [Item] = []
    var total: Double { items.reduce(0) { $0 + $1.price } }
}

struct CartView: View {
    @State private var cart = CartModel()

    var body: some View {
        Text(cart.total.formatted(.currency(code: "USD")))
    }
}
~~~

## Layout

\`VStack\`, \`HStack\`, \`ZStack\` compose views. \`Spacer()\` pushes, \`padding\` adds space, \`frame\` sizes. Modifiers apply outward, so order matters.

~~~swift
VStack(alignment: .leading, spacing: 8) {
    Text(note.title).font(.headline)
    Text(note.subtitle).foregroundStyle(.secondary)
    Spacer()
}
.frame(maxWidth: .infinity, alignment: .leading)
.padding()
.background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))
~~~

## Navigation

~~~swift
NavigationStack {
    List(notes) { note in
        NavigationLink(note.title, value: note)
    }
    .navigationDestination(for: Note.self) { note in
        NoteDetail(note: note)
    }
}
~~~

> Keep state as high as it needs to be and no higher. A view that owns state it does not use is a view that will re-render for no reason.

## What to notice

- \`body\` is a function of state: changing \`@State\` re-renders the affected views and nothing is mutated by hand.
- \`@State\` is owned by the view, \`@Binding\` refers to someone else's state, and \`@Observable\` models provide shared data.
- \`Identifiable\` gives \`List\` stable identity, which is what keeps updates and animations correct.
- Modifier order matters: each one wraps the view produced by the previous, so \`padding\` before \`background\` differs from after.

## Exercise

Build a notes screen with a list, an add button, swipe-to-delete and a detail screen reached through \`NavigationLink\`. Use \`@State\` and a model marked \`@Observable\`.`,
    },
  ],
};
