"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import type { Course } from "@/lib/types";
import type { LessonHeading } from "@/lib/lesson";
import { LessonSidebar } from "@/components/LessonSidebar";
import { LessonToc } from "@/components/LessonToc";

type Drawer = "chapters" | "toc" | null;

/**
 * Three-column lesson frame: chapters on the left, the lesson in the middle,
 * on-this-page navigation on the right. Below 1200px the two side panels become
 * drawers opened by the toolbar, so the article keeps the full width.
 */
export function LessonLayout({
  course,
  currentSlug,
  headings,
  related,
  children,
}: {
  course: Course;
  currentSlug: string;
  headings: LessonHeading[];
  related: { slug: string; title: string; minutes: number }[];
  children: ReactNode;
}) {
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1200px)");
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawer(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  useEffect(() => {
    if (!compact) setDrawer(null);
  }, [compact]);

  const close = () => setDrawer(null);
  const chaptersOpen = drawer === "chapters";
  const tocOpen = drawer === "toc";

  return (
    <main className="lesson-frame">
      <div className="lesson-toolbar">
        <Link href={`/courses/${course.slug}`} className="toolbar-course">
          {course.title}
        </Link>
        <div className="toolbar-actions">
          <button
            type="button"
            className="toolbar-btn"
            aria-expanded={chaptersOpen}
            aria-controls="lesson-chapters"
            onClick={() => setDrawer(chaptersOpen ? null : "chapters")}
          >
            <span aria-hidden="true">☰</span> Chapters
          </button>
          <button
            type="button"
            className="toolbar-btn"
            aria-expanded={tocOpen}
            aria-controls="lesson-toc"
            onClick={() => setDrawer(tocOpen ? null : "toc")}
          >
            <span aria-hidden="true">§</span> On this page
          </button>
        </div>
      </div>

      <div className="lesson-shell">
        <aside
          id="lesson-chapters"
          className="lesson-sidebar"
          data-drawer={chaptersOpen ? "open" : "closed"}
          inert={compact && !chaptersOpen ? true : undefined}
        >
          <div className="drawer-bar">
            <span>Course chapters</span>
            <button
              type="button"
              className="drawer-close"
              onClick={close}
              aria-label="Close chapters"
            >
              ✕
            </button>
          </div>
          <LessonSidebar
            course={course}
            currentSlug={currentSlug}
            onNavigate={close}
          />
        </aside>

        <article className="lesson-main">{children}</article>

        <aside
          id="lesson-toc"
          className="lesson-toc"
          data-drawer={tocOpen ? "open" : "closed"}
          inert={compact && !tocOpen ? true : undefined}
        >
          <div className="drawer-bar">
            <span>On this page</span>
            <button
              type="button"
              className="drawer-close"
              onClick={close}
              aria-label="Close table of contents"
            >
              ✕
            </button>
          </div>
          <LessonToc
            headings={headings}
            courseSlug={course.slug}
            related={related}
            onNavigate={close}
          />
        </aside>
      </div>

      {drawer && (
        <button
          type="button"
          className="drawer-scrim"
          aria-label="Close navigation"
          onClick={close}
        />
      )}
    </main>
  );
}
