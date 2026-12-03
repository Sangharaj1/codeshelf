import type { Metadata } from "next";
import Link from "next/link";
import { PracticeBrowser } from "@/components/practice/PracticeBrowser";
import { practiceExercises, practiceLanguages } from "@/lib/exercises";
import { practiceQuizSets } from "@/content/practice-quiz-data";

export const metadata: Metadata = {
  title: "Practice",
  description:
    "Programming exercises, coding challenges, typed quizzes and chapter assessments for Python, JavaScript, Java, C, C++, SQL, HTML and CSS.",
};

const RUNTIMES = [
  {
    tag: "Python",
    title: "Real CPython, in a worker",
    body: "Python runs through Pyodide in a Web Worker. Your code is executed by the interpreter in this browser and is never uploaded. A program that exceeds 20 seconds is stopped by terminating the worker.",
  },
  {
    tag: "JavaScript · HTML · CSS",
    title: "Sandboxed frames",
    body: "JavaScript and page exercises run in an iframe with an opaque origin. The test harness posts results back, and the frame cannot read this site's storage, cookies or page.",
  },
  {
    tag: "Java · C · C++ · SQL",
    title: "Specification only, and said plainly",
    body: "There is no secure browser runtime for these languages here. Run and Submit are disabled on those exercises rather than faking a result. Examples, hints and complete solutions are still provided.",
  },
];

export default function PracticePage() {
  return (
    <main className="pr-page">
      <section className="pr-hero">
        <div className="shell pr-hero-inner">
          <div className="pr-hero-copy">
            <p className="pg-eyebrow">Practice</p>
            <h1>Practise until it clicks.</h1>
            <p className="pg-lead">
              Small, focused exercises with real tests, then quizzes and chapter
              assessments that explain every answer. Progress is kept in this
              browser and nothing is graded on a server.
            </p>
            <div className="hero-cta">
              <Link href="/practice/quiz" className="btn btn-light">
                Take a quiz
              </Link>
              <Link href="/practice/assessment" className="btn btn-light">
                Chapter assessments
              </Link>
            </div>
          </div>
          <div className="pr-hero-panel">
            <div>
              <strong>{practiceExercises.length}</strong>
              <span>Exercises</span>
            </div>
            <div>
              <strong>{practiceLanguages().length}</strong>
              <span>Languages</span>
            </div>
            <div>
              <strong>{practiceQuizSets.length}</strong>
              <span>Typed quizzes</span>
            </div>
            <p>
              Every exercise states its objective, examples, constraints and a
              worked solution. Every quiz question has an explanation.
            </p>
          </div>
        </div>
      </section>

      <div className="shell">
        <PracticeBrowser />

        <section className="pg-about" aria-labelledby="pr-runtimes">
          <div className="pg-about-head">
            <h2 id="pr-runtimes">What runs, and what does not</h2>
            <p>
              Execution is limited to what the browser can run safely. The
              limitation is part of the product, not a hidden failure.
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
            Looking for a blank canvas? <Link href="/playground">Open the playground</Link>.
            Progress from lessons is kept separately, so nothing you have already
            completed changes.
          </p>
        </section>
      </div>
    </main>
  );
}
