"use client";

import { useEffect } from "react";
import { lessonKey, setLast } from "@/lib/progress";

export function LessonVisit({
  courseSlug,
  lessonSlug,
}: {
  courseSlug: string;
  lessonSlug: string;
}) {
  useEffect(() => {
    setLast(lessonKey(courseSlug, lessonSlug));
  }, [courseSlug, lessonSlug]);

  return null;
}
