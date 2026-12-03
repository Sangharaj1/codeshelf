"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  exerciseLanguageLabels,
  isExecutable,
  matchesExercise,
  practiceExercises,
  practiceLanguages,
  practiceTopics,
  recentExercises,
  popularExercises,
  type Exercise,
  type ExerciseLanguage,
} from "@/lib/exercises";
import {
  PRACTICE_EVENT,
  emptyPracticeState,
  readPractice,
  type PracticeState,
} from "@/lib/practice-progress";
import { practiceQuizSets } from "@/content/practice-quiz-data";

const CODES: Record<ExerciseLanguage, string> = {
  python: "py",
  javascript: "js",
  html: "</>",
  css: "{ }",
  java: "jv",
  c: "c",
  cpp: "c++",
  sql: "db",
};

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"] as const;

function ProgressBar({ value, total }: { value: number; total: number }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return (
    <>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${value} of ${total} runnable exercises completed`}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="pr-progress-label">
        {value} of {total} complete
      </p>
    </>
  );
}

export function PracticeBrowser() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [state, setState] = useState<PracticeState>(emptyPracticeState);

  useEffect(() => {
    const sync = () => setState(readPractice());
    sync();
    window.addEventListener(PRACTICE_EVENT, sync);
    return () => window.removeEventListener(PRACTICE_EVENT, sync);
  }, []);

  const languages = practiceLanguages();
  const topics = practiceTopics();

  const filtered = useMemo(
    () =>
      practiceExercises.filter((exercise) =>
        matchesExercise(exercise, {
          query,
          language: language === "all" ? "" : language,
          topic: topic === "all" ? "" : topic,
          difficulty: difficulty === "all" ? "" : difficulty,
        }),
      ),
    [query, language, topic, difficulty],
  );

  const executable = practiceExercises.filter((exercise) =>
    isExecutable(exercise.language),
  );
  const completed = state.completedExercises.filter((slug) =>
    executable.some((exercise) => exercise.slug === slug),
  ).length;

  const passedSets = practiceQuizSets.filter((set) =>
    state.passedQuizzes.includes(`set:${set.slug}`),
  ).length;
  const passedAssessments = state.passedQuizzes.filter((id) =>
    id.startsWith("chapter:"),
  ).length;

  const filtering =
    query.trim() !== "" ||
    language !== "all" ||
    topic !== "all" ||
    difficulty !== "all";

  const resetFilters = () => {
    setQuery("");
    setLanguage("all");
    setTopic("all");
    setDifficulty("all");
  };

  const languageProgress = languages
    .filter((entry) => isExecutable(entry.language))
    .map((entry) => {
      const total = executable.filter((exercise) =>
        exercise.language === entry.language ||
        (exercise.variant && exercise.variant.language === entry.language),
      ).length;
      const done = executable.filter(
        (exercise) =>
          (exercise.language === entry.language ||
            exercise.variant?.language === entry.language) &&
          state.completedExercises.includes(exercise.slug),
      ).length;
      return { ...entry, total, done };
    });

  return (
    <div className="pr-layout">
      <div className="pr-main">
        <div className="pr-filters" role="search">
          <label className="search-field pr-search">
            <span className="sr-only">Search exercises</span>
            <input
              type="search"
              value={query}
              placeholder="Search by title, topic or goal…"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="pr-filter-row">
            <span className="pr-filter-label" id="pr-language-label">
              Language
            </span>
            <div className="chip-row" role="group" aria-labelledby="pr-language-label">
              <button
                type="button"
                className="chip"
                aria-pressed={language === "all"}
                onClick={() => setLanguage("all")}
              >
                All
              </button>
              {languages.map((entry) => (
                <button
                  key={entry.language}
                  type="button"
                  className="chip"
                  aria-pressed={language === entry.language}
                  onClick={() => setLanguage(entry.language)}
                >
                  {exerciseLanguageLabels[entry.language]}
                  <span className="pr-chip-count">{entry.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pr-filter-row">
            <span className="pr-filter-label" id="pr-difficulty-label">
              Difficulty
            </span>
            <div
              className="chip-row"
              role="group"
              aria-labelledby="pr-difficulty-label"
            >
              <button
                type="button"
                className="chip"
                aria-pressed={difficulty === "all"}
                onClick={() => setDifficulty("all")}
              >
                All
              </button>
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  className="chip"
                  aria-pressed={difficulty === level}
                  onClick={() => setDifficulty(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="pr-filter-row">
            <span className="pr-filter-label" id="pr-topic-label">
              Topic
            </span>
            <div className="chip-row" role="group" aria-labelledby="pr-topic-label">
              <button
                type="button"
                className="chip"
                aria-pressed={topic === "all"}
                onClick={() => setTopic("all")}
              >
                All topics
              </button>
              {topics.map((entry) => (
                <button
                  key={entry.topic}
                  type="button"
                  className="chip"
                  aria-pressed={topic === entry.topic}
                  onClick={() => setTopic(entry.topic)}
                >
                  {entry.topic}
                  <span className="pr-chip-count">{entry.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="catalog-note">
          <span>
            <strong>{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "exercise" : "exercises"}
            {filtering ? " match your filters" : " in the library"}
          </span>
          {filtering && (
            <button type="button" className="chip" onClick={resetFilters}>
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No exercises match those filters yet.</p>
            <button type="button" className="btn btn-ghost" onClick={resetFilters}>
              Show every exercise
            </button>
          </div>
        ) : (
          <div className="pr-grid">
            {filtered.map((exercise) => {
              const done = state.completedExercises.includes(exercise.slug);
              return (
                <Link
                  key={exercise.slug}
                  href={`/practice/${exercise.slug}`}
                  className={`pr-card${done ? " is-done" : ""}`}
                >
                  <div className="pr-card-top">
                    <span
                      className="pr-glyph"
                      data-lang={exercise.language}
                      aria-hidden="true"
                    >
                      {CODES[exercise.language]}
                    </span>
                    <span className="level-pill" data-level={exercise.difficulty}>
                      {exercise.difficulty}
                    </span>
                  </div>
                  <h3>{exercise.title}</h3>
                  <p>{exercise.summary}</p>
                  <div className="pr-card-meta">
                    <span>{exerciseLanguageLabels[exercise.language]}</span>
                    <span className="dot-sep">·</span>
                    <span>{exercise.topic}</span>
                    <span className="dot-sep">·</span>
                    <span>
                      {exercise.tests
                        ? `${exercise.tests.length} tests`
                        : "Specification"}
                    </span>
                  </div>
                  {done && <span className="pr-done">✓ Completed</span>}
                </Link>
              );
            })}
          </div>
        )}

        <section className="pr-block" aria-labelledby="pr-collections">
          <div className="section-head">
            <div>
              <span className="eyebrow">Collections</span>
              <h2 id="pr-collections">Practise a topic</h2>
            </div>
            <p>
              Short sets that stay focused on one idea, from strings to layout.
            </p>
          </div>
          <div className="pr-collections">
            {topics.map((entry) => {
              const done = practiceExercises.filter(
                (exercise) =>
                  exercise.topic === entry.topic &&
                  state.completedExercises.includes(exercise.slug),
              ).length;
              return (
                <button
                  key={entry.topic}
                  type="button"
                  className="pr-collection"
                  onClick={() => {
                    setTopic(entry.topic);
                    setQuery("");
                    setLanguage("all");
                    setDifficulty("all");
                    document
                      .querySelector(".pr-filters")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <strong>{entry.topic}</strong>
                  <span>
                    {entry.count} {entry.count === 1 ? "exercise" : "exercises"}
                  </span>
                  <small>
                    {done} completed
                  </small>
                </button>
              );
            })}
          </div>
        </section>

        <section className="pr-block" aria-labelledby="pr-more">
          <div className="section-head">
            <div>
              <span className="eyebrow">Keep going</span>
              <h2 id="pr-more">Quizzes and assessments</h2>
            </div>
            <p>
              Typed questions with explanations, and chapter assessments built
              from the course banks.
            </p>
          </div>
          <div className="pr-next">
            <Link href="/practice/quiz" className="pr-next-card">
              <span className="pg-chip">Quizzes</span>
              <strong>Practise the theory</strong>
              <p>
                Multiple choice, multiple select, true/false, predict-the-output
                and code-understanding questions.
              </p>
              <span className="pr-next-link">Open quizzes →</span>
            </Link>
            <Link href="/practice/assessment" className="pr-next-card">
              <span className="pg-chip">Assessments</span>
              <strong>Check a whole chapter</strong>
              <p>
                Randomised chapter assessments with a pass mark, drawn from the
                existing lesson question banks.
              </p>
              <span className="pr-next-link">Open assessments →</span>
            </Link>
          </div>
        </section>
      </div>

      <aside className="pr-aside" aria-label="Practice progress">
        <section className="pr-panel">
          <span className="eyebrow">Your progress</span>
          <h2>Practice record</h2>
          <div className="pr-progress-block">
            <p className="pr-progress-line">
              <strong>{completed}</strong> of {executable.length} runnable
              exercises completed
            </p>
            <ProgressBar value={completed} total={executable.length} />
          </div>
          <ul className="pr-stat-list">
            <li>
              <span>Quizzes passed</span>
              <strong>
                {passedSets} / {practiceQuizSets.length}
              </strong>
            </li>
            <li>
              <span>Chapter assessments passed</span>
              <strong>{passedAssessments}</strong>
            </li>
            <li>
              <span>Exercise attempts recorded</span>
              <strong>{state.exerciseAttempts.length}</strong>
            </li>
          </ul>
          <p className="pr-fineprint">
            Saved in this browser only. The record is versioned so it can sync to
            an account later.
          </p>
        </section>

        {languageProgress.length > 0 && (
          <section className="pr-panel">
            <h2>By language</h2>
            <div className="pr-lang-list">
              {languageProgress.map((entry) => (
                <div key={entry.language} className="pr-lang-row">
                  <div className="pr-lang-head">
                    <span>{exerciseLanguageLabels[entry.language]}</span>
                    <small>
                      {entry.done}/{entry.total}
                    </small>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={entry.done}
                    aria-valuemin={0}
                    aria-valuemax={entry.total}
                    aria-label={`${exerciseLanguageLabels[entry.language]} progress`}
                  >
                    <div
                      className="progress-fill"
                      style={{
                        width: `${entry.total ? Math.round((entry.done / entry.total) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="pr-panel">
          <h2>Recently added</h2>
          <ul className="pr-mini-list">
            {recentExercises(5).map((exercise: Exercise) => (
              <li key={exercise.slug}>
                <Link href={`/practice/${exercise.slug}`}>
                  <span>{exercise.title}</span>
                  <small>{exerciseLanguageLabels[exercise.language]}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="pr-panel">
          <h2>Popular challenges</h2>
          <ul className="pr-mini-list">
            {popularExercises(5).map((exercise: Exercise) => (
              <li key={exercise.slug}>
                <Link href={`/practice/${exercise.slug}`}>
                  <span>{exercise.title}</span>
                  <small>{exercise.difficulty}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}
