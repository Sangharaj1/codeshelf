"use client";

import { useEffect, useState } from "react";
import {
  PROGRESS_EVENT,
  lessonKey,
  readProgress,
  setLessonDone,
} from "@/lib/progress";

export function LessonComplete({
  courseSlug,
  lessonSlug,
}: {
  courseSlug: string;
  lessonSlug: string;
}) {
  const key = lessonKey(courseSlug, lessonSlug);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setDone(Boolean(readProgress()[key]));
      setReady(true);
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);

  return (
    <button
      type="button"
      className={done ? "btn btn-primary" : "btn btn-ghost"}
      onClick={() => {
        setLessonDone(key, !done);
        setDone(!done);
      }}
      aria-pressed={done}
    >
      {done ? "✓ Completed — mark as unread" : "Mark lesson complete"}
      <span aria-live="polite" className="sr-only">
        {ready && done ? "Lesson marked complete" : ""}
      </span>
    </button>
  );
}
