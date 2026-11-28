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

export interface Course {
  slug: string;
  title: string;
  glyph: string;
  category: Category;
  level: Level;
  blurb: string;
  description: string;
  tags: string[];
  outcomes: string[];
  lessons: Lesson[];
}
