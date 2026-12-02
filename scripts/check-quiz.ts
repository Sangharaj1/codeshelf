/**
 * Open-answer audit for quizzes:
 *  - the correct option must sit at A–D without clustering (counts differ by ≤1)
 *  - options whose length gives the answer away are reported
 *
 * Run with: bun scripts/check-quiz.ts
 */
import { courses } from "@/lib/courses";
import { balancedSlot, prepareQuestion } from "@/lib/quiz";
import { getQuiz } from "@/lib/quiz";

type Prepared = { answer: number; options: string[]; question: string };

let unbalanced = 0;
let lengthFlags = 0;
const lengthByCourse = new Map<string, number>();

function audit(course: string, label: string, questions: Prepared[]) {
  if (questions.length < 2) return;
  const counts = [0, 0, 0, 0];
  for (const question of questions) counts[question.answer] += 1;
  const spread = Math.max(...counts) - Math.min(...counts);
  if (spread > 1) {
    unbalanced += 1;
    console.log(
      `UNBALANCED ${course} ${label}: ${counts.join("/")} (spread ${spread})`,
    );
  }

  for (const question of questions) {
    const correct = question.options[question.answer] ?? "";
    const wrong = question.options.filter((_, index) => index !== question.answer);
    const longestWrong = Math.max(...wrong.map((option) => option.length));
    if (correct.length > longestWrong && correct.length - longestWrong > 15) {
      lengthFlags += 1;
      lengthByCourse.set(course, (lengthByCourse.get(course) ?? 0) + 1);
    }
  }
}

for (const course of courses) {
  for (const lesson of course.lessons) {
    audit(course.slug, lesson.slug, getQuiz(course.slug, lesson.slug));
  }
  if (course.test) {
    audit(
      course.slug,
      "test",
      course.test.map((item, index) =>
        prepareQuestion(
          item.question,
          item.options,
          item.answer,
          item.explanation,
          balancedSlot(index, item.options.length, course.slug),
        ),
      ),
    );
  }
}

console.log(`\nunbalanced quizzes: ${unbalanced}`);
console.log(`answers that are the longest option by 15+ chars: ${lengthFlags}`);
console.log(
  [...lengthByCourse.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([course, count]) => ` ${course}: ${count}`)
    .join("\n"),
);
process.exit(unbalanced > 0 ? 1 : 0);
