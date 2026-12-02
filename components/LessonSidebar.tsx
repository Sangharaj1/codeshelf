"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Course } from "@/lib/types";
import { chaptersOf } from "@/lib/chapters";
import { plural } from "@/lib/text";
import {
  PROGRESS_EVENT,
  lessonKey,
  readProgress,
  type ProgressMap,
} from "@/lib/progress";

export function LessonSidebar({
  course,
  currentSlug,
  onNavigate,
}: {
  course: Course;
  currentSlug: string;
  onNavigate?: () => void;
}) {
  const [progress, setProgress] = useState<ProgressMap>({});
  const chapters = useMemo(() => chaptersOf(course), [course]);

  const currentChapter = chapters.find((chapter) =>
    chapter.lessons.some((lesson) => lesson.slug === currentSlug),
  );
  const [open, setOpen] = useState<string[]>(() =>
    currentChapter ? [currentChapter.title] : chapters.map((c) => c.title),
  );

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Following a lesson link keeps its chapter open on the next page.
  useEffect(() => {
    const chapter = chapters.find((item) =>
      item.lessons.some((lesson) => lesson.slug === currentSlug),
    );
    if (!chapter) return;
    setOpen((current) =>
      current.includes(chapter.title) ? current : [...current, chapter.title],
    );
  }, [chapters, currentSlug]);

  const done = course.lessons.filter(
    (lesson) => progress[lessonKey(course.slug, lesson.slug)],
  ).length;
  const percent = course.lessons.length
    ? Math.round((done / course.lessons.length) * 100)
    : 0;

  const toggle = (title: string) =>
    setOpen((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    );

  return (
    <div className="lesson-sidebar-inner">
      <p className="sidebar-eyebrow">Course</p>
      <Link
        href={`/courses/${course.slug}`}
        className="sidebar-course"
        onClick={onNavigate}
      >
        {course.title}
      </Link>
      <p className="sidebar-sub">
        {plural(course.lessons.length, "lesson")} · {course.level}
      </p>

      <div className="sidebar-progress">
        <div className="progress-label">
          <span>
            {done} of {course.lessons.length} complete
          </span>
          <span>{percent}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label={`${course.title} progress`}
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <nav className="chapter-list" aria-label={`${course.title} chapters`}>
        {chapters.map((chapter, chapterIndex) => {
          const expanded = open.includes(chapter.title);
          const listId = `chapter-${chapterIndex}`;
          const chapterDone = chapter.lessons.filter(
            (lesson) => progress[lessonKey(course.slug, lesson.slug)],
          ).length;

          return (
            <div className="chapter" key={`${chapter.title}-${chapterIndex}`}>
              <button
                type="button"
                className="chapter-toggle"
                aria-expanded={expanded}
                aria-controls={listId}
                onClick={() => toggle(chapter.title)}
              >
                <span className="chapter-chevron" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
                <span className="chapter-title">{chapter.title}</span>
                <span className="chapter-count">
                  {chapterDone}/{chapter.lessons.length}
                </span>
              </button>

              <div
                className="chapter-lessons"
                id={listId}
                hidden={!expanded}
              >
                {chapter.lessons.map((lesson) => {
                  const index = course.lessons.findIndex(
                    (item) => item.slug === lesson.slug,
                  );
                  const isDone = Boolean(
                    progress[lessonKey(course.slug, lesson.slug)],
                  );
                  const isCurrent = lesson.slug === currentSlug;
                  return (
                    <Link
                      key={lesson.slug}
                      href={`/courses/${course.slug}/${lesson.slug}`}
                      className="sidebar-link"
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={onNavigate}
                    >
                      <em aria-hidden="true">
                        {isDone
                          ? "✓"
                          : String(index + 1).padStart(2, "0")}
                      </em>
                      <span>{lesson.title}</span>
                      {isDone && <span className="sr-only">Completed</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-links">
        <Link href={`/courses/${course.slug}`} onClick={onNavigate}>
          Course overview
        </Link>
        {course.test?.length ? (
          <Link href={`/courses/${course.slug}/test`} onClick={onNavigate}>
            Course test · {course.test.length} questions
          </Link>
        ) : null}
        {course.cheatSheet ? (
          <Link href={`/courses/${course.slug}/cheatsheet`} onClick={onNavigate}>
            Printable cheat sheet
          </Link>
        ) : null}
      </div>
    </div>
  );
}
