import type { PracticeQuizSet } from "@/lib/practice-quiz";

/**
 * Authored practice quizzes. Every question has a correct key and a written
 * explanation; the answer key is checked by scripts/check-practice.ts.
 */
export const practiceQuizSets: PracticeQuizSet[] = [
  {
    slug: "python-foundations",
    title: "Python foundations",
    description:
      "Strings, lists, slicing, comprehensions and the mistakes beginners make most often.",
    language: "Python",
    topic: "Python",
    difficulty: "Beginner",
    minutes: 6,
    questions: [
      {
        id: "py-len",
        type: "multiple-choice",
        topic: "Strings",
        difficulty: "Beginner",
        prompt: "What does this print?",
        code: "print(len(\"CodeShelf\"))",
        choices: [
          { id: "a", text: "8" },
          { id: "b", text: "9" },
          { id: "c", text: "10" },
          { id: "d", text: "A TypeError" },
        ],
        correct: ["b"],
        explanation:
          "`len` counts characters, not bytes: C-o-d-e-S-h-e-l-f is nine characters. Counting starts at zero for indexes, which is why the last index is 8.",
      },
      {
        id: "py-immutable",
        type: "multiple-select",
        topic: "Types",
        difficulty: "Beginner",
        prompt: "Which of these values are immutable in Python?",
        choices: [
          { id: "a", text: "A tuple" },
          { id: "b", text: "A string" },
          { id: "c", text: "A list" },
          { id: "d", text: "A dictionary" },
        ],
        correct: ["a", "b"],
        explanation:
          "Tuples and strings cannot be changed after creation. Lists and dictionaries are mutable: you can append, assign or delete items in place.",
      },
      {
        id: "py-slice",
        type: "predict-output",
        topic: "Lists",
        difficulty: "Intermediate",
        prompt: "What is printed by this program?",
        code: "values = [1, 2, 3]\nprint(values[-1], values[1:])",
        choices: [
          { id: "a", text: "3 [2, 3]" },
          { id: "b", text: "3 [2]" },
          { id: "c", text: "1 [2, 3]" },
          { id: "d", text: "An IndexError" },
        ],
        correct: ["a"],
        explanation:
          "Negative indexes count from the end, so `[-1]` is 3. A slice from index 1 keeps everything from the second item onwards, giving `[2, 3]`.",
      },
      {
        id: "py-comprehension",
        type: "code-understanding",
        topic: "Comprehensions",
        difficulty: "Intermediate",
        prompt: "What does `double_evens([1, 2, 3, 4])` return?",
        code: "def double_evens(numbers):\n    return [n * 2 for n in numbers if n % 2 == 0]",
        choices: [
          { id: "a", text: "[2, 4, 6, 8]" },
          { id: "b", text: "[4, 8]" },
          { id: "c", text: "[2, 4]" },
          { id: "d", text: "[]" },
        ],
        correct: ["b"],
        explanation:
          "The `if` clause filters first, keeping 2 and 4, and then each kept value is doubled. The result is `[4, 8]`.",
      },
      {
        id: "py-concat",
        type: "true-false",
        topic: "Types",
        difficulty: "Beginner",
        prompt: 'In Python 3, evaluating `"3" + 4` raises a TypeError.',
        choices: [
          { id: "a", text: "True" },
          { id: "b", text: "False" },
        ],
        correct: ["a"],
        explanation:
          "Python does not silently convert the number. Concatenation needs two strings, so you would write `\"3\" + str(4)` instead.",
      },
      {
        id: "py-with",
        type: "multiple-choice",
        topic: "Files",
        difficulty: "Beginner",
        prompt:
          "Which approach closes a file even if an exception is raised while reading it?",
        choices: [
          { id: "a", text: "`open(path).read()`" },
          { id: "b", text: "`with open(path) as handle: handle.read()`" },
          { id: "c", text: "`handle = open(path)` then read" },
          { id: "d", text: "`path.read()`" },
        ],
        correct: ["b"],
        explanation:
          "The `with` statement is a context manager: it closes the file when the block ends, including when an exception leaves the block.",
      },
    ],
  },
  {
    slug: "javascript-essentials",
    title: "JavaScript essentials",
    description:
      "Types, array methods, default parameters and the parts of equality that trip people up.",
    language: "JavaScript",
    topic: "JavaScript",
    difficulty: "Beginner",
    minutes: 6,
    questions: [
      {
        id: "js-typeof-null",
        type: "multiple-choice",
        topic: "Types",
        difficulty: "Beginner",
        prompt: "What is the value of `typeof null`?",
        choices: [
          { id: "a", text: '"null"' },
          { id: "b", text: '"object"' },
          { id: "c", text: '"undefined"' },
          { id: "d", text: '"boolean"' },
        ],
        correct: ["b"],
        explanation:
          'It is `"object"`, a bug kept for backwards compatibility since the first JavaScript engine. Use `value === null` to test for null.',
      },
      {
        id: "js-new-array",
        type: "multiple-select",
        topic: "Arrays",
        difficulty: "Beginner",
        prompt: "Which array methods return a new array?",
        choices: [
          { id: "a", text: "`map`" },
          { id: "b", text: "`filter`" },
          { id: "c", text: "`push`" },
          { id: "d", text: "`slice`" },
        ],
        correct: ["a", "b", "d"],
        explanation:
          "`map`, `filter` and `slice` return new arrays and leave the original alone. `push` mutates the array it is called on and returns the new length.",
      },
      {
        id: "js-sum",
        type: "predict-output",
        topic: "Loops",
        difficulty: "Beginner",
        prompt: "What is printed?",
        code: "let total = 0;\nfor (const n of [1, 2, 3]) total += n;\nconsole.log(total);",
        choices: [
          { id: "a", text: "3" },
          { id: "b", text: "6" },
          { id: "c", text: "123" },
          { id: "d", text: "undefined" },
        ],
        correct: ["b"],
        explanation:
          "`for...of` visits each value, and `+=` adds it to the running total: 1 + 2 + 3 is 6. The string `123` would require starting from an empty string.",
      },
      {
        id: "js-default-param",
        type: "code-understanding",
        topic: "Functions",
        difficulty: "Intermediate",
        prompt: "What does `add(3)` return?",
        code: "const add = (a, b = 2) => a + b;",
        choices: [
          { id: "a", text: "3" },
          { id: "b", text: "5" },
          { id: "c", text: "NaN" },
          { id: "d", text: "undefined" },
        ],
        correct: ["b"],
        explanation:
          "A default parameter is used only when the argument is missing or `undefined`, so `b` becomes 2 and the sum is 5.",
      },
      {
        id: "js-equality",
        type: "true-false",
        topic: "Operators",
        difficulty: "Intermediate",
        prompt:
          "The `==` operator compares two values without any type conversion.",
        choices: [
          { id: "a", text: "True" },
          { id: "b", text: "False" },
        ],
        correct: ["b"],
        explanation:
          '`==` performs type coercion, so `"5" == 5` is true. `===` compares value and type, which is why most codebases standardise on it.',
      },
      {
        id: "js-const",
        type: "multiple-choice",
        topic: "Variables",
        difficulty: "Beginner",
        prompt: "Which statement about `const` is correct?",
        choices: [
          { id: "a", text: "The binding cannot be reassigned." },
          { id: "b", text: "The value is deeply frozen." },
          { id: "c", text: "It must be declared inside a function." },
          { id: "d", text: "It cannot hold an object." },
        ],
        correct: ["a"],
        explanation:
          "`const` stops reassignment of the name. An object declared with `const` can still have its properties changed; use `Object.freeze` if you need immutability.",
      },
    ],
  },
  {
    slug: "html-css-foundations",
    title: "HTML and CSS foundations",
    description:
      "Semantic structure, accessibility, specificity and the box model in practice.",
    language: "HTML & CSS",
    topic: "Web",
    difficulty: "Beginner",
    minutes: 6,
    questions: [
      {
        id: "web-article",
        type: "multiple-choice",
        topic: "Semantics",
        difficulty: "Beginner",
        prompt:
          "Which element is the best fit for a self-contained blog post inside a page?",
        choices: [
          { id: "a", text: "`<section>`" },
          { id: "b", text: "`<article>`" },
          { id: "c", text: "`<div>`" },
          { id: "d", text: "`<aside>`" },
        ],
        correct: ["b"],
        explanation:
          "An `<article>` is content that would still make sense on its own, such as a post, a card or a comment. A `<section>` groups a themed part of a larger whole.",
      },
      {
        id: "web-semantic",
        type: "multiple-select",
        topic: "Semantics",
        difficulty: "Beginner",
        prompt: "Which of these are semantic landmark elements?",
        choices: [
          { id: "a", text: "`<nav>`" },
          { id: "b", text: "`<main>`" },
          { id: "c", text: "`<div>`" },
          { id: "d", text: "`<footer>`" },
        ],
        correct: ["a", "b", "d"],
        explanation:
          "`<nav>`, `<main>` and `<footer>` describe their role and are announced as landmarks. A `<div>` is a generic container with no meaning.",
      },
      {
        id: "web-box",
        type: "predict-output",
        topic: "Box model",
        difficulty: "Intermediate",
        prompt:
          "With `box-sizing: border-box`, what is the rendered width of this box?",
        code: ".box {\n  width: 200px;\n  padding: 20px;\n  border: 2px solid black;\n  box-sizing: border-box;\n}",
        choices: [
          { id: "a", text: "200px" },
          { id: "b", text: "244px" },
          { id: "c", text: "240px" },
          { id: "d", text: "160px" },
        ],
        correct: ["a"],
        explanation:
          "`border-box` includes padding and border inside the declared width, so the box stays 200px wide and the content area shrinks instead.",
      },
      {
        id: "web-flex",
        type: "code-understanding",
        topic: "Layout",
        difficulty: "Intermediate",
        prompt:
          "A flex row contains three items and uses `justify-content: space-between`. Where do they sit?",
        choices: [
          { id: "a", text: "All three are packed to the left." },
          { id: "b", text: "First at the start, last at the end, middle centred." },
          { id: "c", text: "All three are centred together." },
          { id: "d", text: "They stack vertically." },
        ],
        correct: ["b"],
        explanation:
          "`space-between` puts the first item at the start and the last at the end, then spreads the free space evenly between the items.",
      },
      {
        id: "web-alt",
        type: "true-false",
        topic: "Accessibility",
        difficulty: "Beginner",
        prompt:
          'An empty `alt` attribute (`alt=""`) is the correct choice for a purely decorative image.',
        choices: [
          { id: "a", text: "True" },
          { id: "b", text: "False" },
        ],
        correct: ["a"],
        explanation:
          'An empty `alt` tells screen readers to skip the image because it adds no information. Omitting `alt` entirely is different: the file name may be announced.',
      },
      {
        id: "web-specificity",
        type: "multiple-choice",
        topic: "Selectors",
        difficulty: "Intermediate",
        prompt: "Which selector wins when all four target the same element?",
        choices: [
          { id: "a", text: "`p`" },
          { id: "b", text: "`.card p`" },
          { id: "c", text: "`#main p`" },
          { id: "d", text: "`.card .title`" },
        ],
        correct: ["c"],
        explanation:
          "An id outweighs any number of classes, and classes outweigh element selectors. `#main p` has one id, so it wins.",
      },
    ],
  },
  {
    slug: "sql-queries",
    title: "SQL queries",
    description:
      "Filtering, grouping, joins and NULL — the clauses that decide what a query returns.",
    language: "SQL",
    topic: "SQL",
    difficulty: "Intermediate",
    minutes: 6,
    questions: [
      {
        id: "sql-where",
        type: "multiple-choice",
        topic: "Filtering",
        difficulty: "Beginner",
        prompt: "Which clause filters individual rows before grouping happens?",
        choices: [
          { id: "a", text: "`WHERE`" },
          { id: "b", text: "`HAVING`" },
          { id: "c", text: "`ORDER BY`" },
          { id: "d", text: "`LIMIT`" },
        ],
        correct: ["a"],
        explanation:
          "`WHERE` runs before `GROUP BY` and sees single rows. `HAVING` runs after grouping and filters whole groups by their aggregates.",
      },
      {
        id: "sql-aggregate",
        type: "multiple-select",
        topic: "Aggregation",
        difficulty: "Beginner",
        prompt: "Which of these are aggregate functions?",
        choices: [
          { id: "a", text: "`COUNT`" },
          { id: "b", text: "`SUM`" },
          { id: "c", text: "`ORDER BY`" },
          { id: "d", text: "`AVG`" },
        ],
        correct: ["a", "b", "d"],
        explanation:
          "`COUNT`, `SUM` and `AVG` collapse many rows into one value. `ORDER BY` is a clause that sorts the result rather than a function.",
      },
      {
        id: "sql-count",
        type: "predict-output",
        topic: "Filtering",
        difficulty: "Beginner",
        prompt:
          "The `courses` table has 5 rows: 2 Beginner, 2 Intermediate and 1 Advanced. What does this query return?",
        code: "SELECT COUNT(*)\nFROM courses\nWHERE level = 'Beginner';",
        choices: [
          { id: "a", text: "5" },
          { id: "b", text: "2" },
          { id: "c", text: "1" },
          { id: "d", text: "3" },
        ],
        correct: ["b"],
        explanation:
          "`WHERE` keeps only the two Beginner rows, and `COUNT(*)` counts the rows that survived the filter.",
      },
      {
        id: "sql-having",
        type: "code-understanding",
        topic: "Aggregation",
        difficulty: "Intermediate",
        prompt: "What does this query return?",
        code: "SELECT level, COUNT(*) AS course_count\nFROM courses\nGROUP BY level\nHAVING COUNT(*) > 2;",
        choices: [
          { id: "a", text: "Every level with its count." },
          { id: "b", text: "Only levels that have more than two courses." },
          { id: "c", text: "Only the two largest levels." },
          { id: "d", text: "An error, because WHERE is missing." },
        ],
        correct: ["b"],
        explanation:
          "`HAVING` filters groups after aggregation, so only levels whose `COUNT(*)` exceeds 2 remain.",
      },
      {
        id: "sql-null",
        type: "true-false",
        topic: "NULL",
        difficulty: "Intermediate",
        prompt: "In SQL, `NULL = NULL` evaluates to true.",
        choices: [
          { id: "a", text: "True" },
          { id: "b", text: "False" },
        ],
        correct: ["b"],
        explanation:
          "NULL means unknown, and comparing two unknowns gives unknown, not true. Use `IS NULL` or `IS NOT NULL` to test for missing values.",
      },
      {
        id: "sql-join",
        type: "multiple-choice",
        topic: "Joins",
        difficulty: "Intermediate",
        prompt:
          "Which join keeps every row from the left table, even when the right table has no match?",
        choices: [
          { id: "a", text: "`INNER JOIN`" },
          { id: "b", text: "`LEFT JOIN`" },
          { id: "c", text: "`CROSS JOIN`" },
          { id: "d", text: "`RIGHT JOIN`" },
        ],
        correct: ["b"],
        explanation:
          "A `LEFT JOIN` returns all left rows, filling the right-hand columns with NULL when there is no match. An `INNER JOIN` drops those rows.",
      },
    ],
  },
];

export function getPracticeQuizSet(slug: string): PracticeQuizSet | undefined {
  return practiceQuizSets.find((set) => set.slug === slug);
}
