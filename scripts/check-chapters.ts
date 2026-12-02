/**
 * Every lesson must appear in exactly one chapter of its course, otherwise it
 * disappears from the lesson sidebar. Run with `bun scripts/check-chapters.ts`.
 */
import { courses } from "../lib/courses";
import { chaptersByCourse, chaptersOf } from "../lib/chapters";

let failures = 0;

for (const course of courses) {
  const plan = chaptersByCourse[course.slug];
  if (!plan) {
    console.log(`! ${course.slug}: no chapters defined`);
    failures++;
    continue;
  }

  const slugs = plan.flatMap((chapter) => chapter.lessons);
  const seen = new Set<string>();
  for (const slug of slugs) {
    if (seen.has(slug)) {
      console.log(`! ${course.slug}: "${slug}" listed twice`);
      failures++;
    }
    seen.add(slug);
    if (!course.lessons.some((lesson) => lesson.slug === slug)) {
      console.log(`! ${course.slug}: chapter lists unknown lesson "${slug}"`);
      failures++;
    }
  }

  for (const lesson of course.lessons) {
    if (!seen.has(lesson.slug)) {
      console.log(`! ${course.slug}: lesson "${lesson.slug}" is in no chapter`);
      failures++;
    }
  }

  const resolved = chaptersOf(course).flatMap((chapter) =>
    chapter.lessons.map((lesson) => lesson.slug),
  );

  if (resolved.length !== course.lessons.length) {
    console.log(
      `! ${course.slug}: sidebar shows ${resolved.length} of ${course.lessons.length} lessons`,
    );
    failures++;
  }
}

const chapterCount = Object.values(chaptersByCourse).reduce(
  (total, plan) => total + plan.length,
  0,
);

if (failures > 0) {
  console.error(`chapters: ${failures} problem(s)`);
  process.exit(1);
}

console.log(
  `chapters: ${courses.length} courses, ${chapterCount} chapters, every lesson covered`,
);
