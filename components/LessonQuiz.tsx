"use client";

import { Fragment, useState } from "react";
import type { QuizQuestion } from "@/lib/quiz";

/** Renders `inline code` inside quiz text without pulling in the full markdown parser. */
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

export function LessonQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});

  if (questions.length === 0) return null;

  const answered = Object.keys(picked).length;
  const correct = questions.filter(
    (question, index) => picked[index] === question.answer,
  ).length;

  return (
    <section className="quiz" aria-labelledby="quiz-heading">
      <div className="quiz-head">
        <div>
          <span className="eyebrow">Check yourself</span>
          <h2 id="quiz-heading">Quick quiz</h2>
        </div>
        <span className="quiz-score" aria-live="polite">
          {correct} / {questions.length} correct
        </span>
      </div>

      <ol className="quiz-list">
        {questions.map((question, index) => {
          const choice = picked[index];
          const answeredHere = choice !== undefined;
          return (
            <li key={question.question} className="quiz-item">
              <p className="quiz-question">{rich(question.question)}</p>
              <div className="quiz-options">
                {question.options.map((option, optionIndex) => {
                  const isChosen = choice === optionIndex;
                  const isAnswer = optionIndex === question.answer;
                  const state = !answeredHere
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
              {answeredHere && (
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

      {answered === questions.length && (
        <p className="quiz-done">
          {correct === questions.length
            ? "All correct — this lesson is solid. Mark it complete and move on."
            : `${correct} of ${questions.length} right. Re-read the lesson and try again.`}
        </p>
      )}
    </section>
  );
}
