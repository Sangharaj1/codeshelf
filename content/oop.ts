import type { Course } from "@/lib/types";

export const oop: Course = {
  slug: "oop",
  title: "OOP Concepts",
  glyph: "obj",
  category: "Computer Science",
  level: "Beginner",
  blurb:
    "Classes, encapsulation, polymorphism and SOLID — the vocabulary interviewers expect.",
  description:
    "Object-oriented design explained without loyalty to one language. Classes and objects, invariants and encapsulation, inheritance versus composition, polymorphism and the SOLID principles that keep a codebase changeable.",
  tags: ["oop", "design", "interview", "architecture"],
  outcomes: [
    "Explain classes, objects and constructors, and write a class with a valid initial state",
    "Protect invariants with encapsulation and prefer immutable value objects",
    "Use interfaces and polymorphism instead of type-checking branches",
    "Choose composition over inheritance and apply the SOLID principles where they help",
  ],
  lessons: [
    {
      slug: "classes-and-objects",
      title: "Classes, objects and state",
      minutes: 15,
      summary: "What a class actually is, and why constructors matter.",
      content: `A **class** is a definition: the data an object holds and the operations it supports. An **object** is one instance with its own copy of that data.

~~~python
class BankAccount:
    def __init__(self, owner: str, balance_cents: int = 0):
        if balance_cents < 0:
            raise ValueError("balance cannot start negative")
        self.owner = owner
        self._balance_cents = balance_cents

    def deposit(self, cents: int) -> None:
        if cents <= 0:
            raise ValueError("deposit must be positive")
        self._balance_cents += cents

    @property
    def balance(self) -> float:
        return self._balance_cents / 100

alice = BankAccount("Alice", 5000)
alice.deposit(250)
print(alice.balance)        # 52.5
~~~

An object's **state** is its fields; its **behaviour** is its methods. The point of putting them together is that behaviour can guarantee the state stays valid.

## Constructors

A constructor must leave the object usable. If an object can exist in a broken state, every method needs defensive checks forever.

~~~python
# fragile: two steps, and step one can be forgotten
account = BankAccount.__new__(BankAccount)
account._balance_cents = -1
~~~

Languages differ in spelling — \`__init__\`, \`constructor\`, \`new\` — but not in the rule: **make invalid states unrepresentable**. Validate in the constructor, and prefer required arguments over optional ones people forget to set.

## Instance versus class members

~~~python
class Counter:
    created = 0                    # class attribute, shared

    def __init__(self) -> None:
        Counter.created += 1

a, b = Counter(), Counter()
print(Counter.created)             # 2
~~~

Class attributes hold constants and shared configuration. Mutable class attributes are a classic bug: \`items = []\` on the class is shared by every instance.

## Methods that do not touch state

A static method is a function that happens to live in the class; a class method receives the class. Use them when the operation belongs to the concept but needs no instance:

~~~python
class Temperature:
    def __init__(self, celsius: float) -> None:
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f: float) -> "Temperature":
        return cls((f - 32) * 5 / 9)

    def __str__(self) -> str:
        return f"{self.celsius:.1f}C"

print(Temperature.from_fahrenheit(212))   # 100.0C
~~~

## Object identity versus equality

Two objects can be equal without being the same object. \`is\` compares identity, \`==\` compares value — and \`==\` only means what you define it to mean. In Python, implementing \`__eq__\` without \`__hash__\` makes the object unhashable, which is why value objects usually define both or neither.

> If a class has no behaviour — only public fields and getters — it is a data record. That is fine; do not dress it up as a service.

## What to notice

- A constructor that leaves the object valid is what spares every method a defensive check forever.
- A mutable class attribute is shared by every instance, so \`items = []\` on the class is a bug rather than a default.
- \`is\` compares identity and \`==\` compares value, and defining \`__eq__\` without \`__hash__\` makes a Python object unhashable.
- A class with no behaviour is a data record — perfectly fine, but do not dress it up as a service.

## Exercise

Write a \`Rectangle\` class with width and height, a constructor that rejects non-positive values, methods for area and perimeter, and a class method \`square(size)\`. Then add a \`__eq__\` so two rectangles with the same dimensions compare equal, and explain why the class should or should not be immutable.`,
    },
    {
      slug: "encapsulation-and-invariants",
      title: "Encapsulation and invariants",
      minutes: 16,
      summary: "Hiding state so rules cannot be broken from outside.",
      content: `**Encapsulation** means exposing behaviour, not data. The class decides which states are reachable, so every method can assume its own rules hold.

## The invariant

An invariant is a statement that is always true of a valid object: an order's total equals the sum of its lines, a date range's start is before its end, a bank balance is never negative.

~~~python
class DateRange:
    def __init__(self, start, end):
        if start > end:
            raise ValueError("start must be on or before end")
        self._start, self._end = start, end

    @property
    def start(self):
        return self._start

    @property
    def end(self):
        return self._end
~~~

There is no setter. If a range needs to change, the caller asks for a new one:

~~~python
extended = DateRange(r.start, later_end)
~~~

## Getters and setters are not encapsulation

A private field with a public getter and setter that copies values in and out is a public field with extra steps. Encapsulation shows up when the setter *enforces* something:

~~~python
class Temperature:
    def __init__(self):
        self._celsius = 0.0

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value
~~~

## Tell, don't ask

Instead of pulling data out, deciding, and pushing it back:

~~~python
# asking
if account.balance >= amount:
    account.balance -= amount

# telling
account.withdraw(amount)      # raises InsufficientFunds
~~~

The second version keeps the rule in one place, so no caller can forget the check or race past it.

## Immutability

The strongest encapsulation is an object that cannot change:

~~~python
from dataclasses import dataclass

@dataclass(frozen=True)
class Money:
    cents: int
    currency: str

    def __post_init__(self):
        if self.cents < 0:
            raise ValueError("negative money")

    def plus(self, other: "Money") -> "Money":
        if other.currency != self.currency:
            raise ValueError("currency mismatch")
        return Money(self.cents + other.cents, self.currency)

price = Money(1999, "USD")
total = price.plus(Money(500, "USD"))
~~~

Frozen value objects are safe to share between threads, safe as dictionary keys, and impossible to mutate by accident. Reach for them for identifiers, money, ranges, quantities and anything else with rules.

## Language differences

Java, C# and C++ have real access modifiers (\`private\`, \`protected\`). Python uses naming conventions and name mangling — it is a social contract, not a lock. TypeScript's \`private\` is compile-time only. In every language the design rule is the same: keep the state private, expose the smallest useful surface.

> Every public field is a promise that no rule will ever need to apply to it. Make few promises.

## What to notice

- Encapsulation exposes behaviour rather than data, so a private field with a plain getter and setter is a public field with extra steps.
- A property with no setter is the cheapest invariant: the value changes only by constructing a new valid object.
- "Tell, don't ask" keeps the rule inside \`withdraw\`, where no caller can forget the check.
- A frozen value object is safe to share, usable as a dictionary key, and impossible to mutate by accident.

## Exercise

Model a \`ShoppingCart\` that holds line items with a product id, unit price and quantity. The cart's total must always equal the sum of the lines, quantities must be positive, and adding the same product twice must merge the quantities. Keep the fields private, expose a read-only view of the items, and explain which invariant each method protects.`,
    },
    {
      slug: "inheritance-and-polymorphism",
      title: "Inheritance, interfaces and polymorphism",
      minutes: 17,
      summary: "Subtyping, overriding and dispatch — and when it goes wrong.",
      content: `Inheritance expresses an **is-a** relationship: a \`SavingsAccount\` is a \`BankAccount\`. Polymorphism means calling the same method on different types and getting the right behaviour for each.

~~~python
class Shape:
    def area(self) -> float:
        raise NotImplementedError

class Circle(Shape):
    def __init__(self, r: float):
        self.r = r
    def area(self) -> float:
        return 3.14159 * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w: float, h: float):
        self.w, self.h = w, h
    def area(self) -> float:
        return self.w * self.h

shapes = [Circle(1), Rectangle(2, 3)]
print(sum(s.area() for s in shapes))   # 9.14159
~~~

The loop never asks what type each shape is. That is the whole value: new shapes do not require editing the loop.

## Dynamic dispatch

The method is chosen at runtime from the object's actual class. In Java and C# that is the default for instance methods; in C++ you must mark the method \`virtual\`. In Python every method is looked up on the instance's type.

## Overriding, overloading, shadowing

- **Override** — a subclass replaces behaviour with a compatible signature. The contract must still hold: a subclass may accept more and return less, never the reverse (Liskov substitution).
- **Overload** — same name, different parameter types, resolved at compile time. Python has no overloading; use default arguments or \`*args\`.
- **Shadow** — a subclass field hides a parent field of the same name. Almost always a bug.

## Abstract classes versus interfaces

An abstract class shares implementation and declares required methods; an interface declares a contract with no state.

~~~java
interface Payable {
    long amountCents();
}

class Invoice implements Payable {
    private final long total;
    Invoice(long total) { this.total = total; }
    public long amountCents() { return total; }
}
~~~

Java and C# allow default methods on interfaces now, but the distinction still guides design: use an interface when unrelated types must satisfy a contract (a \`Payable\` invoice and subscription); use an abstract class when subclasses genuinely share code and identity.

## Where inheritance breaks

The fragile base class problem: a subclass depends on the parent's implementation details, and a change in the parent silently breaks children. Deep hierarchies (five levels) make behaviour impossible to trace.

The classic bad example is \`Square extends Rectangle\`: a square that overrides the width setter to also set height violates Rectangle's contract, because \`setWidth(5); setHeight(4); area()\` no longer equals 20. The is-a test failed at the level of *behaviour*, not vocabulary.

> Prefer programming to an interface: depend on what an object can do, not on which class it is.

## What to notice

- The loop over shapes never asks what type each one is, which is exactly why a new shape needs no edit there.
- An override must keep the contract: accept more and return less, never the reverse.
- Python has no overloading — default arguments or \`*args\` do the job a Java overload would.
- \`Square extends Rectangle\` fails the is-a test at the level of behaviour, not vocabulary, because the setters break the parent's contract.

## Exercise

Design a payment system with a \`PaymentMethod\` interface exposing \`pay(amount_cents) -> Receipt\`, and three implementations: card, bank transfer and wallet. Write a checkout function that accepts any payment method and never checks its type. Then explain why adding a fourth method later should not require editing checkout.`,
    },
    {
      slug: "composition-and-solid",
      title: "Composition, SOLID and dependency injection",
      minutes: 18,
      summary: "Design principles that survive contact with a real codebase.",
      content: `## Composition over inheritance

Instead of subclassing to reuse behaviour, hold an object that provides it:

~~~python
class Logger:
    def log(self, message: str) -> None:
        print(f"[log] {message}")

class OrderService:
    def __init__(self, logger: Logger):
        self.logger = logger

    def place(self, order_id: str) -> None:
        self.logger.log(f"order {order_id} placed")
~~~

\`OrderService\` is not a kind of logger; it *has* one. It is testable — pass a fake logger — and the behaviour can be swapped without touching a class hierarchy.

## SOLID, one line each

- **S**ingle responsibility — a class has one reason to change. A class that parses, validates and emails is three classes wearing a coat.
- **O**pen/closed — add behaviour by adding code, not by editing working code. Interfaces and strategy objects make this real.
- **L**iskov substitution — a subtype must be usable anywhere the parent is, without surprises.
- **I**nterface segregation — many small interfaces beat one fat one; nobody should implement methods they do not use.
- **D**ependency inversion — depend on abstractions, not concrete implementations. High-level policy should not import a database driver.

## Dependency injection

Pass collaborators in instead of constructing them inside:

~~~python
class ReportService:
    def __init__(self, repo, clock):
        self.repo, self.clock = repo, clock

    def weekly(self):
        since = self.clock.today() - timedelta(days=7)
        return self.repo.since(since)
~~~

The class no longer knows how to build a database connection or read the system clock. Tests pass a stub repository and a fixed clock, and the test becomes deterministic.

DI does not require a framework. Constructor parameters are enough; a container is an optimisation for large graphs, not a design requirement.

## The opposite failure: abstraction for its own sake

Every interface is a cost: another file, another indirection, another thing to name. Create one when there is a second implementation (a real one and a test double count) or when the boundary protects policy from infrastructure. A single implementation with no tests is a wrapper.

## A practical review checklist

1. Can I describe this class's job in one sentence without "and"?
2. Does it construct its own dependencies? Inject them.
3. Are the fields private and the invariants enforced?
4. Would a new requirement mean editing this class, or adding another?
5. Is the inheritance real is-a, or just shared code?

> Design patterns are names for solutions that already worked. Learn the problem first; the pattern is a consequence, not a goal.

## What to notice

- \`OrderService\` has a logger instead of being one, which is what lets a test pass a fake and swap behaviour without a hierarchy.
- SOLID in one line each: one reason to change, extend without editing, a subtype must substitute, small interfaces, depend on abstractions.
- Constructor parameters are dependency injection; a container is an optimisation for large graphs, not a design requirement.
- Every interface costs a file and an indirection, so introduce one when a second implementation exists or a boundary protects policy from infrastructure.

## Exercise

Refactor a \`UserSignup\` class that validates input, hashes the password, writes to the database and sends a welcome email into separate collaborators. Show the constructor injection, describe one interface you introduced and why, and explain how the refactor makes the signup flow testable without a database or an SMTP server.`,
    },
  ],
};
