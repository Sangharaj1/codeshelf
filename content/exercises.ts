import type { Exercise } from "@/lib/exercises";

/**
 * Authored practice exercises. Each one is a small, self-contained problem with
 * a real objective, examples, hints and a worked solution. Exercises in Python,
 * JavaScript, HTML and CSS carry executable tests; the rest are marked as
 * specification-only because no secure browser runtime exists for them.
 */
export const practiceExercises: Exercise[] = [
  /* ------------------------------ Python ------------------------------ */
  {
    slug: "reverse-word-order",
    title: "Reverse the word order",
    summary: "Split a sentence, reverse the words and join them back together.",
    language: "python",
    topic: "Strings",
    difficulty: "Beginner",
    objective: "Use split and join to move between a string and a list of words.",
    description:
      "Write a function that takes a sentence and returns the same words in reverse order. Words are separated by spaces.\n\nExtra spaces inside the sentence should collapse: `\"  spaced   out  \"` gives `\"out spaced\"`. An empty string returns an empty string.\n\nThis is the standard first step towards tokenising text — the same split-and-join move appears in search, logging and data cleaning.",
    examples: [
      { input: '"hello world"', output: '"world hello"' },
      { input: '"one"', output: '"one"' },
      { input: '"  spaced   out  "', output: '"out spaced"' },
    ],
    constraints: [
      "Return a string, never a list.",
      "Do not leave leading or trailing spaces in the result.",
      "The empty string must return the empty string.",
    ],
    hints: [
      "`text.split()` with no argument splits on any run of whitespace and drops empty pieces.",
      "Lists can be reversed with a slice: `words[::-1]`.",
      '`" ".join(words)` turns the list back into one string.',
    ],
    starter: `def reverse_words(text):
    """Return the words of text in reverse order."""
    # TODO: split the text, reverse the words and join them
    return text
`,
    functionName: "reverse_words",
    tests: [
      {
        label: "two words swap places",
        args: ["hello world"],
        expected: "world hello",
      },
      { label: "a single word stays put", args: ["one"], expected: "one" },
      {
        label: "extra spaces collapse",
        args: ["  spaced   out  "],
        expected: "out spaced",
      },
      { label: "empty input stays empty", args: [""], expected: "" },
    ],
    solution: {
      explanation:
        "`split()` with no argument treats every run of whitespace as one separator, so the extra spaces disappear. Reversing the list with a slice and joining with a single space gives the answer in one line.",
      code: `def reverse_words(text):
    words = text.split()
    return " ".join(words[::-1])
`,
    },
    variant: {
      language: "javascript",
      functionName: "reverseWords",
      starter: `function reverseWords(text) {
  // TODO: split the text, reverse the words and join them
  return text;
}
`,
      solution: {
        explanation:
          "`trim()` plus `split(/\\s+/)` turns the sentence into words without empty entries. `reverse()` mutates the array and `join(\" \")` puts it back together.",
        code: `function reverseWords(text) {
  const words = text.trim().split(/\\s+/).filter(Boolean);
  return words.reverse().join(" ");
}
`,
      },
    },
    related: { course: "python", lesson: "strings-and-text" },
    added: "2026-11-24",
    popular: true,
  },
  {
    slug: "count-vowels",
    title: "Count the vowels",
    summary: "Walk a string, test each character and keep a running count.",
    language: "python",
    topic: "Loops",
    difficulty: "Beginner",
    objective: "Combine a for loop, membership testing and a counter.",
    description:
      "Write a function that returns how many vowels a string contains. Count `a`, `e`, `i`, `o` and `u`, in upper or lower case.\n\nY is not a vowel here. Spaces and punctuation are ignored. The empty string returns `0`.\n\nCounting characters is the same pattern as counting anything else — valid records, failed requests, matching rows.",
    examples: [
      { input: '"CodeShelf"', output: "3" },
      { input: '"AEIOU"', output: "5" },
      { input: '"rhythm"', output: "0" },
    ],
    constraints: [
      "Case-insensitive: `A` counts as a vowel.",
      "Only the five letters a, e, i, o, u count.",
      "Return an integer.",
    ],
    hints: [
      "Convert the text with `text.lower()` before testing characters.",
      "`if char in \"aeiou\":` is the membership test you need.",
      "Keep a `total` variable outside the loop and add one for each match.",
    ],
    starter: `def count_vowels(text):
    """Return the number of vowels in text."""
    total = 0
    # TODO: loop over the lowercase text and count a, e, i, o, u
    return total
`,
    functionName: "count_vowels",
    tests: [
      { label: "mixed case counts every vowel", args: ["CodeShelf"], expected: 3 },
      { label: "all five vowels", args: ["AEIOU"], expected: 5 },
      { label: "no vowels", args: ["rhythm"], expected: 0 },
      { label: "empty string", args: [""], expected: 0 },
    ],
    solution: {
      explanation:
        "Lowercasing once keeps the loop readable. The `in` operator checks membership in a string character by character, so each vowel adds one to the counter.",
      code: `def count_vowels(text):
    total = 0
    for char in text.lower():
        if char in "aeiou":
            total += 1
    return total
`,
    },
    related: { course: "python", lesson: "control-flow-and-functions" },
    added: "2026-11-20",
  },
  {
    slug: "running-total",
    title: "Running totals",
    summary: "Turn a list of numbers into a list of cumulative sums.",
    language: "python",
    topic: "Arrays",
    difficulty: "Intermediate",
    objective: "Build a new list while carrying state between iterations.",
    description:
      "Write a function that returns a list where each position holds the sum of all numbers up to and including that position.\n\nFor `[1, 2, 3]` the answer is `[1, 3, 6]`. An empty list returns an empty list. Negative numbers are allowed.\n\nRunning totals are the basis of scoreboards, account balances and rolling analytics.",
    examples: [
      { input: "[1, 2, 3]", output: "[1, 3, 6]" },
      { input: "[-2, 2, -2]", output: "[-2, 0, -2]" },
      { input: "[]", output: "[]" },
    ],
    constraints: [
      "Return a new list; do not mutate the input.",
      "The result has the same length as the input.",
      "Numbers can be negative.",
    ],
    hints: [
      "Start with `total = 0` and an empty `result` list.",
      "For each number: add it to `total`, then append `total`.",
      "A list comprehension cannot carry state easily — a plain loop is clearer here.",
    ],
    starter: `def running_total(numbers):
    """Return the cumulative sum of numbers."""
    total = 0
    result = []
    # TODO: add each number to total and append the total
    return result
`,
    functionName: "running_total",
    tests: [
      { label: "positive numbers", args: [[1, 2, 3]], expected: [1, 3, 6] },
      { label: "mix of signs", args: [[-2, 2, -2]], expected: [-2, 0, -2] },
      { label: "empty list", args: [[]], expected: [] },
      { label: "one value", args: [[10]], expected: [10] },
    ],
    solution: {
      explanation:
        "Each step depends on the previous total, which is exactly what a loop (and not a `map`) expresses. Appending after adding keeps the running sum aligned with the input.",
      code: `def running_total(numbers):
    total = 0
    result = []
    for number in numbers:
        total += number
        result.append(total)
    return result
`,
    },
    related: { course: "python", lesson: "collections-and-comprehensions" },
    added: "2026-11-28",
  },
  {
    slug: "top-words",
    title: "Top words by frequency",
    summary: "Count words with a dictionary, then sort by count and alphabet.",
    language: "python",
    topic: "Dictionaries",
    difficulty: "Advanced",
    objective: "Combine dictionaries, sorting with a key function and slicing.",
    description:
      "Write a function that returns the most common words in a text, as a list of `[word, count]` pairs.\n\nLowercase every word and split on whitespace. Sort by count descending, then alphabetically for ties. Return at most `limit` pairs. Empty text returns an empty list.\n\nWord frequency is the smallest realistic version of grouping and ranking data, a pattern you will meet again in SQL and analytics.",
    examples: [
      { input: '"the cat the dog the", 2', output: '[["the", 3], ["cat", 1]]' },
      { input: '"a b b c c c", 3', output: '[["c", 3], ["b", 2], ["a", 1]]' },
      { input: '"", 5', output: "[]" },
    ],
    constraints: [
      "Words are separated by any run of whitespace.",
      "Ties sort alphabetically, ascending.",
      "`limit` is always a positive integer.",
    ],
    hints: [
      "Build a dictionary with `counts[word] = counts.get(word, 0) + 1`.",
      "Sort `counts.items()` with `key=lambda item: (-item[1], item[0])`.",
      "Slice the sorted list with `[:limit]` and convert each pair to a list.",
    ],
    starter: `def top_words(text, limit):
    """Return the most common words as [word, count] pairs."""
    counts = {}
    # TODO: count words, sort by count then word, and return limit pairs
    return []
`,
    functionName: "top_words",
    tests: [
      {
        label: "counts and ties",
        args: ["the cat the dog the", 2],
        expected: [
          ["the", 3],
          ["cat", 1],
        ],
      },
      {
        label: "alphabetical tie-break",
        args: ["a b b c c c", 3],
        expected: [
          ["c", 3],
          ["b", 2],
          ["a", 1],
        ],
      },
      { label: "empty text", args: ["", 5], expected: [] },
    ],
    solution: {
      explanation:
        "A negative count in the sort key puts the largest counts first, while the word itself breaks ties alphabetically. Converting the tuples to lists makes the value easy to compare and display.",
      code: `def top_words(text, limit):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1

    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [[word, count] for word, count in ranked[:limit]]
`,
    },
    related: { course: "python", lesson: "collections-and-comprehensions" },
    added: "2026-12-01",
  },

  /* --------------------------- JavaScript ---------------------------- */
  {
    slug: "title-case",
    title: "Title case a heading",
    summary: "Lowercase the text and capitalise the first letter of every word.",
    language: "javascript",
    topic: "Strings",
    difficulty: "Beginner",
    objective: "Use a regular expression with a replacement function.",
    description:
      'Write a function that returns a title-cased copy of a string: every word starts with a capital letter and the rest is lowercase.\n\n`"CODESHELF rocks"` becomes `"Codeshelf Rocks"`. An empty string returns an empty string.\n\nHeadings, labels and report titles all need this normalisation, and it is a good excuse to practise `replace` with a callback.',
    examples: [
      { input: '"hello world"', output: '"Hello World"' },
      { input: '"CODESHELF rocks"', output: '"Codeshelf Rocks"' },
      { input: '""', output: '""' },
    ],
    constraints: [
      "Words are separated by spaces.",
      "The rest of each word must be lowercase.",
      "Return a new string; do not mutate anything.",
    ],
    hints: [
      "Lowercase the whole string first.",
      '`\\b\\w` matches the first character of each word.',
      "Pass a function to `replace` to uppercase each match.",
    ],
    starter: `function titleCase(text) {
  // TODO: lowercase the text, then capitalise the first letter of each word
  return text;
}
`,
    functionName: "titleCase",
    tests: [
      { label: "two words", args: ["hello world"], expected: "Hello World" },
      { label: "mixed case is normalised", args: ["CODESHELF rocks"], expected: "Codeshelf Rocks" },
      { label: "empty string", args: [""], expected: "" },
    ],
    solution: {
      explanation:
        "Lowercasing first makes the rest of the word predictable. `\\b\\w` matches a word boundary followed by a word character, and the replacement function receives that character so it can be uppercased.",
      code: `function titleCase(text) {
  return text
    .toLowerCase()
    .replace(/\\b\\w/g, (character) => character.toUpperCase());
}
`,
    },
    variant: {
      language: "python",
      functionName: "title_case",
      starter: `def title_case(text):
    # TODO: lowercase the text, then capitalise the first letter of each word
    return text
`,
      solution: {
        explanation:
          "`str.title()` does exactly this for space-separated words: every word starts uppercase and every other letter is lowercase.",
        code: `def title_case(text):
    return text.title()
`,
      },
    },
    related: { course: "javascript", lesson: "functions-and-scope" },
    added: "2026-11-19",
    popular: true,
  },
  {
    slug: "even-squares",
    title: "Square the even numbers",
    summary: "Filter an array, transform what is left and keep the order.",
    language: "javascript",
    topic: "Arrays",
    difficulty: "Beginner",
    objective: "Chain filter and map instead of writing one manual loop.",
    description:
      "Write a function that takes an array of numbers and returns a new array containing the square of every even number, in the original order.\n\nOdd numbers are dropped. `[1, 2, 3, 4]` becomes `[4, 16]`. An empty array returns an empty array.\n\nFilter-then-transform is one of the most common array pipelines in JavaScript, and it reads like the sentence describing it.",
    examples: [
      { input: "[1, 2, 3, 4]", output: "[4, 16]" },
      { input: "[1, 3]", output: "[]" },
      { input: "[-2, 0]", output: "[4, 0]" },
    ],
    constraints: [
      "Return a new array; do not mutate the input.",
      "Even includes zero and negative even numbers.",
      "Keep the original order.",
    ],
    hints: [
      "`numbers.filter(...)` keeps the values you want.",
      "A number is even when `number % 2 === 0`.",
      "`numbers.map(...)` transforms each remaining value.",
    ],
    starter: `function evenSquares(numbers) {
  // TODO: keep the even numbers, square them and return the new array
  return numbers;
}
`,
    functionName: "evenSquares",
    tests: [
      { label: "squares the evens", args: [[1, 2, 3, 4]], expected: [4, 16] },
      { label: "no even numbers", args: [[1, 3]], expected: [] },
      { label: "zero and negatives", args: [[-2, 0]], expected: [4, 0] },
      { label: "empty array", args: [[]], expected: [] },
    ],
    solution: {
      explanation:
        "`filter` decides what survives and `map` transforms it; both return new arrays, so the input is untouched and the order is preserved.",
      code: `function evenSquares(numbers) {
  return numbers
    .filter((number) => number % 2 === 0)
    .map((number) => number * number);
}
`,
    },
    related: { course: "javascript", lesson: "arrays-and-objects" },
    added: "2026-11-22",
  },
  {
    slug: "group-by-letter",
    title: "Group words by first letter",
    summary: "Reduce a list into an object of letter groups.",
    language: "javascript",
    topic: "Objects",
    difficulty: "Intermediate",
    objective: "Use reduce to build an object and push into arrays safely.",
    description:
      'Write a function that groups words by their first letter, lowercased. Return an object where each key is a letter and each value is the list of words that start with it, in original order.\n\n`["apple", "avocado", "banana"]` becomes `{ a: ["apple", "avocado"], b: ["banana"] }`. An empty array returns `{}`.\n\nGrouping is the manual version of SQL\'s `GROUP BY`, and it shows up in every dashboard that counts things by category.',
    examples: [
      {
        input: '["apple", "avocado", "banana"]',
        output: '{ a: ["apple", "avocado"], b: ["banana"] }',
      },
      { input: '["Code", "css"]', output: '{ c: ["Code", "css"] }' },
      { input: "[]", output: "{}" },
    ],
    constraints: [
      "Keys are lowercase letters.",
      "Words keep their original spelling and order inside a group.",
      "Return a plain object.",
    ],
    hints: [
      "`words.reduce((groups, word) => …, {})` is the shape you need.",
      "`word[0].toLowerCase()` gives the key.",
      "Create the array on first use: `groups[key] ??= []`, then push.",
    ],
    starter: `function groupByLetter(words) {
  // TODO: reduce the words into an object keyed by the first letter
  return {};
}
`,
    functionName: "groupByLetter",
    tests: [
      {
        label: "two groups",
        args: [["apple", "avocado", "banana"]],
        expected: { a: ["apple", "avocado"], b: ["banana"] },
      },
      { label: "single group", args: [["Code", "css"]], expected: { c: ["Code", "css"] } },
      { label: "empty array", args: [[]], expected: {} },
    ],
    solution: {
      explanation:
        "`reduce` carries the growing object through the array. Initialising the group with `??=` avoids an `if` for the first word of each letter.",
      code: `function groupByLetter(words) {
  return words.reduce((groups, word) => {
    const key = word[0].toLowerCase();
    (groups[key] ??= []).push(word);
    return groups;
  }, {});
}
`,
    },
    related: { course: "javascript", lesson: "arrays-and-objects" },
    added: "2026-11-26",
    popular: true,
  },

  /* ------------------------------- HTML ------------------------------ */
  {
    slug: "semantic-article",
    title: "Build a semantic article",
    summary: "Structure a blog post with article, header, sections and footer.",
    language: "html",
    topic: "Semantics",
    difficulty: "Beginner",
    objective: "Choose HTML elements by meaning rather than by appearance.",
    description:
      "Build a small article page using semantic elements only.\n\nWrap everything in an `<article>`. Inside it, add a `<header>` containing one `<h1>` title and a short paragraph, then at least two `<section>` elements, each with an `<h2>` heading and a paragraph. Finish with a `<footer>` inside the article.\n\nScreen readers, search engines and your future colleagues all rely on these landmarks. `div` would render the same, but it would say nothing.",
    examples: [
      {
        input: "<article><header><h1>…</h1></header>…</article>",
        output: "One article with two sections and a footer",
      },
    ],
    constraints: [
      "Use `<article>`, `<header>`, `<section>`, `<h2>` and `<footer>`.",
      "At least two `<section>` elements, each with an `<h2>`.",
      "The `<h1>` lives inside the header.",
    ],
    hints: [
      "Start from the skeleton: `<!doctype html><html><body>` then the article.",
      "A section is a themed block, so each one needs its own heading.",
      "The footer belongs inside the article, not at the end of the page.",
    ],
    starter: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Semantic article</title>
  </head>
  <body>
    <!-- TODO: build the article, header, sections and footer -->
  </body>
</html>
`,
    domChecks: [
      {
        label: "the page has an article landmark",
        expression: 'document.querySelector("article") !== null',
        expectation: "An <article> element exists",
      },
      {
        label: "the header holds a non-empty h1",
        expression:
          '(function(){var h=document.querySelector("article header h1");return !!h && h.textContent.trim().length>0;})()',
        expectation: "article > header > h1 with text",
      },
      {
        label: "at least two sections",
        expression: 'document.querySelectorAll("article section").length >= 2',
        expectation: "Two or more <section> elements",
      },
      {
        label: "every section has an h2",
        expression:
          '(function(){var sections=document.querySelectorAll("article section");return sections.length>0 && Array.from(sections).every(function(s){return !!s.querySelector("h2");});})()',
        expectation: "Each <section> contains an <h2>",
      },
      {
        label: "the article ends with a footer",
        expression: 'document.querySelector("article footer") !== null',
        expectation: "A <footer> inside the <article>",
      },
    ],
    solution: {
      explanation:
        "The elements describe the shape of the content: an article is self-contained, a header introduces it, sections divide the argument and a footer closes it. The same page with `div`s would look identical and communicate none of that.",
      code: `<!doctype html>
<html lang="en">
  <body>
    <article>
      <header>
        <h1>Reading code is a skill</h1>
        <p>Why slow reading beats fast typing.</p>
      </header>
      <section>
        <h2>Start at the edges</h2>
        <p>Read the entry point before the helpers.</p>
      </section>
      <section>
        <h2>Follow the data</h2>
        <p>Trace one value from input to output.</p>
      </section>
      <footer>
        <p>Written for the CodeShelf blog.</p>
      </footer>
    </article>
  </body>
</html>
`,
    },
    related: { course: "html-css", lesson: "semantic-html" },
    added: "2026-11-18",
    popular: true,
  },
  {
    slug: "accessible-form",
    title: "A form that works for everyone",
    summary: "Connect labels to inputs and make a required email field.",
    language: "html",
    topic: "Forms",
    difficulty: "Intermediate",
    objective: "Use label association, input types and native validation.",
    description:
      "Build a newsletter form with a labelled email field and a submit button.\n\nThe form must contain an `<input type=\"email\">` with an `id`, a `<label>` whose `for` matches that `id`, a `required` attribute and a submit button.\n\nLabels are not decoration: clicking one focuses the field, and screen readers announce it. Native `type=\"email\"` also gives you validation on mobile keyboards for free.",
    examples: [
      {
        input: '<label for="email">Email</label><input id="email" type="email" />',
        output: "A labelled, required email field",
      },
    ],
    constraints: [
      "The `for` value must match the input's `id`.",
      "The email input must be `required`.",
      "Use a `<button type=\"submit\">` or `<input type=\"submit\">`.",
    ],
    hints: [
      "Give the input `id=\"email\"` and the label `for=\"email\"`.",
      "`type=\"email\"` is enough for basic format validation.",
      "A `<button>` inside a form submits by default, but the explicit type is clearer.",
    ],
    starter: `<!doctype html>
<html lang="en">
  <body>
    <h1>Newsletter</h1>
    <form>
      <!-- TODO: label, required email input and submit button -->
    </form>
  </body>
</html>
`,
    domChecks: [
      {
        label: "the page contains a form",
        expression: 'document.querySelector("form") !== null',
        expectation: "A <form> element exists",
      },
      {
        label: "the label points at a real control",
        expression:
          '(function(){var l=document.querySelector("form label[for]");return !!l && !!document.getElementById(l.getAttribute("for"));})()',
        expectation: "label[for] matches an element id",
      },
      {
        label: "there is an email input",
        expression:
          'document.querySelector(\'form input[type="email"]\') !== null',
        expectation: 'input type="email" inside the form',
      },
      {
        label: "the email input is required",
        expression:
          'document.querySelector(\'form input[type="email"]\').hasAttribute("required")',
        expectation: "required on the email input",
      },
      {
        label: "the form has a submit button",
        expression:
          'document.querySelector(\'form button[type="submit"], form input[type="submit"]\') !== null',
        expectation: "A submit control inside the form",
      },
    ],
    solution: {
      explanation:
        "The `for`/`id` pair is what makes the label a real label. `type=\"email\"` and `required` hand validation to the browser, so the form still works if JavaScript fails.",
      code: `<!doctype html>
<html lang="en">
  <body>
    <h1>Newsletter</h1>
    <form>
      <label for="email">Email address</label>
      <input id="email" name="email" type="email" required />
      <button type="submit">Subscribe</button>
    </form>
  </body>
</html>
`,
    },
    related: { course: "html-css", lesson: "responsive-and-forms" },
    added: "2026-11-29",
  },

  /* -------------------------------- CSS ------------------------------ */
  {
    slug: "style-a-card",
    title: "Style a content card",
    summary: "Apply padding, radius, border and a heading colour.",
    language: "css",
    topic: "Styling",
    difficulty: "Beginner",
    objective: "Read the box model from a design and express it in CSS.",
    description:
      "The HTML is already written. Add CSS so the `.card` looks like a CodeShelf card:\n\n- white background, a `1px` solid border in `#e4e1d8`, `14px` border radius and `24px` padding on all sides;\n- the `.card h2` heading uses `#4b45d6`.\n\nThese are the exact values the site's own cards use, so the exercise doubles as a tour of the design tokens.",
    examples: [
      {
        input: ".card { … }",
        output: "A bordered, padded card with an indigo heading",
      },
    ],
    constraints: [
      "Set all four padding sides to 24px.",
      "The border is 1px solid #e4e1d8.",
      "The heading colour is exactly #4b45d6.",
    ],
    hints: [
      "`padding: 24px` sets all four sides at once.",
      "`border: 1px solid #e4e1d8` is the shorthand.",
      "Target the heading with `.card h2`.",
    ],
    starter: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      body {
        background: #faf8f3;
        font-family: system-ui, sans-serif;
        padding: 24px;
      }

      .card {
        /* TODO: background, border, radius and padding */
      }

      .card h2 {
        /* TODO: heading colour */
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2>Practice makes progress</h2>
      <p>Small exercises, repeated often, beat one long session.</p>
    </div>
  </body>
</html>
`,
    domChecks: [
      {
        label: "the card has a 1px border",
        expression:
          'getComputedStyle(document.querySelector(".card")).borderTopWidth === "1px"',
        expectation: "1px border on the card",
      },
      {
        label: "the card is rounded by 14px",
        expression:
          'getComputedStyle(document.querySelector(".card")).borderRadius === "14px"',
        expectation: "border-radius: 14px",
      },
      {
        label: "the card is padded by 24px",
        expression:
          'getComputedStyle(document.querySelector(".card")).padding === "24px"',
        expectation: "padding: 24px on all sides",
      },
      {
        label: "the card background is white",
        expression:
          'getComputedStyle(document.querySelector(".card")).backgroundColor === "rgb(255, 255, 255)"',
        expectation: "White card background",
      },
      {
        label: "the heading uses indigo",
        expression:
          'getComputedStyle(document.querySelector(".card h2")).color === "rgb(75, 69, 214)"',
        expectation: "h2 colour #4b45d6",
      },
    ],
    solution: {
      explanation:
        "The shorthand properties set several sides at once, and the computed values are what the browser actually applies — which is exactly what the checks read. `#4b45d6` becomes `rgb(75, 69, 214)`.",
      code: `/* Add these rules inside the page's <style> block, replacing the TODOs. */
.card {
  background: #ffffff;
  border: 1px solid #e4e1d8;
  border-radius: 14px;
  padding: 24px;
}

.card h2 {
  color: #4b45d6;
}
`,
    },
    related: { course: "html-css", lesson: "css-and-box-model" },
    added: "2026-11-21",
  },
  {
    slug: "centre-a-card",
    title: "Centre a card on the page",
    summary: "Centre one element horizontally and vertically with layout CSS.",
    language: "css",
    topic: "Layout",
    difficulty: "Intermediate",
    objective: "Use flexbox or grid alignment instead of margin hacks.",
    description:
      "The card is in the markup but sits in the top-left corner. Make `body` a flex or grid container and centre `.card` on both axes.\n\nThe check measures the card's centre against the viewport centre, so any correct technique passes. The card must also stay inside the viewport.\n\nThis is the situation behind almost every login page ever built.",
    examples: [
      { input: "body { display: … }", output: "The card centred in the viewport" },
    ],
    constraints: [
      "`body` must use `display: flex` or `display: grid`.",
      "The card's centre must be within 4px of the viewport centre.",
      "Keep the card's padding from the starter.",
    ],
    hints: [
      "`display: grid` plus `place-items: center` centres both axes.",
      "With flexbox you need `justify-content: center` and `align-items: center`.",
      "Give `body` `min-height: 100vh` and `margin: 0` so there is space to centre in.",
    ],
    starter: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      body {
        margin: 0;
        /* TODO: display and centring, plus a full-height body */
      }

      .card {
        background: #ffffff;
        border: 1px solid #e4e1d8;
        border-radius: 14px;
        padding: 28px;
        font-family: system-ui, sans-serif;
        width: 260px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2>Welcome back</h2>
      <p>Centre this card.</p>
    </div>
  </body>
</html>
`,
    domChecks: [
      {
        label: "body uses flex or grid",
        expression:
          '["flex", "grid"].indexOf(getComputedStyle(document.body).display) !== -1',
        expectation: "display: flex or grid on body",
      },
      {
        label: "the card is horizontally centred",
        expression:
          '(function(){var r=document.querySelector(".card").getBoundingClientRect();return Math.abs(r.left+r.width/2-window.innerWidth/2)<4;})()',
        expectation: "Card centre matches viewport centre on the x axis",
      },
      {
        label: "the card is vertically centred",
        expression:
          '(function(){var r=document.querySelector(".card").getBoundingClientRect();return Math.abs(r.top+r.height/2-window.innerHeight/2)<4;})()',
        expectation: "Card centre matches viewport centre on the y axis",
      },
      {
        label: "the card stays inside the viewport",
        expression:
          '(function(){var r=document.querySelector(".card").getBoundingClientRect();return r.top>=0 && r.left>=0 && r.right<=window.innerWidth && r.bottom<=window.innerHeight;})()',
        expectation: "No part of the card is off-screen",
      },
    ],
    solution: {
      explanation:
        "A grid container with `place-items: center` aligns the child on both axes in one declaration. `min-height: 100vh` gives the body the full viewport height, otherwise there is nothing to centre inside. Replace the `body` rule in the starter's `<style>` block with this one.",
      code: `/* Replace the body rule in the page's <style> block with this. */
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #faf8f3;
}
`,
    },
    related: { course: "html-css", lesson: "flexbox-and-grid" },
    added: "2026-12-02",
  },

  /* ------------------------------- Java ------------------------------ */
  {
    slug: "java-sum-even",
    title: "Sum the even numbers",
    summary: "Loop over an int array and add only the even values.",
    language: "java",
    topic: "Arrays",
    difficulty: "Beginner",
    objective: "Practise enhanced for loops, modulo and accumulator variables.",
    description:
      "Complete the `sumEven` method so it returns the sum of every even number in the array.\n\nAn empty array returns `0`. Negative even numbers are included, because `-2 % 2` is `0` in Java.\n\nJava execution is not available in this browser, so run the method in your IDE or `jshell` and compare with the examples before marking the exercise complete.",
    examples: [
      { input: "new int[]{1, 2, 3, 4}", output: "6" },
      { input: "new int[]{-2, 3}", output: "-2" },
      { input: "new int[]{}", output: "0" },
    ],
    constraints: [
      "Do not change the method signature.",
      "Use a loop; streams are fine too.",
      "An empty array must return 0.",
    ],
    hints: [
      "An enhanced for loop reads each value: `for (int value : numbers)`.",
      "`value % 2 == 0` identifies even numbers, including negatives.",
      "Add matches to a `total` variable and return it after the loop.",
    ],
    starter: `public class Main {
    static int sumEven(int[] numbers) {
        // TODO: add the even numbers together
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(sumEven(new int[]{1, 2, 3, 4})); // 6
    }
}
`,
    solution: {
      explanation:
        "The loop reads every value, the modulo test decides whether it counts, and the accumulator carries the result out of the loop. Returning after the loop matters: returning inside it would stop at the first match.",
      code: `public class Main {
    static int sumEven(int[] numbers) {
        int total = 0;
        for (int value : numbers) {
            if (value % 2 == 0) {
                total += value;
            }
        }
        return total;
    }
}
`,
    },
    related: { course: "java", lesson: "types-and-classes" },
    added: "2026-11-23",
  },
  {
    slug: "java-count-words",
    title: "Count the words",
    summary: "Split a sentence on whitespace and count the real words.",
    language: "java",
    topic: "Strings",
    difficulty: "Intermediate",
    objective: "Handle trimming and empty splits in Java strings.",
    description:
      "Complete `countWords` so it returns the number of words in a string. Words are separated by spaces.\n\nLeading and trailing spaces must not add to the count, and an empty or whitespace-only string returns `0`.\n\nJava execution is not available in this browser; check your method against the examples in your IDE.",
    examples: [
      { input: '"hello world"', output: "2" },
      { input: '"  "', output: "0" },
      { input: '"one"', output: "1" },
    ],
    constraints: [
      "Treat any run of spaces as one separator.",
      "Trim the input before splitting.",
      "Never return a negative number.",
    ],
    hints: [
      "`text.trim()` removes the leading and trailing spaces.",
      "`trim().isEmpty()` catches the empty case before splitting.",
      "`split(\"\\\\s+\")` splits on any run of whitespace.",
    ],
    starter: `public class Main {
    static int countWords(String text) {
        // TODO: trim, handle the empty case and split on whitespace
        return 0;
    }
}
`,
    solution: {
      explanation:
        "Trim first, then guard the empty string: splitting `\"\"` returns an array with one empty entry, which is the classic off-by-one in this problem. Only after those two steps is the split length trustworthy.",
      code: `public class Main {
    static int countWords(String text) {
        String trimmed = text.trim();
        if (trimmed.isEmpty()) {
            return 0;
        }
        return trimmed.split("\\\\s+").length;
    }
}
`,
    },
    related: { course: "java", lesson: "collections-and-streams" },
    added: "2026-11-27",
  },

  /* --------------------------------- C ------------------------------- */
  {
    slug: "c-reverse-array",
    title: "Reverse an array in place",
    summary: "Swap from both ends until the pointers meet.",
    language: "c",
    topic: "Arrays",
    difficulty: "Intermediate",
    objective: "Use two indices and a temporary variable to mutate an array.",
    description:
      "Complete `reverse` so it reverses the array in place, without allocating a second array.\n\nSwap the first and last elements, then move inwards until the indices meet or cross. Odd-length arrays leave the middle element alone.\n\nC execution is not available in this browser; compile the starter with `gcc` and check the examples before marking it complete.",
    examples: [
      { input: "{1, 2, 3, 4}", output: "{4, 3, 2, 1}" },
      { input: "{1, 2, 3}", output: "{3, 2, 1}" },
      { input: "{7}", output: "{7}" },
    ],
    constraints: [
      "Do not allocate another array.",
      "Work for arrays of length 0 and 1.",
      "Keep the function signature unchanged.",
    ],
    hints: [
      "Start with `i = 0` and `j = count - 1`.",
      "Swap with a temporary `int temp`.",
      "Stop when `i >= j`, incrementing `i` and decrementing `j` each pass.",
    ],
    starter: `#include <stdio.h>

void reverse(int *values, int count) {
    /* TODO: swap values from both ends towards the middle */
}

int main(void) {
    int data[] = {1, 2, 3, 4};
    reverse(data, 4);
    for (int i = 0; i < 4; i++) printf("%d ", data[i]);
    printf("\\n");
    return 0;
}
`,
    solution: {
      explanation:
        "Two indices walk towards each other and each swap puts one value in its final place. The loop condition `i < j` is what protects the middle element of an odd-length array from swapping with itself.",
      code: `#include <stdio.h>

void reverse(int *values, int count) {
    for (int i = 0, j = count - 1; i < j; i++, j--) {
        int temp = values[i];
        values[i] = values[j];
        values[j] = temp;
    }
}
`,
    },
    related: { course: "c", lesson: "pointers" },
    added: "2026-11-25",
  },
  {
    slug: "c-count-char",
    title: "Count a character",
    summary: "Walk a C string until the terminator and count matches.",
    language: "c",
    topic: "Strings",
    difficulty: "Beginner",
    objective: "Understand null-terminated strings and pointer arithmetic.",
    description:
      "Complete `count_char` so it returns how many times `target` appears in `text`.\n\nA C string ends at the `'\\0'` terminator, so the loop stops there rather than at a length field. The empty string returns `0`.\n\nC execution is not available in this browser; compile the file locally and check the examples.",
    examples: [
      { input: '"banana", \'a\'', output: "3" },
      { input: '"" , \'x\'', output: "0" },
      { input: '"Aa", \'a\'', output: "1" },
    ],
    constraints: [
      "Case-sensitive comparison.",
      "Do not use `strlen` inside the loop.",
      "Keep the signature unchanged.",
    ],
    hints: [
      "Loop while `*text != '\\0'`.",
      "Compare `*text == target`, then advance the pointer.",
      "Alternatively index with `text[i]` until the terminator.",
    ],
    starter: `#include <stdio.h>

int count_char(const char *text, char target) {
    /* TODO: count target until the null terminator */
    return 0;
}
`,
    solution: {
      explanation:
        "The pointer itself is the loop counter. Dereferencing it gives the current character, and advancing it moves to the next one; the terminator is the signal to stop.",
      code: `#include <stdio.h>

int count_char(const char *text, char target) {
    int total = 0;
    for (const char *cursor = text; *cursor != '\\0'; cursor++) {
        if (*cursor == target) {
            total++;
        }
    }
    return total;
}
`,
    },
    related: { course: "c", lesson: "types-and-io" },
    added: "2026-11-30",
  },

  /* -------------------------------- C++ ------------------------------ */
  {
    slug: "cpp-vector-average",
    title: "Average a vector",
    summary: "Iterate a std::vector and guard against division by zero.",
    language: "cpp",
    topic: "Math",
    difficulty: "Beginner",
    objective: "Use range-based for loops and return a double safely.",
    description:
      "Complete `average` so it returns the mean of the values, or `0.0` for an empty vector.\n\nInteger division would truncate the result, so convert before dividing. The function returns `double` to make that explicit.\n\nC++ execution is not available in this browser; build the file with `g++` and check the examples.",
    examples: [
      { input: "{2, 4, 6}", output: "4.0" },
      { input: "{}", output: "0.0" },
      { input: "{1, 2}", output: "1.5" },
    ],
    constraints: [
      "Return 0.0 for an empty vector.",
      "Do not truncate the average.",
      "Use the vector by const reference.",
    ],
    hints: [
      "Sum with `for (int value : values)`.",
      "Russian-doll: `static_cast<double>(total) / values.size()`.",
      "Check `values.empty()` before dividing.",
    ],
    starter: `#include <vector>

double average(const std::vector<int>& values) {
    // TODO: sum the values and divide by the count
    return 0.0;
}
`,
    solution: {
      explanation:
        "The guard removes the division by zero, and the `static_cast` makes one operand a double so the division happens in floating point instead of integer arithmetic.",
      code: `#include <vector>

double average(const std::vector<int>& values) {
    if (values.empty()) {
        return 0.0;
    }
    int total = 0;
    for (int value : values) {
        total += value;
    }
    return static_cast<double>(total) / values.size();
}
`,
    },
    related: { course: "cpp", lesson: "stl" },
    added: "2026-11-26",
  },
  {
    slug: "cpp-palindrome",
    title: "Palindrome check",
    summary: "Normalise a string, then compare it with its reverse.",
    language: "cpp",
    topic: "Strings",
    difficulty: "Intermediate",
    objective: "Combine cctype, string building and reverse iterators.",
    description:
      "Complete `isPalindrome` so it returns true when a phrase reads the same forwards and backwards, ignoring case and anything that is not a letter or digit.\n\n`\"A man, a plan, a canal: Panama\"` is a palindrome. `\"CodeShelf\"` is not.\n\nC++ execution is not available in this browser; compile locally and check the examples.",
    examples: [
      { input: '"A man, a plan, a canal: Panama"', output: "true" },
      { input: '"CodeShelf"', output: "false" },
      { input: '""', output: "true" },
    ],
    constraints: [
      "Ignore case, spaces and punctuation.",
      "An empty or symbol-only string is a palindrome.",
      "Keep the signature unchanged.",
    ],
    hints: [
      "Build a cleaned string with `std::isalnum` and `std::tolower`.",
      "`std::equal(clean.begin(), clean.begin() + clean.size()/2, clean.rbegin())` compares halves.",
      "Cast to `unsigned char` before calling `isalnum` to avoid undefined behaviour.",
    ],
    starter: `#include <string>

bool isPalindrome(const std::string& text) {
    // TODO: keep letters and digits, lowercase them, then compare with the reverse
    return false;
}
`,
    solution: {
      explanation:
        "Normalising first means the comparison only deals with letters and digits in one case. Comparing the first half against the reversed string checks every mirrored pair once.",
      code: `#include <algorithm>
#include <cctype>
#include <string>

bool isPalindrome(const std::string& text) {
    std::string clean;
    for (char character : text) {
        unsigned char value = static_cast<unsigned char>(character);
        if (std::isalnum(value)) {
            clean += static_cast<char>(std::tolower(value));
        }
    }
    return std::equal(clean.begin(), clean.begin() + clean.size() / 2, clean.rbegin());
}
`,
    },
    related: { course: "cpp", lesson: "stl" },
    added: "2026-12-01",
  },

  /* -------------------------------- SQL ------------------------------ */
  {
    slug: "sql-top-courses",
    title: "The three largest courses",
    summary: "Select a few columns, sort by size and limit the rows.",
    language: "sql",
    topic: "SQL basics",
    difficulty: "Beginner",
    objective: "Write SELECT with ORDER BY and LIMIT against a documented table.",
    description:
      "The `courses` table has these columns: `id`, `slug`, `title`, `level`, `lessons`, `category`.\n\nReturn the `title` and `lessons` of the three courses with the most lessons, biggest first. Break ties alphabetically by title.\n\nSQL execution is not available in this browser, so check your query against the schema and examples in a database you control.",
    examples: [
      {
        input: "courses with lessons 10, 8, 8, 4",
        output: "the 10-lesson course, then the two 8-lesson courses by title",
      },
    ],
    constraints: [
      "Return only `title` and `lessons`.",
      "Sort by `lessons` descending.",
      "Return at most three rows.",
    ],
    hints: [
      "`SELECT title, lessons FROM courses` is the starting point.",
      "`ORDER BY lessons DESC, title ASC` fixes the tie-break.",
      "`LIMIT 3` caps the result.",
    ],
    starter: `-- courses(id, slug, title, level, lessons, category)
SELECT
  -- TODO: choose the columns, sort and limit
FROM courses;
`,
    solution: {
      explanation:
        "The second sort key only matters for ties, and it makes the output deterministic — a query without it can return the same two courses in either order. `LIMIT` is applied after sorting.",
      code: `SELECT title, lessons
FROM courses
ORDER BY lessons DESC, title ASC
LIMIT 3;
`,
    },
    related: { course: "sql", lesson: "select-basics" },
    added: "2026-11-20",
    popular: true,
  },
  {
    slug: "sql-courses-by-level",
    title: "Courses per level",
    summary: "Group rows, count them and sort the groups.",
    language: "sql",
    topic: "Aggregation",
    difficulty: "Intermediate",
    objective: "Use GROUP BY, COUNT and ORDER BY on an aggregate.",
    description:
      "Using the same `courses` table, return one row per `level` with the number of courses in that level.\n\nName the count `course_count` and sort the biggest group first. Break ties alphabetically by level.\n\nThis is the query behind every \"courses by difficulty\" chart. SQL execution is not available in this browser.",
    examples: [
      {
        input: "levels Beginner (12), Intermediate (14), Advanced (8)",
        output: "Intermediate 14, Beginner 12, Advanced 8",
      },
    ],
    constraints: [
      "One row per level.",
      "Use `COUNT(*) AS course_count`.",
      "Sort by the count descending, then by level.",
    ],
    hints: [
      "`GROUP BY level` collapses the rows.",
      "`COUNT(*)` counts the rows inside each group.",
      "You can order by the alias: `ORDER BY course_count DESC, level ASC`.",
    ],
    starter: `-- courses(id, slug, title, level, lessons, category)
SELECT
  -- TODO: level, count and ordering
FROM courses
GROUP BY level;
`,
    solution: {
      explanation:
        "Every non-aggregated column in the select list must appear in `GROUP BY`. `COUNT(*)` counts rows per group, and ordering by the alias keeps the query readable.",
      code: `SELECT level, COUNT(*) AS course_count
FROM courses
GROUP BY level
ORDER BY course_count DESC, level ASC;
`,
    },
    related: { course: "sql", lesson: "aggregation" },
    added: "2026-11-28",
  },
];
