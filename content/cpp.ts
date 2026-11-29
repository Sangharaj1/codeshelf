import type { Course } from "@/lib/types";

export const cpp: Course = {
  slug: "cpp",
  title: "C++",
  glyph: "c++",
  category: "Programming Languages",
  level: "Advanced",
  blurb:
    "Zero-cost abstractions for games, browsers, trading systems and embedded devices.",
  description:
    "Modern C++ is not the language of manual new/delete. It is RAII, the standard template library, value semantics and smart pointers. This course teaches the subset you should actually write in 2026, with the pitfalls that still matter.",
  tags: ["systems", "performance", "stl", "oop"],
  outcomes: [
    "Build multi-file C++ projects with CMake",
    "Use RAII and smart pointers instead of raw owning pointers",
    "Solve real problems with STL containers and algorithms",
    "Apply lambdas, move semantics and const-correctness",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Building modern C++",
      minutes: 14,
      summary: "Compiler flags, headers, and a CMake project you can grow.",
      content: `C++ compiles to native code and aims for abstractions that cost nothing at runtime. The language is large; you can be productive with a small, modern subset.

## Compile a single file

~~~bash
g++ -std=c++20 -Wall -Wextra -O2 main.cpp -o app
./app
~~~

\`-std=c++20\` selects the standard. \`-Wall -Wextra\` are non-negotiable. Add \`-fsanitize=address,undefined\` in debug builds.

## Hello, world

~~~cpp
#include <iostream>
#include <string>

int main() {
    std::string name = "Ada";
    std::cout << "Hello, " << name << "\\n";
    return 0;
}
~~~

\`std::cout\` streams output; \`<<\` chains values. Use \`"\\n"\` rather than \`std::endl\` unless you actually need to flush.

## Headers and source files

~~~cpp
// greet.hpp
#pragma once
#include <string>
std::string greet(const std::string &name);

// greet.cpp
#include "greet.hpp"
std::string greet(const std::string &name) {
    return "Hello, " + name;
}
~~~

\`#pragma once\` replaces include guards in every modern compiler. Pass strings by \`const std::string &\` to avoid copying.

## CMake

One \`CMakeLists.txt\` gives you portable builds, IDE integration and dependency management:

~~~cmake
cmake_minimum_required(VERSION 3.20)
project(demo CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(app src/main.cpp src/greet.cpp)
target_compile_options(app PRIVATE -Wall -Wextra)
~~~

~~~bash
cmake -B build && cmake --build build && ./build/app
~~~

## Namespaces

~~~cpp
namespace billing {
    struct Invoice { int cents; };
}
billing::Invoice inv{4200};
~~~

Never write \`using namespace std;\` in a header — it leaks into every file that includes it.

> Prefer the standard library to hand-written loops. \`std::sort\`, \`std::find_if\` and \`std::string\` are faster and far less bug-prone than most code you would write to replace them.

## What to notice

- \`std::endl\` flushes the stream; use \`"\\n"\` unless flushing is intended.
- \`using namespace std;\` in a header leaks into every includer — never do it.
- Pass strings by \`const std::string &\` to avoid copying.

Build a two-file project with CMake and \`-Werror\`.

## Exercise

Split a working single-file program into a header, a source file and \`main.cpp\`, then build it with CMake and a \`-Werror\` flag.`,
    },
    {
      slug: "classes-and-raii",
      title: "Classes, const and RAII",
      minutes: 20,
      summary: "Constructors, destructors and deterministic resource cleanup.",
      content: `## A class with an invariant

~~~cpp
#include <stdexcept>

class Account {
public:
    explicit Account(long opening) : balance_(opening) {
        if (opening < 0) throw std::invalid_argument("negative");
    }

    void deposit(long cents) {
        if (cents <= 0) throw std::invalid_argument("must be positive");
        balance_ += cents;
    }

    long balance() const { return balance_; }

private:
    long balance_{0};
};
~~~

- \`explicit\` prevents accidental implicit conversions from \`long\`.
- Member initialiser lists set fields before the body runs.
- \`const\` on a method means it does not modify the object. Make it the default.

## RAII — the core idea

Resource Acquisition Is Initialisation: a resource lives exactly as long as its owner object. The destructor runs automatically when the object leaves scope, including during exceptions.

~~~cpp
class File {
public:
    explicit File(const std::string &path) : handle_(std::fopen(path.c_str(), "r")) {
        if (!handle_) throw std::runtime_error("cannot open " + path);
    }
    ~File() { if (handle_) std::fclose(handle_); }

    File(const File &) = delete;            // no copying a handle
    File &operator=(const File &) = delete;

    std::FILE *get() const { return handle_; }

private:
    std::FILE *handle_;
};
~~~

No \`close()\` call at every return, no leak on the error path. This is how all standard containers manage memory.

## Smart pointers

~~~cpp
#include <memory>

auto config = std::make_unique<Config>();   // single owner
auto shared = std::make_shared<Logger>();   // reference counted
~~~

- \`std::unique_ptr\` for ownership — the default choice.
- \`std::shared_ptr\` only when ownership is genuinely shared.
- \`std::weak_ptr\` to break cycles.
- Never \`new\`/\`delete\` by hand in application code.

Pass non-owning access as \`const T &\` or \`T *\`; pass ownership transfer as \`std::unique_ptr<T>\`.

## Rule of zero

If your class uses only members that manage themselves (\`std::string\`, \`std::vector\`, \`unique_ptr\`), write no destructor, copy constructor or assignment operator. The compiler generates correct ones.

> When you feel the urge to write a destructor, first ask whether a standard container or smart pointer can own the resource instead.

## What to notice

- RAII ties a resource's lifetime to its owner object; the destructor runs automatically, even on exceptions.
- \`explicit\` prevents implicit conversions from a single-argument constructor.
- Rule of zero: if members manage themselves, write no destructor, copy or assignment operator.

Wrap a \`FILE*\` in an RAII class and prove it closes on an exception.

## Exercise

Replace a raw-pointer linked list node with \`std::unique_ptr<Node>\` for the next pointer. Confirm the whole list frees itself when the head goes out of scope.`,
    },
    {
      slug: "stl",
      title: "STL containers and algorithms",
      minutes: 20,
      summary: "vector, map, algorithms and iteration that reads like intent.",
      content: `## Containers

| Container | Use when |
| --- | --- |
| \`std::vector<T>\` | default sequence — contiguous, cache friendly |
| \`std::array<T, N>\` | fixed size, stack allocated |
| \`std::map<K, V>\` | ordered keys, O(log n) |
| \`std::unordered_map<K, V>\` | hash lookup, average O(1) |
| \`std::set<T>\` | unique, ordered |
| \`std::deque<T>\` | push/pop at both ends |

~~~cpp
#include <vector>
#include <string>

std::vector<std::string> names{"Ada", "Grace"};
names.push_back("Linus");
for (const auto &name : names) {
    std::cout << name << "\\n";
}
~~~

Use \`const auto &\` in range-for to avoid copies. \`names.size()\` is \`size_t\`, so compare with \`size_t\`, not \`int\`.

## Maps

~~~cpp
#include <unordered_map>

std::unordered_map<std::string, int> counts;
for (const auto &word : words) {
    ++counts[word];         // inserts 0 if missing
}

if (auto it = counts.find("ada"); it != counts.end()) {
    std::cout << it->second;
}
~~~

\`operator[]\` inserts; \`find\` and \`contains\` do not. Use \`contains\` when you only need to test.

## Algorithms

~~~cpp
#include <algorithm>
#include <numeric>

std::sort(people.begin(), people.end(),
          [](const Person &a, const Person &b) { return a.age < b.age; });

auto adults = std::count_if(people.begin(), people.end(),
                            [](const Person &p) { return p.age >= 18; });

int total = std::accumulate(ages.begin(), ages.end(), 0);

auto it = std::find_if(people.begin(), people.end(),
                       [](const Person &p) { return p.name == "Ada"; });
~~~

Algorithms take iterators, so the same call works on vectors, arrays and deques. \`std::erase_if\` (C++20) removes matching elements safely.

## Views (C++20 ranges)

~~~cpp
#include <ranges>

auto adultNames = people
    | std::views::filter([](const Person &p) { return p.age >= 18; })
    | std::views::transform([](const Person &p) { return p.name; });
~~~

Views are lazy and do not allocate. Combine with \`std::ranges::sort\` for readable pipelines.

> Reserve capacity when you know the size: \`vec.reserve(n)\` avoids repeated reallocation. And never modify a container's size inside a range-for over it.

## What to notice

- \`operator[]\` inserts into a map; \`find\` and \`contains\` do not.
- Algorithms take iterators, so the same call works on vectors, arrays and deques.
- \`std::move\` is a cast that enables moving; it moves nothing by itself.

Count word frequency and print the top ten with \`std::sort\`.

## Exercise

Read lines from stdin, count word frequency in an \`unordered_map\`, then print the ten most common words using \`std::sort\` on a copied vector.`,
    },
    {
      slug: "modern-cpp",
      title: "Modern C++: lambdas, moves and templates",
      minutes: 20,
      summary: "The features that make contemporary C++ pleasant.",
      content: `## Lambdas

~~~cpp
auto add = [](int a, int b) { return a + b; };
int threshold = 10;
auto above = [threshold](int value) { return value > threshold; };
auto counter = [n = 0]() mutable { return ++n; };
~~~

The capture list controls what the lambda sees. \`[&]\` captures by reference (dangerous if the lambda outlives the scope), \`[=]\` by value, \`[x, &y]\` explicitly. Prefer explicit captures in anything stored or returned.

## Move semantics

Copying a large vector duplicates the buffer. Moving transfers it and leaves the source empty.

~~~cpp
std::vector<int> makeRange(int n) {
    std::vector<int> v;
    v.reserve(n);
    for (int i = 0; i < n; ++i) v.push_back(i);
    return v;   // moved or elided, no copy
}

std::vector<int> a = makeRange(1000);
std::vector<int> b = std::move(a);   // a is now empty
~~~

\`std::move\` is a cast that enables the move; it does not move anything by itself. Never use an object after moving from it, and do not \`return std::move(local)\` — that blocks elision.

## Templates

~~~cpp
template <typename T>
T clamp(T value, T low, T high) {
    if (value < low) return low;
    if (value > high) return high;
    return value;
}

template <typename T>
concept Numeric = std::is_arithmetic_v<T>;

template <Numeric T>
T average(const std::vector<T> &values) {
    return std::accumulate(values.begin(), values.end(), T{}) / values.size();
}
~~~

Concepts (C++20) give readable error messages and enforce requirements at the call site, replacing fragile SFINAE tricks.

## Optional and structured bindings

~~~cpp
#include <optional>

std::optional<User> findUser(int id);

if (auto user = findUser(7)) {
    std::cout << user->name;
}

auto [name, age] = person;
~~~

## Practical rules for a large codebase

- \`const\` everywhere it is true; \`constexpr\` for compile-time constants.
- Prefer value types and \`std::vector\` over pointer graphs.
- \`auto\` for iterators and long types, explicit types at API boundaries.
- \`nullptr\`, not \`NULL\` or \`0\`.
- \`enum class\`, \`override\`, \`[[nodiscard]]\` — let the compiler help.
- Write tests with Catch2 or GoogleTest; C++ has no safety net without them.

> Modern C++ is defined less by what you can do and more by what you refuse to write: no raw \`new\`, no manual \`delete\`, no C-style casts, no owning raw pointers.

## What to notice

- \`[&]\` captures by reference (dangerous if the lambda outlives its scope); prefer explicit captures.
- \`std::move\` enables the move; never use an object after moving from it; do not \`return std::move(local)\`.
- Concepts (C++20) give readable errors and enforce requirements at the call site.

Write one lambda with explicit captures and a move-aware function.

## Exercise

Write a generic \`groupBy\` template taking a range and a key function, returning \`std::map<Key, std::vector<Value>>\`. Constrain the key type with a concept.`,
    },
  ],
};
