export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Category =
  | "Programming Languages"
  | "Web Development"
  | "Computer Science"
  | "Data & Databases"
  | "Tools & Practice";

export interface Lesson {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  content: string;
}

/** One question in the end-of-course test, tied to the lesson it checks. */
export type CourseTestQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  lesson: string;
};

export interface Course {
  slug: string;
  title: string;
  glyph: string;
  category: Category;
  level: Level;
  blurb: string;
  description: string;
  /** Who the course is for; shown on the course page when present. */
  audience?: string;
  tags: string[];
  outcomes: string[];
  lessons: Lesson[];
  /** 15–20 mixed questions covering the whole course. */
  test?: CourseTestQuestion[];
  /** One-page printable revision sheet, rendered as markdown. */
  cheatSheet?: string;
  /** One-line introduction printed above a cheat sheet. */
  cheatSheetIntro?: string;
}
