import type { Course } from "@/lib/types";

export const rust: Course = {
  slug: "rust",
  title: "Rust",
  glyph: "rs",
  category: "Programming Languages",
  level: "Advanced",
  blurb:
    "Memory safety without a garbage collector — a steep climb with unusually solid ground.",
  description:
    "Rust's borrow checker feels like an obstacle until it starts catching your bugs. This course builds the ownership model first, then structs and enums, then error handling and traits, so the compiler's messages become instructions rather than reprimands.",
  tags: ["systems", "memory-safety", "concurrency", "wasm"],
  outcomes: [
    "Build, test and format a project with Cargo",
    "Explain ownership, borrowing and lifetimes in your own code",
    "Model state with enums and exhaustive pattern matching",
    "Use Result, Option and traits idiomatically",
  ],
  lessons: [
    {
      slug: "cargo-setup",
      title: "Toolchain and Cargo",
      minutes: 13,
      summary: "rustup, cargo, and the project layout Rust expects.",
      content: `Rust compiles to native code with no garbage collector: memory safety is enforced at compile time by the ownership rules.

## Install

~~~bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustc --version
cargo --version
~~~

On Windows, install the MSVC build tools when prompted.

## Create a project

~~~bash
cargo new hello
cd hello
cargo run
~~~

~~~rust
fn main() {
    let name = "Ada";
    println!("Hello, {name}!");
}
~~~

Cargo writes \`Cargo.toml\` and \`src/main.rs\`. \`cargo run\` compiles and runs; \`cargo build --release\` optimises.

~~~toml
[package]
name = "hello"
version = "0.1.0"
edition = "2021"

[dependencies]
serde = { version = "1", features = ["derive"] }
~~~

## The commands you will use daily

- \`cargo check\` — type-check without building a binary (fastest feedback)
- \`cargo fmt\` — canonical formatting
- \`cargo clippy\` — lints that teach idiomatic Rust
- \`cargo test\` — unit and integration tests
- \`cargo doc --open\` — generate docs for your crate and dependencies
- \`cargo add serde\` — add a dependency

## Variables are immutable by default

~~~rust
let x = 5;
// x = 6;            // error: cannot assign twice
let mut y = 5;
y = 6;              // fine

let guess = "42".parse::<i32>().unwrap_or(0);
~~~

Shadowing with \`let\` creates a new binding, which is often clearer than mutation:

~~~rust
let spaces = "   ";
let spaces = spaces.len();
~~~

## Libraries versus binaries

\`src/main.rs\` is a binary; \`src/lib.rs\` is a library. A workspace can hold both plus tests. Use a library for logic and keep \`main\` thin.

> Read compiler errors from the top. Rust often explains the fix — including which borrow ends when — inside the message itself.

## What to notice

- \`let\` bindings are immutable; shadowing with a second \`let\` creates a new binding rather than mutating the first.
- \`src/main.rs\` is a binary and \`src/lib.rs\` is a library — put the logic in the library so tests and other crates can reach it.
- \`cargo check\`, \`cargo clippy\` and \`cargo fmt\` are the fast feedback loop; \`cargo run\` only when you want the binary.

## Exercise

Create a project, add \`rand\`, print a random number between 1 and 100, and make \`cargo clippy\` produce no warnings.`,
    },
    {
      slug: "ownership",
      title: "Ownership and borrowing",
      minutes: 22,
      summary: "The rule that explains every strange Rust error.",
      content: `## The three rules

1. Every value has exactly one owner.
2. When the owner goes out of scope, the value is dropped (freed).
3. You can have many immutable references **or** one mutable reference, never both.

~~~rust
let s1 = String::from("hello");
let s2 = s1;            // ownership moves; s1 is no longer valid
// println!("{s1}");     // compile error

let n1 = 5;
let n2 = n1;            // Copy types are duplicated, both valid
~~~

\`String\`, \`Vec\` and most collections move. Integers, floats, bools and tuples of those copy.

## Borrowing

~~~rust
fn length(s: &String) -> usize {
    s.len()
}

let s = String::from("hello");
let a = length(&s);      // borrow
println!("{s} {a}");     // s still usable
~~~

A reference borrows without transferring ownership. Immutable borrows (\`&T\`) can be shared; mutable borrows (\`&mut T\`) are exclusive.

~~~rust
let mut v = vec![1, 2, 3];
let first = &v[0];       // immutable borrow
// v.push(4);            // error: cannot borrow v as mutable
println!("{first}");
~~~

That restriction prevents the classic dangling-pointer bug where \`push\` reallocates and \`first\` points at freed memory.

## Slices

A slice is a borrowed view: \`&str\` for text, \`&[T]\` for arrays. Accept slices in parameters so callers can pass anything that dereferences to them.

~~~rust
fn word_count(text: &str) -> usize {
    text.split_whitespace().count()
}

fn sum(values: &[i32]) -> i32 {
    values.iter().sum()
}
~~~

## Lifetimes, briefly

Lifetimes are annotations telling the compiler how long a reference is valid. Most of the time inference handles it; you only write them when a function returns a reference derived from an input.

~~~rust
fn first_word(s: &str) -> &str {
    s.split_whitespace().next().unwrap_or("")
}
~~~

## Cloning is a valid choice

\`s.clone()\` is allowed. It costs performance, not correctness, and is often the right answer while you are learning. Optimise later with a profile, not with guesswork.

> The borrow checker is a linter that never sleeps. When it rejects a design, the design usually has a real aliasing bug. Change the data flow; do not fight it with \`unsafe\`.

## What to notice

- Assigning a \`String\` or \`Vec\` moves it, so the old binding stops compiling; integers and other \`Copy\` types are duplicated instead.
- Many \`&T\` borrows can coexist, but a \`&mut T\` must be alone — that rule is what stops \`push\` from invalidating \`&v[0]\`.
- Accept \`&str\` and \`&[T]\` in parameters so callers can pass a \`String\` or \`Vec\` without giving up ownership.
- \`clone()\` costs time, not correctness: it is a legitimate answer while you are still learning the rules.

## Exercise

Write \`longest(a: &str, b: &str) -> &str\` returning the longer string, then a function that mutates a \`Vec<String>\` by appending — and observe where the borrow rules force you to sequence the operations.`,
    },
    {
      slug: "structs-enums-match",
      title: "Structs, enums and pattern matching",
      minutes: 19,
      summary: "Modelling data so illegal states cannot exist, with exhaustive matches.",
      content: `## Structs

~~~rust
#[derive(Debug, Clone)]
struct Account {
    owner: String,
    balance_cents: i64,
}

impl Account {
    fn new(owner: impl Into<String>, opening: i64) -> Result<Self, String> {
        if opening < 0 {
            return Err("opening balance cannot be negative".into());
        }
        Ok(Self { owner: owner.into(), balance_cents: opening })
    }

    fn deposit(&mut self, cents: i64) -> Result<(), String> {
        if cents <= 0 {
            return Err("deposit must be positive".into());
        }
        self.balance_cents += cents;
        Ok(())
    }
}
~~~

\`impl Into<String>\` accepts both \`&str\` and \`String\` without extra clones at call sites.

## Enums carry data

Rust enums are sum types: each variant can hold different data.

~~~rust
enum Shape {
    Circle { radius: f64 },
    Rect { width: f64, height: f64 },
    Triangle(f64, f64),
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
            Shape::Rect { width, height } => width * height,
            Shape::Triangle(base, height) => 0.5 * base * height,
        }
    }
}
~~~

## Option instead of null

~~~rust
fn find_user(id: u32) -> Option<User> {
    // ...
}

match find_user(7) {
    Some(user) => println!("{}", user.name),
    None => println!("no such user"),
}
~~~

\`Option<T>\` is an enum; there is no null. Chain with \`?\` in functions that return \`Option\`, or use \`map\`, \`and_then\`, \`unwrap_or\` and \`if let\`.

## Exhaustive matching

The compiler requires every variant to be handled, so adding an enum variant breaks every match that ignores it — in the right way, at compile time.

~~~rust
match shape {
    Shape::Circle { .. } => "round",
    other => other.describe(),
}
~~~

\`if let\` and \`while let\` handle the single-variant case:

~~~rust
if let Some(email) = user.email {
    send(&email);
}
~~~

## Deriving traits

\`#[derive(Debug, Clone, PartialEq, Default)]\` generates implementations. Derive \`Debug\` on everything; it costs nothing and makes debugging possible.

> Prefer an enum over a pile of booleans. \`State::Loading\` and \`State::Ready(data)\` cannot both be true and cannot be forgotten.

## What to notice

- \`Option<T>\` replaces null: the absence is a variant, and the compiler makes you handle it.
- \`match\` must be exhaustive, so adding an enum variant breaks every match that ignores it — at compile time, which is the point.
- \`if let\` is the shorthand when exactly one variant matters; \`?\` works in functions that return \`Option\` too.

## Exercise

Model a traffic light as an enum with a \`next()\` method, then a \`Payment\` enum with card and bank variants and a \`label()\` method. Make the compiler prove your matches are exhaustive.`,
    },
    {
      slug: "errors-and-traits",
      title: "Result, traits and real projects",
      minutes: 20,
      summary: "Errors as values, shared behaviour, and where to go next.",
      content: `## Result

~~~rust
use std::fs;
use std::num::ParseIntError;

fn read_port(path: &str) -> Result<u16, String> {
    let text = fs::read_to_string(path).map_err(|e| format!("read {path}: {e}"))?;
    text.trim().parse().map_err(|e: ParseIntError| format!("bad port: {e}"))
}
~~~

\`?\` propagates the error and returns early. The function signature must agree on the error type.

## Custom error enums

~~~rust
#[derive(Debug)]
enum AppError {
    Io(std::io::Error),
    Parse(ParseIntError),
    Config(String),
}

impl From<std::io::Error> for AppError {
    fn from(e: std::io::Error) -> Self { AppError::Io(e) }
}
~~~

With \`From\`, \`?\` converts automatically. For real applications, use \`thiserror\` for library errors and \`anyhow\` for application-level errors with context.

~~~rust
use anyhow::{Context, Result};

fn load(path: &str) -> Result<Config> {
    let text = std::fs::read_to_string(path)
        .with_context(|| format!("reading {path}"))?;
    Ok(toml::from_str(&text)?)
}
~~~

## Traits

A trait is shared behaviour, similar to an interface.

~~~rust
trait Notifier {
    fn notify(&self, message: &str) -> Result<()>;
}

struct Email { to: String }

impl Notifier for Email {
    fn notify(&self, message: &str) -> Result<()> {
        println!("email {}: {message}", self.to);
        Ok(())
    }
}

fn alert(n: &impl Notifier, message: &str) -> Result<()> {
    n.notify(message)
}
~~~

Use \`impl Trait\` in argument position, generics when you need multiple uses of the same type, and \`dyn Trait\` for collections of mixed implementations.

Common derives and std traits: \`Display\`, \`Iterator\`, \`From\`/\`Into\`, \`Default\`, \`Drop\`.

## Testing

~~~rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_negative_deposit() {
        let mut account = Account::new("ada", 100).unwrap();
        assert!(account.deposit(-5).is_err());
        assert_eq!(account.balance_cents, 100);
    }
}
~~~

\`cargo test\` runs unit tests inline and integration tests in \`tests/\`.

> Use \`unwrap()\` only in tests and prototypes. In production code, decide what happens when the value is absent, and encode that decision in the type.

## What to notice

- \`?\` returns early and converts the error through \`From\`, so the function signature and the error type must agree.
- \`impl Notifier\` in an argument accepts any type with that trait; use \`dyn Notifier\` for a collection of mixed implementations.
- \`unwrap()\` belongs in tests and prototypes — in production code decide what an absent value means and encode it in the type.

## Exercise

Implement a \`Repository\` trait with an in-memory implementation, a service that depends on the trait, and tests using the in-memory version. Then add a second implementation that reads from a file.`,
    },
  ],
};
