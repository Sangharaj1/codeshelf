import type { Category, Course, Level } from "./types";

import { python } from "@/content/python";
import { javascript } from "@/content/javascript";
import { typescript } from "@/content/typescript";
import { java } from "@/content/java";
import { c } from "@/content/c";
import { cpp } from "@/content/cpp";
import { csharp } from "@/content/csharp";
import { go } from "@/content/go";
import { rust } from "@/content/rust";
import { php } from "@/content/php";
import { ruby } from "@/content/ruby";
import { kotlin } from "@/content/kotlin";
import { swift } from "@/content/swift";
import { htmlCss } from "@/content/html-css";
import { react } from "@/content/react";
import { nodejs } from "@/content/nodejs";
import { sql } from "@/content/sql";
import { dsa } from "@/content/dsa";
import { git } from "@/content/git";
import { linuxBash } from "@/content/linux-bash";

export const courses: Course[] = [
  python,
  javascript,
  typescript,
  java,
  c,
  cpp,
  csharp,
  go,
  rust,
  php,
  ruby,
  kotlin,
  swift,
  htmlCss,
  react,
  nodejs,
  sql,
  dsa,
  git,
  linuxBash,
];

export const categories: {
  name: Category;
  icon: string;
  blurb: string;
}[] = [
  {
    name: "Programming Languages",
    icon: "{ }",
    blurb: "Syntax, types and idioms across thirteen languages.",
  },
  {
    name: "Web Development",
    icon: "</>",
    blurb: "HTML, CSS, React, Node and the request/response cycle.",
  },
  {
    name: "Computer Science",
    icon: "O(n)",
    blurb: "Algorithms, complexity and the structures behind them.",
  },
  {
    name: "Data & Databases",
    icon: "SQL",
    blurb: "Query, model and index the data your software runs on.",
  },
  {
    name: "Tools & Practice",
    icon: "$_",
    blurb: "Git, the shell and the workflow around the code.",
  },
];

export const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const course = getCourse(courseSlug);
  if (!course) return undefined;
  const index = course.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return undefined;
  return { course, lesson: course.lessons[index], index };
}

export function courseMinutes(course: Course): number {
  return course.lessons.reduce((total, lesson) => total + lesson.minutes, 0);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
}

export const stats = {
  courses: courses.length,
  lessons: courses.reduce((total, course) => total + course.lessons.length, 0),
  minutes: courses.reduce((total, course) => total + courseMinutes(course), 0),
  languages: courses.filter((c) => c.category === "Programming Languages")
    .length,
};
