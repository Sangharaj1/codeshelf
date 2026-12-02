"use client";

import { useMemo, useState } from "react";
import type { Course, Level } from "@/lib/types";
import { categories, courseMinutes, levels } from "@/lib/courses";
import { plural } from "@/lib/text";
import { CourseCard } from "@/components/CourseCard";

export function Catalog({
  courses,
  initialQuery = "",
  initialCategory = "",
  initialLevel = "",
}: {
  courses: Course[];
  initialQuery?: string;
  initialCategory?: string;
  initialLevel?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState(initialLevel);
  const [sort, setSort] = useState<"popular" | "duration" | "name">("popular");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return courses.filter((course) => {
      if (category && course.category !== category) return false;
      if (level && course.level !== level) return false;
      if (!needle) return true;

      const haystack = [
        course.title,
        course.slug,
        course.blurb,
        course.description,
        course.category,
        course.level,
        ...course.tags,
        ...course.lessons.map((lesson) => lesson.title),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [courses, query, category, level]);

  const visible = useMemo(() => {
    const list = [...filtered];
    if (sort === "name") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "duration") {
      list.sort((a, b) => courseMinutes(a) - courseMinutes(b));
    } else {
      list.sort((a, b) => b.lessons.length - a.lessons.length);
    }
    return list;
  }, [filtered, sort]);

  return (
    <div>
      <div className="catalog-bar">
        <div className="search-field">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by language, topic or lesson…"
            aria-label="Search courses"
          />
        </div>
        <label className="catalog-sort">
          <span>Sort</span>
          <select
            value={sort}
            onChange={(event) =>
              setSort(event.target.value as "popular" | "duration" | "name")
            }
            aria-label="Sort courses"
          >
            <option value="popular">Most lessons</option>
            <option value="duration">Shortest first</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
        <div className="chip-row" role="group" aria-label="Filter by category">
          <button
            type="button"
            className="chip"
            aria-pressed={category === ""}
            onClick={() => setCategory("")}
          >
            All topics
          </button>
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              className="chip"
              aria-pressed={category === item.name}
              onClick={() => setCategory(item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="chip-row" role="group" aria-label="Filter by level">
        <button
          type="button"
          className="chip"
          aria-pressed={level === ""}
          onClick={() => setLevel("")}
        >
          Any level
        </button>
        {levels.map((item: Level) => (
          <button
            key={item}
            type="button"
            className="chip"
            aria-pressed={level === item}
            onClick={() => setLevel(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="catalog-note" style={{ marginTop: 20 }}>
        {filtered.length === courses.length ? (
          <span>
            All <strong>{courses.length}</strong>{" "}
            {courses.length === 1 ? "course" : "courses"}
          </span>
        ) : (
          <span>
            <strong>{filtered.length}</strong> of{" "}
            {plural(courses.length, "course")}
          </span>
        )}
        {(query || category || level) && (
          <button
            type="button"
            className="chip"
            onClick={() => {
              setQuery("");
              setCategory("");
              setLevel("");
            }}
          >
            Clear filters
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>
            Nothing matched that search. Try a language name, a topic like
            &ldquo;async&rdquo;, or clear the filters.
          </p>
        </div>
      ) : (
        <div className="grid-cards" style={{ marginTop: 16 }}>
          {visible.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
