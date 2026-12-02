export type LessonHeading = {
  id: string;
  text: string;
  level: 2;
};

/** Turn a heading's text into a stable, URL-safe id. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * The `##` headings of a lesson body, in document order, with the same ids the
 * Markdown renderer gives them. Fenced code is skipped so a `# comment` inside
 * an example never turns into a table-of-contents entry.
 */
export function lessonHeadings(content: string): LessonHeading[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const headings: LessonHeading[] = [];
  const used = new Map<string, number>();
  let fence: string | null = null;

  for (const line of lines) {
    const fenceStart = line.match(/^(~~~+|```+)/);
    if (fenceStart) {
      if (!fence) {
        fence = fenceStart[1].slice(0, 3);
      } else if (line.startsWith(fence)) {
        fence = null;
      }
      continue;
    }
    if (fence) continue;

    const match = line.match(/^#{1,2}\s+(.+)$/);
    if (!match) continue;

    const text = match[1].trim();
    const base = headingId(text) || "section";
    const seen = used.get(base) ?? 0;
    used.set(base, seen + 1);
    headings.push({
      id: seen ? `${base}-${seen}` : base,
      text,
      level: 2,
    });
  }

  return headings;
}

const SKIP_OBJECTIVE =
  /^(further reading|next steps|where to go next|common mistakes|exercises?|practice|quiz|quick quiz|interview corner)$/i;

/**
 * A lesson's own section headings are the clearest available statement of what
 * it teaches, so the "what you'll learn" list is derived from them instead of
 * inventing new copy.
 */
export function lessonObjectives(headings: LessonHeading[]): string[] {
  return headings
    .map((heading) => heading.text.replace(/[*`]/g, "").trim())
    .filter((text) => text && !SKIP_OBJECTIVE.test(text));
}
