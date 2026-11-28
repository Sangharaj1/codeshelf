import { courses } from "../lib/courses";
import { exerciseHelpData } from "../content/practice-data";
import { quizData } from "../content/quiz-data";

const problems: string[] = [];
const lessons: string[] = [];

for (const course of courses) {
  for (const lesson of course.lessons) {
    const key = `${course.slug}/${lesson.slug}`;
    lessons.push(key);
    if (!exerciseHelpData[key]) problems.push(`missing practice: ${key}`);
    const rows = quizData[key];
    if (!rows) {
      problems.push(`missing quiz: ${key}`);
      continue;
    }
    if (rows.length !== 3) problems.push(`quiz count ${rows.length}: ${key}`);
    rows.forEach((row, index) => {
      const parts = row.split("|");
      if (parts.length !== 7) {
        problems.push(`quiz fields ${parts.length}: ${key} #${index + 1}`);
        return;
      }
      const answer = Number(parts[5]);
      if (!Number.isInteger(answer) || answer < 0 || answer > 3) {
        problems.push(`quiz answer ${parts[5]}: ${key} #${index + 1}`);
      }
      if (!parts[6].trim()) problems.push(`quiz explanation: ${key} #${index + 1}`);
      if (!parts[0].trim()) problems.push(`quiz question: ${key} #${index + 1}`);
    });
  }
}

const extraPractice = Object.keys(exerciseHelpData).filter((key) => !lessons.includes(key));
const extraQuiz = Object.keys(quizData).filter((key) => !lessons.includes(key));

console.log(`courses: ${courses.length}`);
console.log(`lessons: ${lessons.length}`);
console.log(`practice entries: ${Object.keys(exerciseHelpData).length}`);
console.log(`quiz lessons: ${Object.keys(quizData).length}`);
console.log(`quiz rows: ${Object.values(quizData).reduce((n, rows) => n + rows.length, 0)}`);
console.log(`problems: ${problems.length}`);
problems.forEach((problem) => console.log(` - ${problem}`));
console.log(`extra practice keys: ${extraPractice.length}`, extraPractice.slice(0, 5));
console.log(`extra quiz keys: ${extraQuiz.length}`, extraQuiz.slice(0, 5));
