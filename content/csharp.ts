import type { Course } from "@/lib/types";

export const csharp: Course = {
  slug: "csharp",
  title: "C#",
  glyph: "c#",
  category: "Programming Languages",
  level: "Beginner",
  blurb:
    "A modern, garbage-collected language for .NET services, desktop apps and Unity games.",
  description:
    "C# combines a strong type system with excellent tooling, LINQ, async/await and a large standard library. It is the language of .NET — web APIs with ASP.NET Core, Windows applications, and a huge share of game development in Unity.",
  tags: [".net", "backend", "linq", "unity"],
  outcomes: [
    "Create and run a .NET project with the dotnet CLI",
    "Model data with classes, records, properties and interfaces",
    "Query collections with LINQ instead of manual loops",
    "Write asynchronous code with async and await",
  ],
  lessons: [
    {
      slug: "dotnet-setup",
      title: "Getting started with .NET",
      minutes: 13,
      summary: "The SDK, the CLI, and your first console application.",
      content: `C# runs on .NET, a cross-platform runtime with a garbage collector and a just-in-time compiler. The SDK includes the compiler (\`csc\`), the runtime, and the \`dotnet\` CLI.

~~~bash
dotnet --version
dotnet new console -o hello
cd hello
dotnet run
~~~

\`Program.cs\` for a new project uses top-level statements:

~~~csharp
Console.WriteLine("Hello, .NET");
~~~

For a traditional entry point:

~~~csharp
namespace Hello;

public static class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("Hello, .NET");
    }
}
~~~

## Project types

~~~bash
dotnet new console        # command-line app
dotnet new webapi         # ASP.NET Core HTTP API
dotnet new xunit          # test project
dotnet new blazor         # interactive web UI
~~~

\`dotnet run\` builds and executes. \`dotnet build\` compiles. \`dotnet test\` runs the test suite. \`dotnet publish -c Release\` produces deployable output.

## Dependencies

NuGet is the package manager:

~~~bash
dotnet add package Serilog
dotnet add reference ../MyLibrary/MyLibrary.csproj
~~~

Every project has a \`.csproj\` file listing target framework and dependencies.

~~~xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>
~~~

## Nullable reference types

~~~xml
<Nullable>enable</Nullable>
~~~

With this on, \`string\` means "never null" and \`string?\` means "may be null" — and the compiler warns when you dereference a maybe-null value. Leave it enabled.

> Keep one solution with many small projects: a web project, a class library for domain logic, and a test project. That structure makes the code testable and the boundaries visible.

## What to notice

- \`<Nullable>enable</Nullable>\` makes \`string\` non-null and \`string?\` maybe-null; leave it on.
- \`dotnet run\` builds and runs; \`dotnet publish -c Release\` produces deployable output.
- One solution with small projects (web, class library, tests) keeps boundaries visible.

Create a console app and a referenced class library, then publish a Release build.

## Exercise

Create a console project with \`Nullable\` and \`ImplicitUsings\` enabled, add a class library referenced from it, and print a value produced by the library.`,
    },
    {
      slug: "classes-and-records",
      title: "Classes, records and interfaces",
      minutes: 19,
      summary: "Objects with properties, value equality, and contracts.",
      content: `## Properties

~~~csharp
public class Account
{
    public string Owner { get; }
    public decimal Balance { get; private set; }

    public Account(string owner, decimal opening)
    {
        if (opening < 0) throw new ArgumentOutOfRangeException(nameof(opening));
        Owner = owner;
        Balance = opening;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentException("must be positive", nameof(amount));
        Balance += amount;
    }
}
~~~

\`{ get; private set; }\` allows public reading and internal writing. Use \`decimal\` for money — \`double\` rounds badly.

## Records

A record gives value equality, a good \`ToString\`, and \`with\`-expressions:

~~~csharp
public record Person(string Name, int Age);

var ada = new Person("Ada", 36);
var older = ada with { Age = 37 };
Console.WriteLine(ada == older);   // False, different values

public record Money(decimal Amount, string Currency)
{
    public Money Add(Money other) =>
        Currency == other.Currency
            ? this with { Amount = Amount + other.Amount }
            : throw new InvalidOperationException("currency mismatch");
}
~~~

Records are the right default for DTOs, events and results. Use classes when identity and mutation matter.

## Interfaces

~~~csharp
public interface IPaymentMethod
{
    string Label { get; }
    Task<bool> ChargeAsync(decimal amount);
}

public class CardPayment : IPaymentMethod
{
    public string Label => "card";
    public Task<bool> ChargeAsync(decimal amount) => Task.FromResult(true);
}
~~~

Depend on \`IPaymentMethod\` in your services and inject the implementation — that is how ASP.NET Core dependency injection and test doubles work.

## Structs

Value types, copied on assignment, good for tiny immutable data. Keep them small (under ~16 bytes is the rule of thumb) and immutable.

## Nullable and pattern matching

~~~csharp
string? nickname = null;
int length = nickname?.Length ?? 0;

if (account is { Balance: > 1000 })
{
    Console.WriteLine("premium");
}
~~~

## Collections

~~~csharp
var names = new List<string> { "Ada", "Grace" };
var ages = new Dictionary<string, int> { ["Ada"] = 36 };
var unique = new HashSet<string>(names);
~~~

> Prefer \`record\` for data, \`class\` for behaviour with identity, \`interface\` for contracts you will swap or mock.

## What to notice

- Use \`decimal\` for money (\`double\` rounds badly) and \`string?\` for maybe-null values.
- Records give value equality, \`ToString\` and \`with\`-expressions; use them for data, classes for identity.
- Property initialisers and pattern matching (\`is { Balance: > 1000 }\`) keep validation at the boundary.

Implement a record with a \`with\`-expression and a class with a private-set property.

## Exercise

Create a \`Payment\` interface with two implementations, a \`record\` for the charge result, and a service that returns a different message per implementation using pattern matching.`,
    },
    {
      slug: "linq",
      title: "LINQ and collections",
      minutes: 18,
      summary: "Query data in C# with methods that read like SQL.",
      content: `LINQ is a set of extension methods on any \`IEnumerable<T>\`. It composes transformations without intermediate loops.

~~~csharp
var people = new[]
{
    new Person("Ada", 36),
    new Person("Grace", 45),
    new Person("Linus", 25),
};

var adults = people
    .Where(p => p.Age >= 30)
    .OrderBy(p => p.Name)
    .Select(p => p.Name)
    .ToList();

var total = people.Sum(p => p.Age);
var oldest = people.MaxBy(p => p.Age);
var byFirstLetter = people.GroupBy(p => p.Name[0]);
~~~

## Deferred execution

LINQ queries do not run until something enumerates them. That is efficient (one pass) and occasionally surprising (the query re-runs each enumeration).

~~~csharp
var query = people.Where(p => p.Age > 30);  // nothing happens yet
var list = query.ToList();                   // now it executes
~~~

Materialise with \`ToList\`, \`ToArray\`, \`Count()\` or \`First()\` when you need a snapshot.

## Joins and grouping

~~~csharp
var orders = new[] { new Order("Ada", 42m), new Order("Ada", 8m) };

var spend =
    from person in people
    join order in orders on person.Name equals order.Customer
    group order by person.Name into g
    select new { Customer = g.Key, Total = g.Sum(o => o.Amount) };
~~~

Query syntax and method syntax compile to the same thing. Use whichever reads better.

## Common methods

- \`Any()\` / \`All()\` — predicates
- \`FirstOrDefault()\` / \`SingleOrDefault()\` — safe lookups
- \`Distinct()\`, \`Skip(n)\`, \`Take(n)\` — paging
- \`SelectMany()\` — flatten nested collections
- \`Aggregate()\` — fold
- \`Chunk(n)\` — batch

## Pitfalls

- \`First()\` throws on empty; \`FirstOrDefault()\` returns \`default\` (often \`null\`).
- \`Count() == 0\` is \`!Any()\` done slowly.
- Sorting is stable, but \`OrderBy\` allocates — do it once, not per item.
- Against a database (EF Core), LINQ becomes SQL: keep predicates translatable and inspect the generated query.

> LINQ rewards naming. \`people.Where(p => p.Age >= 18).Select(p => p.Email)\` is documentation; a nested loop with three booleans is not.

## What to notice

- LINQ queries are deferred until enumerated; materialise with \`ToList\`, \`ToArray\`, \`Count\` or \`First\`.
- \`First()\` throws on empty; \`FirstOrDefault()\` returns \`default\` (often \`null\`).
- Against a database (EF Core), LINQ becomes SQL — keep predicates translatable.

Write one pipeline that filters, projects and materialises, then inspect its execution.

## Exercise

Given a list of orders with customer, amount and date, produce the monthly revenue per customer for the last 90 days, sorted descending, using one LINQ pipeline.`,
    },
    {
      slug: "async-await",
      title: "Async, await and error handling",
      minutes: 17,
      summary: "Non-blocking I/O, exceptions and the .NET service shape.",
      content: `## async and await

\`async\` marks a method that can pause; \`await\` yields the thread while waiting for I/O. In server applications this lets one thread serve many requests.

~~~csharp
public async Task<string> FetchTitleAsync(HttpClient http, string url)
{
    using var response = await http.GetAsync(url);
    response.EnsureSuccessStatusCode();
    var html = await response.Content.ReadAsStringAsync();
    return ExtractTitle(html);
}
~~~

Return \`Task\` for no value, \`Task<T>\` for a value. Avoid \`async void\` except in event handlers — the caller cannot await or catch it.

## Run in parallel

~~~csharp
var userTask = client.GetUserAsync(id);
var postsTask = client.GetPostsAsync(id);
await Task.WhenAll(userTask, postsTask);

var user = await userTask;
var posts = await postsTask;
~~~

\`Task.WhenAll\` lets independent I/O overlap. \`Task.WhenAny\` is for racing, including timeouts.

## Exceptions

~~~csharp
try
{
    var data = await LoadAsync(path);
    return data;
}
catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
{
    return null;   // expected absence
}
catch (IOException ex)
{
    logger.LogError(ex, "failed reading {Path}", path);
    throw;         // preserve the stack trace
}
~~~

- \`throw;\` not \`throw ex;\` — the latter resets the stack trace.
- Exception filters (\`when\`) keep unrelated failures visible.
- Never catch \`Exception\` at a level that cannot handle it; let the framework log and return 500.

## Async in ASP.NET Core

~~~csharp
app.MapGet("/users/{id:int}", async (int id, IUserService users) =>
{
    var user = await users.FindAsync(id);
    return user is null ? Results.NotFound() : Results.Ok(user);
});
~~~

Await all the way down. Blocking with \`.Result\` or \`.Wait()\` in a request thread is the classic deadlock.

## Background work

Do not run long tasks inside a request. Use \`IHostedService\`, a queue (\`Channel<T>\`), or a job library such as Hangfire. Every async operation needs a cancellation token:

~~~csharp
public async Task ProcessAsync(CancellationToken ct)
{
    await foreach (var item in stream.ReadAllAsync(ct))
    {
        await HandleAsync(item, ct);
    }
}
~~~

> If a method does I/O, make it async and propagate \`CancellationToken\`. This is the single highest-value habit in .NET server code.

## What to notice

- \`async void\` only in event handlers; otherwise the caller cannot await or catch.
- \`throw;\` preserves the stack trace; \`throw ex;\` resets it.
- Blocking with \`.Result\` or \`.Wait()\` in a request thread is the classic deadlock.

Fetch three URLs concurrently with \`Task.WhenAll\` and a cancellation token.

## Exercise

Write an async method that fetches three URLs concurrently with \`Task.WhenAll\`, cancels after five seconds, and returns the titles it managed to fetch without throwing.`,
    },
  ],
};
