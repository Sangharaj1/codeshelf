import type { Course } from "@/lib/types";

export const c: Course = {
  slug: "c",
  title: "C",
  glyph: "c",
  category: "Programming Languages",
  level: "Intermediate",
  blurb:
    "The systems language behind operating systems, databases and every other runtime.",
  description:
    "C gives you direct control over memory and no safety net. That makes it the clearest way to understand what higher-level languages are doing, and it remains essential for embedded work, kernels and performance-critical libraries.",
  tags: ["systems", "memory", "embedded", "low-level"],
  outcomes: [
    "Compile C with gcc or clang and understand the build steps",
    "Use pointers, arrays and strings without undefined behaviour",
    "Allocate and free memory deliberately with malloc and free",
    "Structure a program across headers, source files and structs",
  ],
  lessons: [
    {
      slug: "compilation",
      title: "Compiling C",
      minutes: 13,
      summary: "What actually happens between source and executable.",
      content: `C is compiled ahead of time to native machine code. No virtual machine, no garbage collector — the binary talks to the operating system directly.

## Toolchain

~~~bash
gcc --version        # or: clang --version
gcc -Wall -Wextra -std=c17 hello.c -o hello
./hello
~~~

\`-Wall -Wextra\` enable warnings that catch real bugs. Treat warnings as errors while learning: \`-Werror\`.

## The four stages

1. **Preprocess** — expand \`#include\` and macros.
2. **Compile** — translate C to assembly for the target architecture.
3. **Assemble** — assembly to object code (\`.o\`).
4. **Link** — join object files and libraries into an executable.

You can inspect each stage: \`gcc -E\` (preprocessed), \`gcc -S\` (assembly), \`gcc -c\` (object).

## Hello, world

~~~c
#include <stdio.h>

int main(void) {
    printf("Hello, C\\n");
    return 0;
}
~~~

- \`#include <stdio.h>\` brings in the declaration of \`printf\`.
- \`int main(void)\` is the entry point; returning 0 means success.
- \`\\n\` is a newline escape sequence.

## Multiple files

~~~c
// math_utils.h
#ifndef MATH_UTILS_H
#define MATH_UTILS_H
int add(int a, int b);
#endif

// math_utils.c
#include "math_utils.h"
int add(int a, int b) { return a + b; }

// main.c
#include <stdio.h>
#include "math_utils.h"
int main(void) {
    printf("%d\\n", add(2, 3));
    return 0;
}
~~~

~~~bash
gcc -Wall main.c math_utils.c -o app
~~~

The \`#ifndef\` guard (or \`#pragma once\`) prevents a header being included twice. A \`.h\` file declares; a \`.c\` file defines.

> C will happily compile code that corrupts memory. Turn on sanitizers while developing: \`-fsanitize=address,undefined\` catches most of the mistakes that would otherwise appear as random crashes.

## What to notice

- Warnings are usually real bugs; treat them as errors with \`-Werror\` while learning.
- A \`.h\` file declares, a \`.c\` file defines; include guards prevent double inclusion.
- Four stages: preprocess, compile, assemble, link — each inspectable with \`-E\`, \`-S\`, \`-c\`.

Compile with \`-Wall -Wextra -Werror\` and fix every warning.

## Exercise

Build the hello program yourself, then break it on purpose.

1. Compile with \`gcc -Wall -Wextra -Werror hello.c -o hello\`, run it, and confirm it prints one line.
2. Add an unused variable \`int unused = 0;\` inside \`main\` and rebuild. \`-Werror\` turns the warning into an error; delete the variable and rebuild.
3. Run \`gcc -E hello.c | head -20\` and find one line that came from \`stdio.h\`. Then split the program across \`main.c\` and \`math_utils.c\` and link both in a single command.`,
    },
    {
      slug: "types-and-io",
      title: "Types, operators and formatted output",
      minutes: 16,
      summary: "Integer widths, floating point and printf format specifiers.",
      content: `## Fundamental types

| Type | Typical size | Range |
| --- | --- | --- |
| \`char\` | 1 byte | -128 to 127 |
| \`short\` | 2 bytes | ±32,767 |
| \`int\` | 4 bytes | ±2.1 billion |
| \`long\` | 4 or 8 bytes | platform dependent |
| \`long long\` | 8 bytes | ±9.2 quintillion |
| \`float\` | 4 bytes | ~7 digits precision |
| \`double\` | 8 bytes | ~15 digits precision |

Use \`<stdint.h>\` for exact widths: \`int32_t\`, \`uint64_t\`. Use \`<stdbool.h>\` for \`bool\`.

~~~c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint32_t count = 42;
    double price = 19.99;
    char initial = 'A';
    printf("count=%u price=%.2f initial=%c\\n", count, price, initial);
    printf("sizes: int=%zu double=%zu\\n", sizeof(int), sizeof(double));
    return 0;
}
~~~

## Format specifiers

\`%d\` int, \`%u\` unsigned, \`%ld\` long, \`%lld\` long long, \`%f\` double, \`%c\` char, \`%s\` string, \`%zu\` size_t, \`%p\` pointer. A mismatch between the specifier and the argument is undefined behaviour, not a warning.

## Operators

~~~c
int a = 7 / 2;        // 3  (integer division)
double b = 7 / 2.0;   // 3.5
int c = 7 % 2;        // 1
a++;                  // post-increment
~~~

Bits: \`& | ^ ~ << >>\`. A common idiom is \`flags & MASK\` to test a bit.

## Strings are arrays of char

There is no string type. A string is a \`char\` array terminated by \`'\\0'\`.

~~~c
char name[16] = "Ada";
printf("%s has %zu chars\\n", name, strlen(name));  // needs <string.h>
~~~

\`sizeof(name)\` is 16 (the buffer); \`strlen(name)\` is 3 (the content). Passing \`sizeof\` for a pointer gives the pointer size, a classic bug.

## Reading input

~~~c
int age;
if (scanf("%d", &age) != 1) {
    fprintf(stderr, "not a number\\n");
    return 1;
}
~~~

Always check the return value of \`scanf\`. Note the \`&\` — \`scanf\` needs an address to write into.

> Integer division truncates toward zero. \`-7 / 2\` is \`-3\`, and mixing signed and unsigned values in comparisons produces surprising results.

## What to notice

- A format specifier mismatch is undefined behaviour, not just a warning.
- \`sizeof(buffer)\` is the buffer size; \`strlen\` is the content length; for a pointer, \`sizeof\` gives the pointer size.
- Integer division truncates toward zero; mixing signed and unsigned in comparisons surprises.

Print a table and check every specifier matches its argument.

## Exercise

Print a temperature table from 0 to 100 Celsius in 10-degree steps with the Fahrenheit equivalent, aligned in columns.`,
    },
    {
      slug: "pointers",
      title: "Pointers and arrays",
      minutes: 20,
      summary: "Addresses, dereferencing, and why C functions need them.",
      content: `A pointer holds a memory address. That is the entire concept; the difficulty is bookkeeping.

~~~c
int value = 42;
int *ptr = &value;   // & takes an address
printf("%d\\n", *ptr); // * dereferences: 42
*ptr = 7;             // writes through the pointer
printf("%d\\n", value); // 7
~~~

Read \`int *ptr\` as "ptr is a pointer to int".

## Why pointers exist

1. **Mutate arguments.** C passes everything by value, so a function that changes a caller's variable needs its address.
2. **Refer to large data** without copying it.
3. **Build dynamic structures** — linked lists, trees, buffers.

~~~c
void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int x = 1, y = 2;
swap(&x, &y);   // x=2, y=1
~~~

## Arrays and decay

An array name decays to a pointer to its first element when passed to a function, so the length is lost:

~~~c
void print_all(const int *values, size_t count) {
    for (size_t i = 0; i < count; i++) {
        printf("%d ", values[i]);   // same as *(values + i)
    }
    printf("\\n");
}

int nums[] = {3, 1, 4};
print_all(nums, sizeof(nums) / sizeof(nums[0]));
~~~

\`const int *\` means the data cannot be modified through this pointer.

## NULL and undefined behaviour

~~~c
int *p = NULL;
if (p != NULL) {
    printf("%d\\n", *p);
}
~~~

Dereferencing \`NULL\`, reading past the end of an array, using freed memory and reading uninitialised variables are all undefined behaviour. The compiler is allowed to do anything, including appearing to work.

## Pointer arithmetic

\`ptr + 1\` advances by \`sizeof(*ptr)\` bytes, not one byte. That is why array indexing works.

> Compile with \`-fsanitize=address,undefined\` and run your tests. It turns silent corruption into a precise error message with a line number.

## What to notice

- C passes everything by value; pointers are how functions mutate caller variables.
- Array names decay to pointers to the first element, so the length is lost.
- Pointer arithmetic advances by \`sizeof(*ptr)\`, which is why indexing works.

Write \`swap\` for two types and pass addresses explicitly.

## Exercise

Write \`int max_index(const int *values, size_t count)\` returning the index of the largest element, and a \`swap\` for doubles. Test both with a NULL pointer.`,
    },
    {
      slug: "memory-and-structs",
      title: "Heap memory and structs",
      minutes: 18,
      summary: "malloc, free, and grouping data with structs.",
      content: `## Stack vs heap

Local variables live on the stack and disappear when the function returns. The heap is manual: you request memory and you must release it.

~~~c
#include <stdlib.h>

int *numbers = malloc(10 * sizeof(int));
if (numbers == NULL) {
    fprintf(stderr, "out of memory\\n");
    return 1;
}
numbers[0] = 5;
free(numbers);
numbers = NULL;   // prevent use-after-free
~~~

\`calloc(n, size)\` zeroes the memory; \`realloc(ptr, size)\` resizes. Every \`malloc\` needs exactly one \`free\`, on every path including error paths.

## Structs

~~~c
typedef struct {
    char name[32];
    int age;
} Person;

Person p = {"Ada", 36};
printf("%s is %d\\n", p.name, p.age);

Person *ptr = &p;
ptr->age = 37;          // sugar for (*ptr).age

void birthday(Person *person) {
    person->age += 1;
}
~~~

\`typedef struct { ... } Name;\` lets you write \`Person\` instead of \`struct person\`. Use \`->\` with pointers, \`. \` with values.

## A dynamic array pattern

~~~c
typedef struct {
    int *items;
    size_t length;
    size_t capacity;
} IntVec;

int vec_push(IntVec *v, int value) {
    if (v->length == v->capacity) {
        size_t next = v->capacity ? v->capacity * 2 : 4;
        int *grown = realloc(v->items, next * sizeof(int));
        if (!grown) return 0;
        v->items = grown;
        v->capacity = next;
    }
    v->items[v->length++] = value;
    return 1;
}
~~~

This is how every dynamic array in every language works underneath.

## Ownership rules that prevent bugs

- The function that allocates usually frees, or documents that it transfers ownership.
- Never \`free\` a pointer you did not receive from \`malloc\`/\`calloc\`/\`realloc\`.
- After freeing, set the pointer to \`NULL\` and never use it again.
- Copy strings with \`strncpy\`/\`snprintf\`, never with \`=\`.

> Double free and use-after-free are security vulnerabilities, not just crashes. If you cannot explain who owns a pointer, the design is wrong.

## What to notice

- Every \`malloc\` needs exactly one \`free\` on every path, including error paths.
- Use \`->\` with pointers and \`.\` with values; after freeing, set the pointer to \`NULL\`.
- \`calloc\` zeroes memory; \`realloc\` may move the block — always reassign the pointer.

Run your \`IntVec\` under AddressSanitizer and confirm zero leaks.

## Exercise

Implement \`IntVec\` with \`vec_free\`, push and a \`vec_sum\` function. Run under AddressSanitizer and confirm zero leaks or errors.`,
    },
  ],
};
