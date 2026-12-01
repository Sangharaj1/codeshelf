import type { Course } from "@/lib/types";

export const go: Course = {
  slug: "go",
  title: "Go",
  glyph: "go",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "Small language, fast builds, built-in concurrency — the language of cloud infrastructure.",
  description:
    "Go trades features for clarity. One way to format, one obvious way to handle errors, and goroutines that make concurrency approachable. It powers Docker, Kubernetes and most modern backend services, and a full web service fits in a few hundred readable lines.",
  tags: ["backend", "concurrency", "cloud", "cli"],
  outcomes: [
    "Write, build and test idiomatic Go packages",
    "Model data with structs, methods and interfaces",
    "Handle errors explicitly and wrap them with context",
    "Run concurrent work with goroutines and channels",
  ],
  lessons: [
    {
      slug: "getting-started",
      title: "Getting started with Go",
      minutes: 13,
      summary: "Modules, packages, formatting and the standard toolchain.",
      content: `Go is compiled, statically typed and deliberately small. The entire language fits in a weekend; the standard library is the real surface area.

## Install and run

~~~bash
go version
mkdir hello && cd hello
go mod init example.com/hello
~~~

~~~go
// main.go
package main

import "fmt"

func main() {
	fmt.Println("Hello, Go")
}
~~~

~~~bash
go run .
go build -o hello .
./hello
~~~

## The toolchain

- \`go fmt ./...\` — canonical formatting. There is no style debate.
- \`go vet ./...\` — suspicious constructs.
- \`go test ./...\` — run tests.
- \`go mod tidy\` — add missing and remove unused dependencies.
- \`go doc fmt.Println\` — offline documentation.

## Packages

The \`package\` clause names the compilation unit. Directory equals package. Exported names start with a capital letter; everything else is package-private.

~~~go
package greet

import "strings"

// Hello returns a greeting for the given name.
func Hello(name string) string {
	if name == "" {
		name = "world"
	}
	return "Hello, " + strings.TrimSpace(name)
}
~~~

~~~go
package main

import (
	"fmt"
	"example.com/hello/greet"
)

func main() {
	fmt.Println(greet.Hello("Ada"))
}
~~~

## Variables and types

~~~go
var count int = 3
name := "Ada"          // short declaration, inferred string
var ready bool          // zero value false
scores := []int{90, 85}
~~~

Zero values matter: \`0\`, \`""\`, \`false\`, \`nil\`. Go never leaves a variable uninitialised.

> Go has one correct format and a linter for it. Do not fight the tooling; \`gofmt\` is the whole discussion.

## What to notice

- A directory *is* a package: the \`package\` clause names it, and only capitalised names are exported.
- \`name := "Ada"\` declares and infers a type; \`var ready bool\` declares with the zero value (\`false\`).
- \`gofmt\` settles formatting for everyone, so \`go fmt ./...\` should never change your file twice.

Run \`go vet ./...\` and \`go fmt ./...\`; both should print nothing when the module is clean.

## Exercise

Create a module with a \`greet\` package and a \`main\` that uses it. Run \`go vet\` and \`go fmt\` and confirm both are clean.`,
    },
    {
      slug: "structs-and-methods",
      title: "Structs, methods and slices",
      minutes: 19,
      summary: "Value types, pointer receivers and the collections you really use.",
      content: `## Structs

~~~go
type Account struct {
	Owner   string
	Balance int64 // cents
}

a := Account{Owner: "Ada", Balance: 4200}
a.Balance += 100
~~~

Structs are values: assigning copies them. To mutate through a function, pass a pointer.

## Methods and receivers

~~~go
func (a *Account) Deposit(cents int64) error {
	if cents <= 0 {
		return fmt.Errorf("deposit must be positive, got %d", cents)
	}
	a.Balance += cents
	return nil
}

func (a Account) String() string {
	return fmt.Sprintf("%s: %d cents", a.Owner, a.Balance)
}
~~~

Use a pointer receiver when the method mutates, or when the struct is large. Be consistent per type.

## Slices and maps

~~~go
numbers := []int{3, 1, 4}
numbers = append(numbers, 1)

for i, n := range numbers {
	fmt.Println(i, n)
}

totals := map[string]int{}
totals["ada"]++

value, ok := totals["grace"]
if !ok {
	fmt.Println("no entry")
}

delete(totals, "ada")
~~~

A slice is a view over an array: length plus capacity. \`append\` may reallocate, so always assign the result. A \`nil\` slice is usable (\`len 0\`, \`append\` works); a \`nil\` map is not writable — use \`make(map[string]int)\`.

## Constructors

Go has no constructors. Idiomatic pattern:

~~~go
func NewAccount(owner string, opening int64) (*Account, error) {
	if opening < 0 {
		return nil, errors.New("opening balance cannot be negative")
	}
	return &Account{Owner: owner, Balance: opening}, nil
}
~~~

## Composition, not inheritance

~~~go
type AuditLog struct{ entries []string }

type Service struct {
	*AuditLog     // embedded: methods promoted
	store  Store
}
~~~

Embedding gives you the behaviours you want without a class hierarchy.

> Return \`(value, error)\` from constructors that can fail. It makes the failure visible at every call site, which is exactly the point.

## What to notice

- Structs are values: assignment and argument passing copy them, so a mutating method needs a pointer receiver.
- \`append\` may reallocate, so always keep its return value; a \`nil\` slice is usable, a \`nil\` map is not.
- There are no constructors and no inheritance — a \`NewAccount\` function returning \`(*Account, error)\` and embedding do that work.

## Exercise

Build an \`IntStack\` with \`Push\`, \`Pop\` returning \`(int, bool)\`, and \`Len\`. Write table-driven tests for the empty case.`,
    },
    {
      slug: "interfaces-and-errors",
      title: "Interfaces and error handling",
      minutes: 18,
      summary: "Implicit interfaces and errors as values.",
      content: `## Interfaces are satisfied implicitly

A type implements an interface by having the methods — no declaration needed.

~~~go
type Notifier interface {
	Notify(message string) error
}

type Email struct{ to string }

func (e Email) Notify(message string) error {
	fmt.Println("email to", e.to, ":", message)
	return nil
}

func alert(n Notifier, message string) error {
	return n.Notify(message)
}
~~~

That is why test fakes need no ceremony:

~~~go
type fakeNotifier struct{ sent []string }

func (f *fakeNotifier) Notify(m string) error {
	f.sent = append(f.sent, m)
	return nil
}
~~~

> Define interfaces where they are consumed, not where the type lives. Small interfaces — one or two methods — compose best.

## Errors are values

~~~go
func readConfig(path string) ([]byte, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("read config %s: %w", path, err)
	}
	return data, nil
}
~~~

\`%w\` wraps the original error so callers can inspect it with \`errors.Is\` and \`errors.As\`.

~~~go
data, err := readConfig("app.json")
switch {
case err == nil:
	// success
case errors.Is(err, os.ErrNotExist):
	// missing file: use defaults
default:
	return fmt.Errorf("startup failed: %w", err)
}
~~~

## Custom error types

~~~go
type ValidationError struct {
	Field string
	Value any
}

func (e ValidationError) Error() string {
	return fmt.Sprintf("invalid %s: %v", e.Field, e.Value)
}
~~~

## Panic is not error handling

\`panic\` unwinds the stack and must be recovered at a boundary. Reserve it for programmer mistakes and impossible states. Expected failures — a missing file, a bad request, a timeout — are \`error\` values.

> Handle every error you receive. If you cannot handle it, wrap it with context and return it. \`_ = doSomething()\` is a bug report waiting to be filed.

## What to notice

- Interfaces are satisfied implicitly: \`Email\` implements \`Notifier\` just by having the method, with no declaration.
- \`%w\` in \`fmt.Errorf\` keeps the original error reachable through \`errors.Is\` and \`errors.As\`.
- \`panic\` is for impossible states; an expected failure such as a missing file is an \`error\` value.

If a function can fail, its second return value is the error — never drop it with \`_\`.

## Exercise

Write a config loader that returns defaults when the file is missing, wraps other I/O errors with the path, and fails with a typed \`ValidationError\` when a required field is empty.`,
    },
    {
      slug: "goroutines",
      title: "Goroutines and channels",
      minutes: 20,
      summary: "Cheap concurrency, and the patterns that keep it safe.",
      content: `A goroutine is a function running concurrently, scheduled by the Go runtime. They start at a few kilobytes, so thousands are normal.

~~~go
go sendEmail(user)   // runs concurrently
~~~

## WaitGroup

~~~go
var wg sync.WaitGroup
for _, url := range urls {
	wg.Add(1)
	go func(u string) {
		defer wg.Done()
		fetch(u)
	}(url)
}
wg.Wait()
~~~

Pass loop variables as parameters (or rely on Go 1.22+ per-iteration scope) — capturing the loop variable was the classic bug.

## Channels

~~~go
results := make(chan string, len(urls))
for _, u := range urls {
	go func(u string) { results <- u }(u)
}
for range urls {
	fmt.Println(<-results)
}
~~~

An unbuffered channel synchronises sender and receiver; a buffered channel decouples them up to capacity. Close a channel from the sender only, and never send on a closed channel.

## select

~~~go
select {
case msg := <-inbox:
	handle(msg)
case <-time.After(2 * time.Second):
	fmt.Println("timeout")
case <-ctx.Done():
	return ctx.Err()
}
~~~

\`select\` waits on several channel operations at once — this is how timeouts and cancellation compose.

## Context

\`context.Context\` carries cancellation and deadlines through a call graph:

~~~go
func handler(ctx context.Context) error {
	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return err
	}
	resp, err := http.DefaultClient.Do(req)
	...
}
~~~

Pass \`ctx\` as the first argument. Never store it in a struct.

## Race detector

~~~bash
go test -race ./...
~~~

Run it in CI. Data races are undefined behaviour with unpredictable symptoms; the detector finds them deterministically.

> Do not communicate by sharing memory; share memory by communicating. A channel that owns a piece of state removes the need for locks.

## What to notice

- Call \`wg.Add(1)\` before starting the goroutine, \`defer wg.Done()\` inside it, then \`wg.Wait()\`.
- An unbuffered channel synchronises sender and receiver; a buffered one decouples them up to its capacity; only the sender closes it.
- \`select\` is how cancellation composes: \`ctx.Done()\`, a timeout and a message channel can all be waited on at once.
- \`go test -race ./...\` finds races deterministically — keep it in CI.

## Exercise

Build a worker pool: \`N\` goroutines consume URLs from one channel, write results to another, and exit cleanly on cancellation. Verify with \`-race\`.`,
    },
  ],
};
