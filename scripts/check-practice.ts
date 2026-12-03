/**
 * Audits the practice library, quiz bank and chapter assessments:
 *  - unique, complete exercises with real tests, hints and solutions
 *  - executable languages carry tests; specification-only ones carry none
 *  - typed quiz keys point at existing choices and have explanations
 *  - every chapter used by an assessment actually has questions
 *  - every related lesson exists in its course
 *
 * Run with: bun scripts/check-practice.ts
 */
import { courses } from "@/lib/courses";
import { chaptersOf } from "@/lib/chapters";
import { getQuiz } from "@/lib/quiz";
import { practiceExercises } from "@/content/exercises";
import { practiceQuizSets } from "@/content/practice-quiz-data";
import { isExecutable } from "@/lib/exercises";

const problems: string[] = [];
const slugs = new Set<string>();

const courseLessons = new Map(
  courses.map((course) => [
    course.slug,
    new Set(course.lessons.map((lesson) => lesson.slug)),
  ]),
);

function requireText(value: string | undefined, label: string) {
  if (!value || !value.trim()) problems.push(`${label}: empty`);
}

for (const exercise of practiceExercises) {
  const label = `exercise ${exercise.slug}`;
  if (slugs.has(exercise.slug)) problems.push(`${label}: duplicate slug`);
  slugs.add(exercise.slug);

  requireText(exercise.title, `${label} title`);
  requireText(exercise.summary, `${label} summary`);
  requireText(exercise.objective, `${label} objective`);
  requireText(exercise.description, `${label} description`);
  requireText(exercise.solution.code, `${label} solution code`);
  requireText(exercise.solution.explanation, `${label} solution explanation`);
  requireText(exercise.starter, `${label} starter`);

  if (!/^[a-z0-9-]+$/.test(exercise.slug)) {
    problems.push(`${label}: slug is not kebab-case`);
  }
  if (exercise.hints.length < 2) problems.push(`${label}: fewer than 2 hints`);
  if (exercise.constraints.length < 2) {
    problems.push(`${label}: fewer than 2 constraints`);
  }
  if (exercise.examples.length < 1) problems.push(`${label}: no examples`);
  if (!["Beginner", "Intermediate", "Advanced"].includes(exercise.difficulty)) {
    problems.push(`${label}: bad difficulty ${exercise.difficulty}`);
  }

  const lessons = courseLessons.get(exercise.related.course);
  if (!lessons) {
    problems.push(`${label}: unknown course ${exercise.related.course}`);
  } else if (!lessons.has(exercise.related.lesson)) {
    problems.push(
      `${label}: related lesson ${exercise.related.course}/${exercise.related.lesson} does not exist`,
    );
  }

  const runnable = isExecutable(exercise.language);
  if (runnable) {
    const tests = exercise.tests ?? exercise.domChecks ?? [];
    if (tests.length === 0) problems.push(`${label}: runnable but has no tests`);
    if (exercise.tests) {
      if (!exercise.functionName) problems.push(`${label}: tests without a function name`);
      for (const test of exercise.tests) {
        if (!test.label.trim()) problems.push(`${label}: test without a label`);
        if (!Array.isArray(test.args)) problems.push(`${label}: test args not an array`);
        if (test.expected === undefined) {
          problems.push(`${label}: test "${test.label}" has no expected value`);
        }
      }
    }
    if (exercise.domChecks) {
      for (const check of exercise.domChecks) {
        if (!check.label.trim() || !check.expression.trim()) {
          problems.push(`${label}: incomplete DOM check`);
        }
        if (!check.expectation.trim()) {
          problems.push(`${label}: DOM check "${check.label}" has no expectation`);
        }
      }
    }
    if (!exercise.tests && !exercise.domChecks) {
      problems.push(`${label}: no tests or DOM checks`);
    }
  } else {
    if (exercise.tests || exercise.domChecks) {
      problems.push(`${label}: not executable but declares tests`);
    }
    if (!exercise.examples.length) {
      problems.push(`${label}: specification-only exercises need examples`);
    }
  }

  if (exercise.variant) {
    if (exercise.variant.language === exercise.language) {
      problems.push(`${label}: variant repeats the primary language`);
    }
    requireText(exercise.variant.starter, `${label} variant starter`);
    requireText(exercise.variant.functionName, `${label} variant function`);
    requireText(exercise.variant.solution.code, `${label} variant solution`);
    if (exercise.variant.language !== "javascript" && exercise.variant.language !== "python") {
      problems.push(`${label}: variant language cannot run in the browser`);
    }
  }
}

