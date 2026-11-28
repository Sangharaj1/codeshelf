import { courses } from "../lib/courses";
import { exerciseHelpData } from "../content/practice-data";
import { quizData } from "../content/quiz-data";

type Row = {
  key: string;
  exercise: boolean;
  notice: boolean;
  hint: boolean;
  solution: boolean;
  quiz: number;
};

const rows: Row[] = [];

for (const course of courses) {
  for (const lesson of course.lessons) {
    const key = `${course.slug}/${lesson.slug}`;
    const help = exerciseHelpData[key];
    const quiz = quizData[key] ?? [];
    rows.push({
      key,
      exercise: /##\s+Exercise/i.test(lesson.content),
      notice: /What to notice/i.test(lesson.content),
      hint: Boolean(help?.hint && help.hint.length > 20),
      solution: Boolean(help?.solution && help.solution.length > 60),
      quiz: quiz.length,
    });
  }
}

const missing = {
  exercise: rows.filter((r) => !r.exercise),
  notice: rows.filter((r) => !r.notice),
  hint: rows.filter((r) => !r.hint),
  solution: rows.filter((r) => !r.solution),
  quiz: rows.filter((r) => r.quiz < 3),
};

console.log(`lessons: ${rows.length}`);
console.log(`missing exercise: ${missing.exercise.length}`);
console.log(missing.exercise.map((r) => r.key).join("\n"));
console.log(`\nmissing "What to notice": ${missing.notice.length}`);
console.log(`missing hint: ${missing.hint.length}`);
console.log(`missing solution: ${missing.solution.length}`);
console.log(`quiz under 3: ${missing.quiz.length}`);

const byCourse = new Map<string, { total: number; exercise: number }>();
for (const row of rows) {
  const slug = row.key.split("/")[0];
  const entry = byCourse.get(slug) ?? { total: 0, exercise: 0 };
  entry.total += 1;
  if (!row.exercise) entry.exercise += 1;
  byCourse.set(slug, entry);
}
console.log("\nlessons missing an exercise, per course:");
for (const [slug, entry] of byCourse) {
  if (entry.exercise > 0) console.log(` ${slug}: ${entry.exercise}/${entry.total}`);
}
