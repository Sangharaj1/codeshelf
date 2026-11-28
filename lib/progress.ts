export const PROGRESS_KEY = "codeshelf:progress:v1";
export const PROGRESS_EVENT = "codeshelf:progress";
export const LAST_KEY = "codeshelf:last:v1";

export type ProgressMap = Record<string, boolean>;

export function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

export function readProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as ProgressMap;
  } catch {
    return {};
  }
}

export function writeProgress(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Storage can be unavailable (private mode, quota). Progress just stays in memory.
  }
}

export function readLast(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LAST_KEY);
    return raw && raw.includes("/") ? raw : null;
  } catch {
    return null;
  }
}

export function setLast(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_KEY, key);
  } catch {
    // Storage unavailable; the resume card simply falls back to completed lessons.
  }
}

export function setLessonDone(key: string, done: boolean): void {
  const map = readProgress();
  if (done) {
    map[key] = true;
  } else {
    delete map[key];
  }
  writeProgress(map);
}
