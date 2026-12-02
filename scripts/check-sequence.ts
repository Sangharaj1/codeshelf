/**
 * Verifies the global course chain against the Interview & Placement path.
 * Run with: bun scripts/check-sequence.ts
 */
import { getCourse } from "@/lib/courses";
import { courseSequence } from "@/lib/sequence";
import { getPath } from "@/lib/paths";

let failed = false;

function check(condition: boolean, message: string) {
  if (condition) return;
  failed = true;
  console.error(`FAIL ${message}`);
}

for (const [slug, entry] of Object.entries(courseSequence)) {
  check(Boolean(getCourse(slug)), `${slug} is in the sequence but not a course`);
  if (entry.next) {
    check(
      Boolean(getCourse(entry.next)),
      `${slug} points at "${entry.next}", which is not a course`,
    );
  }
  for (const before of entry.before ?? []) {
    check(
      Boolean(getCourse(before)),
      `${slug} lists "${before}" as a prerequisite, but it does not exist`,
    );
  }
}

const expectedChain: [string, string][] = [
  ["dsa", "dsa-intermediate"],
  ["dsa-intermediate", "dsa-advanced"],
  ["dsa-advanced", "oop"],
  ["oop", "sql"],
  ["sql", "dbms-theory"],
  ["dbms-theory", "operating-systems"],
  ["operating-systems", "networks"],
  ["networks", "system-design"],
];

for (const [from, to] of expectedChain) {
  check(
    courseSequence[from]?.next === to,
    `${from} should point to ${to}, found ${courseSequence[from]?.next ?? "nothing"}`,
  );
}

const path = getPath("interview-prep");
check(Boolean(path), "the interview-prep path is missing");

if (path) {
  const orderedSlugs = path.steps.flatMap((step) => step.courses ?? []);
  const index = (slug: string) => orderedSlugs.indexOf(slug);
  check(index("dsa-advanced") !== -1, "DSA Advanced is missing from the path");
  check(
    index("dsa") < index("dsa-intermediate") &&
      index("dsa-intermediate") < index("dsa-advanced") &&
      index("dsa-advanced") < index("oop"),
    "the path does not order DSA Beginner → Intermediate → Advanced → OOP",
  );
}

console.log(
  `checked ${Object.keys(courseSequence).length} sequence entries and ${path?.steps.length ?? 0} interview steps`,
);
process.exit(failed ? 1 : 0);
