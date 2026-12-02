import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PathSteps } from "@/components/PathSteps";
import {
  availableStepCount,
  getPath,
  paths,
  pathLessonCount,
  toPathView,
} from "@/lib/paths";
import { plural } from "@/lib/text";

// See app/page.tsx: prerendered content pages can outlive a deploy in the CDN.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) return { title: "Path not found" };
  return {
    title: `${path.title} path`,
    description: path.summary,
  };
}

export default async function PathPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) notFound();

  const view = toPathView(path);
  const others = paths.filter((item) => item.slug !== path.slug);

  return (
    <main>
      <section className="course-hero">
        <div className="shell">
          <p className="crumb">
            <Link href="/paths">Paths</Link> / {path.title}
          </p>
          <h1>{path.title}</h1>
          <p>{path.summary}</p>
          <div className="course-hero-meta">
            <span className="meta-tag">
              {plural(availableStepCount(path), "step")}
            </span>
            <span className="meta-tag">
              {plural(pathLessonCount(path), "lesson")}
            </span>
            <span className="meta-tag">Progress saved in your browser</span>
          </div>
        </div>
      </section>

      <section className="shell path-layout">
        <PathSteps path={view} />

        <aside className="path-aside">
          <div className="panel">
            <h2>Who it is for</h2>
            <p className="panel-text">{path.audience}</p>
          </div>

          <div className="panel">
            <h2>Where it leads</h2>
            <p className="panel-text">{path.outcome}</p>
          </div>

          <div className="panel">
            <h2>Other paths</h2>
            <ul className="outcomes">
              {others.map((item) => (
                <li key={item.slug}>
                  <span className="check" aria-hidden="true">
                    →
                  </span>
                  <Link href={`/paths/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/courses" className="btn btn-ghost">
            Browse every course
          </Link>
        </aside>
      </section>
    </main>
  );
}
