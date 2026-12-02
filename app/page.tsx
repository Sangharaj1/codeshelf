import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { ContinueLearning } from "@/components/ContinueLearning";
import { PathProgress } from "@/components/PathProgress";
import { categories, courses, courseMinutes, formatDuration, stats } from "@/lib/courses";
import { availableStepCount, paths, toPathView } from "@/lib/paths";
import { plural } from "@/lib/text";

// Content is data, so render per request. A prerendered page can keep being
// served from a previous deployment's cache after new content ships.
export const dynamic = "force-dynamic";

const featuredSlugs = ["python", "javascript", "html-css", "sql", "react", "dsa"];
const popularLanguageSlugs = [
  "python",
  "java",
  "javascript",
  "c",
  "cpp",
  "csharp",
  "php",
  "ruby",
  "typescript",
];

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course) => course !== undefined);

  const totalHours = Math.round(stats.minutes / 60);

  return (
    <main>
      <section className="hero">
        <div className="shell hero-inner">
          <div>
            <span className="eyebrow">Self-paced · Free study material</span>
            <h1>
              Learn to code.
              <br />
              <em>Build real skills.</em>
            </h1>
            <p className="hero-lead">
              Free programming tutorials, practical examples and interactive
              exercises to help you become a better developer.
            </p>

            <div className="hero-cta">
              <Link href="/courses" className="btn btn-primary">
                Explore courses
              </Link>
              <Link href="/courses?level=Beginner" className="btn btn-light">
                Start learning
              </Link>
            </div>

            <form className="hero-search" action="/courses" method="get">
              <input
                type="search"
                name="q"
                placeholder="Search: python, async, joins, pointers…"
                aria-label="Search courses"
              />
              <button type="submit" className="btn btn-primary">
                Find a course
              </button>
            </form>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong data-stat="courses">{stats.courses}</strong>
                <span>Courses</span>
              </div>
              <div className="hero-stat">
                <strong data-stat="lessons">{stats.lessons}</strong>
                <span>Lessons</span>
              </div>
              <div className="hero-stat">
                <strong>{totalHours}h</strong>
                <span>Study material</span>
              </div>
              <div className="hero-stat">
                <strong>{stats.languages}</strong>
                <span>Languages</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-panel-head">
              <span>Start here</span>
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="hero-list">
              {featured.map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="hero-list-row"
                >
                  <span>
                    <span className="dot-badge" aria-hidden="true">
                      {course.glyph}
                    </span>
                    {course.title}
                  </span>
                  <small>
                    {plural(course.lessons.length, "lesson")} ·{" "}
                    {formatDuration(courseMinutes(course))}
                  </small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="shell resume-slot">
        <ContinueLearning
          catalog={courses.map((course) => ({
            slug: course.slug,
            title: course.title,
            lessons: course.lessons.map((lesson) => ({
              slug: lesson.slug,
              title: lesson.title,
            })),
          }))}
        />
      </div>

      <section className="section tight">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="eyebrow">Popular languages</span>
              <h2>Pick a language and start writing</h2>
            </div>
            <Link
              href="/courses?category=Programming+Languages"
              className="btn btn-ghost btn-sm"
            >
              All {plural(stats.languages, "language")}
            </Link>
          </div>

          <div className="lang-grid">
            {popularLanguageSlugs.map((slug) => {
              const course = courses.find((item) => item.slug === slug);
              if (!course) return null;
              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="lang-card"
                >
                  <span className="lang-glyph" aria-hidden="true">
                    {course.glyph}
                  </span>
                  <span>
                    <strong>{course.title}</strong>
                    <small>{plural(course.lessons.length, "lesson")}</small>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="eyebrow">Browse by track</span>
              <h2>Five ways into the field</h2>
            </div>
            <p>
              Pick a direction. Every course stands alone, so you can jump
              straight to what you need.
            </p>
          </div>

          <div className="track-grid">
            {categories.map((category) => {
              const count = courses.filter(
                (course) => course.category === category.name,
              ).length;
              return (
                <Link
                  key={category.name}
                  href={`/courses?category=${encodeURIComponent(category.name)}`}
                  className="track-card"
                >
                  <span className="track-icon" aria-hidden="true">
                    {category.icon}
                  </span>
                  <strong>{category.name}</strong>
                  <span>{plural(count, "course")}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section tight" id="paths">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="eyebrow">Roadmaps</span>
              <h2>Learning paths</h2>
            </div>
            <Link href="/paths" className="btn btn-ghost btn-sm">
              All {plural(paths.length, "path")}
            </Link>
          </div>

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
                  <h3 style={{ fontSize: 21 }}>
                    <Link href={`/paths/${path.slug}`}>{path.title}</Link>
                  </h3>
                  <p>{path.tagline}</p>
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

      <section className="section tight" id="library">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="eyebrow">The library</span>
              <h2>Popular starting points</h2>
            </div>
            <Link href="/courses" className="btn btn-ghost btn-sm">
              View all {plural(stats.courses, "course")}
            </Link>
          </div>

          <div className="grid-cards">
            {featured.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="eyebrow">How it works</span>
              <h2>Three steps, then you are learning</h2>
            </div>
          </div>

          <div className="steps">
            <div className="step">
              <span className="step-num">01</span>
              <h3>Choose a course</h3>
              <p>
                Filter by language, topic or difficulty. Beginner courses
                assume nothing; advanced ones assume the basics.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02</span>
              <h3>Read and run the examples</h3>
              <p>
                Each lesson is a short article with real code, the reasoning
                behind it, and an exercise to apply it.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03</span>
              <h3>Track what you finish</h3>
              <p>
                Mark a lesson complete and your progress is saved in this
                browser. No account needed, nothing to sign up for.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 3.6vw, 40px)", marginBottom: 14 }}>
            Ready when you are.
          </h2>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: "52ch",
              margin: "0 auto 26px",
            }}
          >
            Start with Python or JavaScript if you are new. Start with SQL,
            Git or Linux if you already write code and want the tooling.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/courses?level=Beginner" className="btn btn-primary">
              Browse beginner courses
            </Link>
            <Link href="/courses" className="btn btn-ghost">
              See the full library
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
