"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import type { QuizQuestion } from "@/lib/quiz";

type TestQuestion = QuizQuestion & { lesson: string };

/** Renders `inline code` without pulling the full markdown parser into the client. */
function rich(text: string) {
  const parts = text.split(/`([^`]+)`/g);
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <code key={index}>{part}</code>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

export function CourseTest({
  courseSlug,
  courseTitle,
  questions,
  lessonTitles,
}: {
  courseSlug: string;
  courseTitle: string;
  questions: TestQuestion[];
  lessonTitles: Record<string, string>;
}) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const correct = questions.filter(
    (question, index) => picked[index] === question.answer,
  ).length;
  const answered = Object.keys(picked).length;
  const percent = questions.length
    ? Math.round((correct / questions.length) * 100)
    : 0;
  const missed = Array.from(
    new Set(
      questions
        .filter((question, index) => picked[index] !== question.answer)
        .map((question) => question.lesson),
    ),
  );

  return (
    <section className="quiz course-test" aria-labelledby="test-heading">
      <div className="quiz-head">
        <div>
          <span className="eyebrow">Check yourself</span>
          <h2 id="test-heading">{courseTitle} test</h2>
        </div>
        <span className="quiz-score" aria-live="polite">
          {submitted ? `${correct} / ${questions.length}` : `${answered} / ${questions.length}`}
        </span>
      </div>

      <ol className="quiz-list">
        {questions.map((question, index) => {
          const choice = picked[index];
          const answeredHere = choice !== undefined;
          const showState = submitted && answeredHere;
          return (
            <li key={question.question} className="quiz-item">
              <p className="quiz-question">{rich(question.question)}</p>
              <div className="quiz-options">
                {question.options.map((option, optionIndex) => {
                  const isChosen = choice === optionIndex;
                  const isAnswer = optionIndex === question.answer;
                  const state = !showState
                    ? ""
                    : isAnswer
                      ? " correct"
                      : isChosen
                        ? " wrong"
                        : "";
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`quiz-option${state}`}
                      aria-pressed={isChosen}
                      disabled={submitted}
                      onClick={() =>
                        setPicked((current) =>
                          current[index] === undefined
                            ? { ...current, [index]: optionIndex }
                            : current,
                        )
                      }
                    >
                      <span className="quiz-letter" aria-hidden="true">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      {rich(option)}
                    </button>
                  );
                })}
              </div>
              {showState && (
                <p
                  className={
                    choice === question.answer
                      ? "quiz-feedback good"
                      : "quiz-feedback bad"
                  }
                >
                  {choice === question.answer ? "Correct. " : "Not quite. "}
                  {rich(question.explanation)}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted ? (
        <div className="test-actions">
          <button
            type="button"
            className="btn btn-dark"
            disabled={answered !== questions.length}
            onClick={() => setSubmitted(true)}
          >
            Check answers
          </button>
          <span className="test-note">
            {answered === questions.length
              ? "All questions answered."
              : `Answer every question first (${answered} of ${questions.length}).`}
          </span>
        </div>
      ) : (
        <div className="test-summary">
          <strong>
            {correct} / {questions.length} — {percent}%
          </strong>
          {missed.length === 0 ? (
            <p>
              Every answer is correct. The course is solid — move on to the
              next level.
            </p>
          ) : (
            <>
              <p>Revisit these lessons before trying again:</p>
              <ul className="test-links">
                {missed.map((lesson) => (
                  <li key={lesson}>
                    <Link href={`/courses/${courseSlug}/${lesson}`}>
                      {lessonTitles[lesson] ?? lesson}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setPicked({});
              setSubmitted(false);
            }}
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}
