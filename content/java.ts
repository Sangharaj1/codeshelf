import type { Course } from "@/lib/types";

export const java: Course = {
  slug: "java",
  title: "Java",
  glyph: "java",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "Statically typed, object-oriented, and still the backbone of enterprise and Android backends.",
  description:
    "Java teaches structure: packages, classes, interfaces and explicit types. It runs on the JVM with a mature toolchain and predictable performance. This course covers the language you need for Spring services and Android development.",
  tags: ["jvm", "oop", "backend", "enterprise"],
  outcomes: [
    "Compile and run Java with the JDK and Maven",
    "Design small classes with encapsulation and interfaces",
    "Use collections, generics and streams idiomatically",
    "Handle exceptions and organise code into packages",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with the JDK",
      minutes: 13,
      summary: "Compile your first class and understand the JVM toolchain.",
      content: `Java source compiles to bytecode, which the Java Virtual Machine executes. The same \`.class\` file runs on Windows, macOS and Linux — that portability is why the language survived.

## Install

Install a JDK (Temurin, Microsoft OpenJDK or Oracle). Then:

~~~bash
java -version
javac -version
~~~

\`javac\` compiles, \`java\` runs. Maven or Gradle handle dependencies and builds later.

## Hello, world

~~~java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
    }
}
~~~

Save as \`Main.java\`, then:

~~~bash
javac Main.java
java Main
~~~

The filename must match the public class name. \`main\` is the entry point: \`public\` so the JVM can call it, \`static\` so no instance is needed, \`void\` because it returns nothing.

## A project with Maven

~~~bash
mvn archetype:generate -DgroupId=com.example -DartifactId=demo
cd demo && mvn package && java -jar target/demo-1.0.jar
~~~

Standard layout:

~~~
src/main/java       production code
src/main/resources  config files
src/test/java       tests
pom.xml             dependencies and build
~~~

## Packages and imports

~~~java
package com.example.billing;

import java.util.List;

public class Invoice {
    // ...
}
~~~

The package must match the directory path. Packages prevent name collisions and control visibility.

## Types you will meet constantly

- \`String\` — immutable text, compared with \`.equals()\`, never \`==\`.
- \`int\`, \`long\`, \`double\`, \`boolean\` — primitives, not objects.
- \`List<String>\`, \`Map<String, Integer>\` — collections with generics.
- \`Optional<T>\` — a value that may be absent.

## What to notice

- Java source compiles to bytecode; the JVM runs it on any OS — that portability is the point.
- The public class name must match the filename; \`main\` is \`public static void\`.
- Strings are compared with \`.equals()\`, never \`==\`.

Compile and run Hello World, then inspect the \`.class\` with \`javap\`.

## Exercise

Create \`Greeter.java\`, compile it with \`javac\` and run the class with \`java\`.

1. Rename the file to \`Hello.java\` without renaming the class. Read the compiler error and explain the rule it enforces.
2. Add a \`private static String greeting(String name)\` helper that returns \`"Hello, " + name\` and call it from \`main\`.
3. Run \`javap -c Greeter\` and find the \`invokestatic\` instruction that calls your helper. That is the bytecode the JVM actually executes.

> Java is verbose by design. The boilerplate pays for readability at scale and for tooling that can refactor safely across millions of lines.`,
    },
    {
      slug: "types-and-classes",
      title: "Types, classes and objects",
      minutes: 20,
      summary: "Encapsulation, constructors, records and interfaces.",
      content: `## Primitives and wrappers

~~~java
int count = 3;          // primitive
Integer boxed = 3;      // object, can be null
double price = 9.99;
boolean ready = false;
char letter = 'A';
~~~

The eight primitives are fast and cannot be null. Wrapper classes are needed inside collections.

## Classes

~~~java
public class Account {
    private final String owner;
    private long balanceCents;

    public Account(String owner, long openingCents) {
        if (openingCents < 0) {
            throw new IllegalArgumentException("negative opening balance");
        }
        this.owner = owner;
        this.balanceCents = openingCents;
    }

    public long getBalanceCents() {
        return balanceCents;
    }

    public void deposit(long cents) {
        if (cents <= 0) throw new IllegalArgumentException("must be positive");
        balanceCents += cents;
    }
}
~~~

Fields are \`private\`; behaviour is public. That is encapsulation: the object protects its own invariants instead of trusting every caller.

## Records

For plain data carriers, a record generates the constructor, getters, \`equals\`, \`hashCode\` and \`toString\`:

~~~java
public record Point(int x, int y) {
    public Point {
        if (x < 0 || y < 0) throw new IllegalArgumentException("negative");
    }
}

Point p = new Point(3, 4);
p.x(); // 3
~~~

Records are immutable. Use them for DTOs, results and small value types.

## Interfaces and polymorphism

~~~java
public interface PaymentMethod {
    void charge(long cents);
    String label();
}

public class Card implements PaymentMethod {
    public void charge(long cents) { /* ... */ }
    public String label() { return "card"; }
}
~~~

Code against the interface, not the implementation. This is what lets you swap a real payment provider for a fake in tests.

## Inheritance

Classes extend one parent; interfaces can be implemented many times. Prefer composition — holding an object — over deep hierarchies. \`final\` prevents subclassing, \`abstract\` marks an incomplete base class.

> If two classes share behaviour, extract an interface or a collaborator. Three-level inheritance trees are where Java codebases go to die.

## What to notice

- Primitives are fast and cannot be null; wrappers are needed inside collections.
- Records generate constructor, getters, \`equals\`, \`hashCode\` and \`toString\`, and are immutable.
- Code against interfaces, not implementations, so you can swap real dependencies for fakes in tests.

Write a record with a validation compact constructor.

## Exercise

Write an immutable \`Money\` record with currency and cents, plus \`plus(Money other)\` that rejects mismatched currencies.`,
    },
    {
      slug: "collections-and-streams",
      title: "Collections, generics and streams",
      minutes: 20,
      summary: "The standard library tools that replace hand-written loops.",
      content: `## The collection interfaces

- \`List<T>\` — ordered, allows duplicates: \`ArrayList\`, \`LinkedList\`
- \`Set<T>\` — unique elements: \`HashSet\`, \`TreeSet\`
- \`Map<K, V>\` — key to value: \`HashMap\`, \`TreeMap\`
- \`Deque<T>\` — queue and stack: \`ArrayDeque\`

~~~java
List<String> names = new ArrayList<>();
names.add("Ada");
names.add("Grace");
names.add("Ada");

Set<String> unique = new HashSet<>(names);        // [Ada, Grace]
Map<String, Integer> ages = new HashMap<>();
ages.put("Ada", 36);
ages.getOrDefault("Grace", 0);                     // 0
ages.containsKey("Ada");                           // true

for (Map.Entry<String, Integer> e : ages.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
}
~~~

## Generics

~~~java
public class Box<T> {
    private T value;
    public void set(T value) { this.value = value; }
    public T get() { return value; }
}
~~~

Bounded types: \`<T extends Comparable<T>>\`. Generics are erased at runtime, so you cannot do \`new T[]\` or \`instanceof List<String>\`.

## Streams

A stream pipeline reads as a description of the data transformation:

~~~java
record Person(String name, int age) {}

List<Person> people = List.of(
    new Person("Ada", 36),
    new Person("Grace", 45),
    new Person("Linus", 25)
);

List<String> adults = people.stream()
    .filter(p -> p.age() >= 30)
    .sorted(Comparator.comparing(Person::name))
    .map(Person::name)
    .toList();

int totalAge = people.stream().mapToInt(Person::age).sum();
Map<Integer, List<Person>> byAge = people.stream()
    .collect(Collectors.groupingBy(Person::age));
~~~

Streams are lazy until a terminal operation (\`toList\`, \`sum\`, \`collect\`, \`forEach\`). They do not replace loops for mutation or early exit — a plain loop is clearer when you need side effects.

## Choosing

| Need | Use |
| --- | --- |
| Index access, append | \`ArrayList\` |
| Fast membership | \`HashSet\` |
| Key lookup | \`HashMap\` |
| Sorted keys | \`TreeMap\` |

> \`equals\` and \`hashCode\` must agree. If you override one, override both — otherwise keys vanish from \`HashMap\`.

## What to notice

- Generics are erased at runtime, so you cannot do \`new T[]\` or \`instanceof List<String>\`.
- Streams are lazy until a terminal operation (\`toList\`, \`sum\`, \`collect\`, \`forEach\`).
- \`equals\` and \`hashCode\` must agree; override both or keys vanish from \`HashMap\`.

Group a list by a field using \`Collectors.groupingBy\`.

## Exercise

Group a list of invoices by customer, sum each group with streams, and return the top three customers by total.`,
    },
    {
      slug: "exceptions-and-project",
      title: "Exceptions and project structure",
      minutes: 16,
      summary: "Failure handling, checked exceptions and a clean package layout.",
      content: `## Two families of exceptions

- **Checked** — extends \`Exception\`: the compiler forces you to catch or declare it (\`IOException\`).
- **Unchecked** — extends \`RuntimeException\`: programming errors (\`NullPointerException\`, \`IllegalArgumentException\`).

~~~java
try {
    String text = Files.readString(Path.of("data.txt"));
    System.out.println(text.length());
} catch (NoSuchFileException err) {
    System.err.println("missing file: " + err.getFileName());
} catch (IOException err) {
    throw new UncheckedIOException(err);
} finally {
    // always runs
}
~~~

Catch specific types, most specific first. Never swallow an exception with an empty catch block.

## try-with-resources

Anything implementing \`AutoCloseable\` is closed automatically, even on failure:

~~~java
try (var reader = Files.newBufferedReader(Path.of("data.csv"))) {
    String line;
    while ((line = reader.readLine()) != null) {
        process(line);
    }
}
~~~

Use this for every file, socket or database connection.

## Custom exceptions

~~~java
public class InsufficientFunds extends RuntimeException {
    public InsufficientFunds(long requested) {
        super("insufficient funds: requested " + requested);
    }
}
~~~

Include the data needed to diagnose the failure in the message. A stack trace without context is not an error report.

## A sane package layout

~~~
com.example.shop
├── api/          controllers, request/response types
├── domain/       entities and business rules
├── service/      orchestration
└── repo/         database access
~~~

Dependencies should point inward: \`api\` may use \`service\`, \`service\` may use \`domain\` and \`repo\`, and \`domain\` should depend on nothing.

## Practical habits

- Validate arguments at the boundary and throw early.
- Log with a logger, not \`System.out\`, and include identifiers.
- Do not use exceptions for ordinary control flow.
- Test failure paths as seriously as success paths.

> Java forces you to declare failure. That friction is the feature: callers know what can go wrong, and the compiler checks that they thought about it.

## What to notice

- Checked exceptions force callers to handle or declare failure; unchecked are programming errors.
- \`try\`-with-resources closes \`AutoCloseable\` objects even on failure — use it for every resource.
- Never swallow an exception with an empty catch block.

Wrap an \`IOException\` and include the path in the message.

## Exercise

Implement \`readNumbers(Path)\` that parses one integer per line, skips blanks, wraps \`IOException\` in an unchecked exception with the path, and throws a custom exception naming the bad line number.`,
    },
  ],
};
