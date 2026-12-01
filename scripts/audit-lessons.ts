import { courses } from "../lib/courses";
import { exerciseHelpData } from "../content/practice-data";
import { quizData } from "../content/quiz-data";

type Row = {
  key: string;
  course: string;
  minutes: number;
  summary: number;
  why: boolean;
  mistakes: boolean;
  notice: boolean;
  interview: boolean;
  docs: boolean;
  exercise: boolean;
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
      course: course.slug,
      minutes: lesson.minutes,
      summary: lesson.summary.trim().length,
      why: /##\s+Why this matters/i.test(lesson.content),
      mistakes: /##\s+Common mistakes/i.test(lesson.content),
      notice: /##\s+What to notice/i.test(lesson.content),
      interview: /##\s+Interview corner/i.test(lesson.content),
      docs: /\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(lesson.content),
      exercise: /##\s+Exercise/i.test(lesson.content),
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
  why: rows.filter((r) => !r.why),
  mistakes: rows.filter((r) => !r.mistakes),
  interview: rows.filter((r) => !r.interview),
  docs: rows.filter((r) => !r.docs),
  minutes: rows.filter((r) => r.minutes < 12 || r.minutes > 25),
  summary: rows.filter((r) => r.summary < 20),
};

console.log(`lessons: ${rows.length}`);
console.log(`missing exercise: ${missing.exercise.length}`);
console.log(missing.exercise.map((r) => r.key).join("\n"));
console.log(`\nmissing "What to notice": ${missing.notice.length}`);
console.log(`missing hint: ${missing.hint.length}`);
console.log(`missing solution: ${missing.solution.length}`);
console.log(`quiz under 3: ${missing.quiz.length}`);

console.log("\nlesson template coverage (full standard):");
console.log(`missing "Why this matters": ${missing.why.length}`);
console.log(`missing "Common mistakes": ${missing.mistakes.length}`);
console.log(`missing "Interview corner": ${missing.interview.length}`);
console.log(`missing a docs link: ${missing.docs.length}`);
console.log(`reading time outside 12-25 min: ${missing.minutes.length}`);
console.log(`missing a real summary: ${missing.summary.length}`);

const byCourse = new Map<
  string,
  { total: number; why: number; mistakes: number; interview: number; docs: number }
>();
for (const row of rows) {
  const entry = byCourse.get(row.course) ?? {
    total: 0,
    why: 0,
    mistakes: 0,
    interview: 0,
    docs: 0,
  };
  entry.total += 1;
  if (!row.why) entry.why += 1;
  if (!row.mistakes) entry.mistakes += 1;
  if (!row.interview) entry.interview += 1;
  if (!row.docs) entry.docs += 1;
  byCourse.set(row.course, entry);
}

console.log("\nlessons missing a section, per course:");
for (const [slug, entry] of byCourse) {
  if (entry.why + entry.mistakes + entry.interview + entry.docs === 0) continue;
  console.log(
    ` ${slug}: why ${entry.why}/${entry.total}, mistakes ${entry.mistakes}/${entry.total}, interview ${entry.interview}/${entry.total}, docs ${entry.docs}/${entry.total}`,
  );
}

const noTest = courses.filter((course) => !course.test || course.test.length < 15);
const noSheet = courses.filter((course) => !course.cheatSheet);

console.log("\ncourse extras:");
console.log(`courses without a 15+ question test: ${noTest.length}`);
console.log(noTest.map((course) => ` ${course.slug}`).join("\n"));
console.log(`courses without a cheat sheet: ${noSheet.length}`);
console.log(noSheet.map((course) => ` ${course.slug}`).join("\n"));