const quizIds = new Set<string>();
const quizSlugs = new Set<string>();
let quizQuestions = 0;

for (const set of practiceQuizSets) {
  const setLabel = `quiz ${set.slug}`;
  if (quizSlugs.has(set.slug)) problems.push(`${setLabel}: duplicate slug`);
  quizSlugs.add(set.slug);
  if (set.questions.length < 4) problems.push(`${setLabel}: fewer than 4 questions`);
  requireText(set.title, `${setLabel} title`);
  requireText(set.description, `${setLabel} description`);

  for (const question of set.questions) {
    quizQuestions += 1;
    const label = `${setLabel} / ${question.id}`;
    if (quizIds.has(question.id)) problems.push(`${label}: duplicate question id`);
    quizIds.add(question.id);
    requireText(question.prompt, `${label} prompt`);
    requireText(question.explanation, `${label} explanation`);
    requireText(question.topic, `${label} topic`);

    if (question.choices.length < 2) problems.push(`${label}: fewer than 2 choices`);
    const choiceIds = new Set(question.choices.map((choice) => choice.id));
    if (choiceIds.size !== question.choices.length) {
      problems.push(`${label}: duplicate choice ids`);
    }
    if (question.correct.length === 0) problems.push(`${label}: no correct choice`);
    for (const id of question.correct) {
      if (!choiceIds.has(id)) problems.push(`${label}: correct id ${id} not found`);
    }
    if (new Set(question.correct).size !== question.correct.length) {
      problems.push(`${label}: repeated correct choice`);
    }

    const types = [
      "multiple-choice",
      "multiple-select",
      "true-false",
      "predict-output",
      "code-understanding",
    ];
    if (!types.includes(question.type)) problems.push(`${label}: bad type`);

    if (question.type === "multiple-select") {
      if (question.correct.length < 2) {
        problems.push(`${label}: multiple-select needs 2+ correct choices`);
      }
    } else if (question.correct.length !== 1) {
      problems.push(`${label}: single-answer type has ${question.correct.length} keys`);
    }

    if (question.type === "true-false") {
      if (question.choices.length !== 2) {
        problems.push(`${label}: true/false needs exactly 2 choices`);
      }
    }
    if (question.type === "predict-output" && !question.code) {
      problems.push(`${label}: predict-output has no code`);
    }
  }
}

const chaptersWithoutQuestions: string[] = [];
for (const course of courses) {
  for (const chapter of chaptersOf(course)) {
    const count = chapter.lessons.reduce(
      (sum, lesson) => sum + getQuiz(course.slug, lesson.slug).length,
      0,
    );
    if (count === 0) {
      chaptersWithoutQuestions.push(`${course.slug}/${chapter.title}`);
    }
  }
}

const byLanguage = new Map<string, number>();
for (const exercise of practiceExercises) {
  byLanguage.set(exercise.language, (byLanguage.get(exercise.language) ?? 0) + 1);
}

console.log(`exercises: ${practiceExercises.length}`);
console.log(
  `by language: ${[...byLanguage.entries()]
    .map(([language, count]) => `${language} ${count}`)
    .join(", ")}`,
);
console.log(`executable: ${practiceExercises.filter((item) => isExecutable(item.language)).length}`);
console.log(`quiz sets: ${practiceQuizSets.length}`);
console.log(`quiz questions: ${quizQuestions}`);
console.log(`chapters without a question bank: ${chaptersWithoutQuestions.length}`);
chaptersWithoutQuestions.slice(0, 8).forEach((entry) => console.log(` - ${entry}`));
console.log(`problems: ${problems.length}`);
problems.forEach((problem) => console.log(` - ${problem}`));

process.exit(problems.length > 0 ? 1 : 0);
