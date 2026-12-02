import type { Metadata } from "next";
import Link from "next/link";
import { PathProgress } from "@/components/PathProgress";
import {
  availableStepCount,
  paths,
  pathLessonCount,
  toPathView,
} from "@/lib/paths";
import { plural } from "@/lib/text";

// See app/page.tsx: prerendered content pages can outlive a deploy in the CDN.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learning paths",
  description:
    "Ordered roadmaps for frontend, backend, interview preparation, Android and data/ML — each step linked to a real course you can start today.",
};

export default function PathsPage() {
  return (
    <main>
      <section className="page-head">
        <div className="shell">
          <span className="eyebrow">Roadmaps</span>
          <h1>Learning paths</h1>
          <p>
            Five ordered routes through the library. Each step points at a real
            course, progress is saved per path, and steps whose course is still
            being written are marked as coming soon.
          </p>
        </div>
      </section>

      <section className="catalog">
        <div className="shell">
          <div className="path-grid">
            {paths.map((path) => {
              const view = toPathView(path);
              return (
                <article key={path.slug} className="path-card">
                  <div className="path-card-top">
                    <span className="glyph" aria-hidden="true">
                      {path.glyph}
                    </span>
                    <span className="meta-tag">
                      {plural(availableStepCount(path), "step")}
                    </span>
                  </div>
                  <h2>
                    <Link href={`/paths/${path.slug}`}>{path.title}</Link>
                  </h2>
                  <p>{path.tagline}</p>
                  <p className="path-card-meta">
                    {plural(pathLessonCount(path), "lesson")} across the
                    available steps
                  </p>
                  <PathProgress path={view} showLabel={false} />
                  <Link
                    href={`/paths/${path.slug}`}
                    className="btn btn-ghost btn-sm"
                  >
                    Open path →
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
