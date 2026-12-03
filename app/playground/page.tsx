import type { Metadata } from "next";
import Link from "next/link";
import { Playground } from "@/components/playground/Playground";
import { playgroundLanguages } from "@/lib/playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Write and run HTML, CSS, JavaScript and Python in your browser. See exactly what runs, and what does not.",
};

const RUNTIMES = [
  {
    title: "Browser sandbox",
    body: "HTML, CSS and JavaScript are assembled into one document inside an iframe with an opaque origin. It can draw a page and post console output back, but it cannot read this site's cookies, storage or page.",
    tag: "HTML · CSS · JavaScript",
  },
  {
    title: "Real Python, in your browser",
    body: "CPython is compiled to WebAssembly by Pyodide and runs in a Web Worker. It is downloaded once and kept in memory. A program that runs longer than 20 seconds is stopped by terminating the worker, not the page.",
    tag: "Python",
  },
  {
    title: "Not executed, and said plainly",
    body: "Java needs a JVM and SQL needs a database engine. Neither is bundled, and running untrusted code through a third-party service would add cost, latency and a security surface we have not evaluated. You can still edit, copy and reset those examples.",
    tag: "Java · SQL",
  },
];

export default function PlaygroundPage() {
  return (
    <main className="pg-page">
      <div className="shell">
        <header className="pg-hero">
          <p className="pg-eyebrow">Playground</p>
          <h1>Write it. Run it. Break it.</h1>
          <p className="pg-lead">
            A scratchpad for the ideas in the courses. Everything runs in this
            browser: no account, no API calls and nothing stored on a server.
          </p>
        </header>

        <Playground />

        <section className="pg-about" aria-labelledby="pg-about-title">
          <div className="pg-about-head">
            <h2 id="pg-about-title">What runs where</h2>
            <p>
              Execution is limited to what can run safely in the browser, so the
              limits are part of the design rather than an error message.
            </p>
          </div>

          <div className="pg-about-grid">
            {RUNTIMES.map((item) => (
              <article className="pg-about-card" key={item.title}>
                <span className="pg-chip">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <p className="pg-about-note">
            Need the language notes behind an example?{" "}
            <Link href="/courses">Browse the course library</Link> or{" "}
            <Link href="/paths">follow a learning path</Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
