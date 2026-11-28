import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { courses, stats } from "@/lib/courses";
import { plural } from "@/lib/text";

export const metadata: Metadata = {
  title: "All courses",
  description:
    "Browse every course in the library: programming languages, web development, computer science, databases, and developer tooling.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; level?: string }>;
}) {
  const params = await searchParams;

  return (
    <main>
      <section className="page-head">
        <div className="shell">
          <span className="eyebrow">The library</span>
          <h1>All courses</h1>
          <p>
            {plural(stats.courses, "course")} and{" "}
            {plural(stats.lessons, "lesson")} across {stats.languages}{" "}
            programming languages, the web platform, computer
            science, databases and the tools around them. Everything is
            self-paced and free.
          </p>
        </div>
      </section>

      <section className="catalog">
        <div className="shell">
          <Catalog
            courses={courses}
            initialQuery={params.q ?? ""}
            initialCategory={params.category ?? ""}
            initialLevel={params.level ?? ""}
          />
        </div>
      </section>
    </main>
  );
}
