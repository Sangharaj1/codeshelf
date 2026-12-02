"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { LessonHeading } from "@/lib/lesson";

export function LessonToc({
  headings,
  courseSlug,
  related,
  onNavigate,
}: {
  headings: LessonHeading[];
  courseSlug: string;
  related: { slug: string; title: string; minutes: number }[];
  onNavigate?: () => void;
}) {
  const signature = headings.map((heading) => heading.id).join(" ");
  const [active, setActive] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const ids = signature ? signature.split(" ") : [];
    if (ids.length === 0) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [signature]);

  return (
    <div className="toc-inner">
      {headings.length > 0 && (
        <nav aria-labelledby="toc-title">
          <p className="toc-title" id="toc-title">
            On this page
          </p>
          <ol className="toc-list">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={active === heading.id ? "active" : undefined}
                  aria-current={active === heading.id ? "location" : undefined}
                  onClick={onNavigate}
                >
                  {heading.text.replace(/[*`]/g, "")}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {related.length > 0 && (
        <div className="toc-related">
          <p className="toc-title">Related lessons</p>
          <ul>
            {related.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={`/courses/${courseSlug}/${lesson.slug}`}
                  onClick={onNavigate}
                >
                  {lesson.title}
                </Link>
                <span>{lesson.minutes} min</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
