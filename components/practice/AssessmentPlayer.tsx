"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Rich } from "@/components/practice/Rich";
import { shuffleWithSeed } from "@/lib/practice-quiz";
import {
  PRACTICE_EVENT,
  bestQuizScore,
  emptyPracticeState,
  readPractice,
  recordQuizAttempt,
  type PracticeState,
} from "@/lib/practice-progress";

export type AssessmentQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  lesson: string;
  lessonTitle: string;
};

const PASS_MARK = 70;

export function AssessmentPlayer({
  id,
  courseSlug,
  courseTitle,
  chapterTitle,
  questions,
}: {
  id: string;
  courseSlug: string;
  courseTitle: string;
  chapterTitle: string;
  questions: AssessmentQuestion[];
}) {
  const [attempt, setAttempt] = useState(0);
  const [seed, setSeed] = useState<string | null>(null);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<{
    correct: number;
    percent: number;
    passed: boolean;
  } | null>(null);
  const [state, setState] = useState<PracticeState>(emptyPracticeState);

  useEffect(() => {
    setSeed(`${id}:${attempt}:${Date.now()}`);
  }, [attempt, id]);

  useEffect(() => {
    const sync = () => setState(readPractice());
    sync();
    window.addEventListener(PRACTICE_EVENT, sync);
    return () => window.removeEventListener(PRACTICE_EVENT, sync);
  }, []);

  const prepared = useMemo(() => {
    if (!seed) return questions;
    return shuffleWithSeed(questions, seed).map((question) => {
      const order = shuffleWithSeed(
        question.options.map((_, index) => index),
        `${seed}:${question.question}`,
      );
      return {
        ...question,
        options: order.map((index) => question.options[index]),
        answer: order.indexOf(question.answer),
      };
    });
  }, [questions, seed]);

  const answered = Object.keys(picked).length;
  const best = bestQuizScore(state, id);
  const passedBefore = state.passedQuizzes.includes(id);

  const submit = () => {
    if (submitted || answered !== prepared.length) return;
    const correct = prepared.filter(
      (question, index) => picked[String(index)] === question.answer,
    ).length;
    const percent = prepared.length
      ? Math.round((correct / prepared.length) * 100)
      : 0;
    const passed = percent >= PASS_MARK;
    setScore({ correct, percent, passed });
    setSubmitted(true);
    recordQuizAttempt({
      id,
      kind: "chapter",
      correct,
      total: prepared.length,
      passed,
    });
  };

  const retry = () => {
    setPicked({});
    setSubmitted(false);
    setScore(null);
    setAttempt((value) => value + 1);
  };

  const missed = Array.from(
    new Set(
      prepared
        .filter((question, index) => picked[String(index)] !== question.answer)
        .map((question) => question.lesson),
    ),
  );

  return (
    <div className="pr-quiz">
      <div className="pr-quiz-head">
        <div>
          <p className="crumb">
            <Link href="/practice">Practice</Link> /{" "}
            <Link href="/practice/assessment">Assessments</Link> / {courseTitle}
          </p>
          <h1>{courseTitle}</h1>
          <p className="pr-quiz-sub">{chapterTitle}</p>
          <div className="pr-badges">
            <span className="meta-tag pr-meta-dark">
              {prepared.length} questions
            </span>
            <span className="meta-tag pr-meta-dark">Randomised order</span>
            <span className="meta-tag pr-meta-dark">Pass mark {PASS_MARK}%</span>
          </div>
        </div>
        <div className="pr-quiz-side">
          <span className="pg-chip">Best score</span>
          <strong>{best === null ? "—" : `${best}%`}</strong>
          <small>{passedBefore ? "Passed" : "Not passed yet"}</small>
        </div>
      </div>

      <div className="pr-question-list">
        {prepared.map((question, index) => {
          const choice = picked[String(index)];
          const showState = submitted && choice !== undefined;
          return (
            <section className="pr-question" key={`${question.question}-${index}`}>
              <div className="pr-question-head">
                <span className="pr-question-number">{index + 1}</span>
                <span className="pg-chip">{question.lessonTitle}</span>
                {showState && (
                  <span
                    className="pr-question-state"
                    data-ok={choice === question.answer}
                  >
                    {choice === question.answer ? "Correct" : "Incorrect"}
                  </span>
                )}
              </div>
              <p className="pr-question-prompt">
                <Rich text={question.question} />
              </p>
              <div className="pr-choice-list">
                {question.options.map((option, optionIndex) => {
                  const isPicked = choice === optionIndex;
                  const isAnswer = optionIndex === question.answer;
                  const state = !showState
                    ? ""
                    : isAnswer
                      ? " correct"
                      : isPicked
                        ? " wrong"
                        : "";
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`pr-choice${state}`}
                      aria-pressed={isPicked}
                      disabled={submitted}
                      onClick={() =>
                        setPicked((current) =>
                          current[String(index)] === undefined
                            ? { ...current, [String(index)]: optionIndex }
                            : current,
                        )
                      }
                    >
                      <span className="pr-choice-mark" aria-hidden="true">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      <span>
                        <Rich text={option} />
                      </span>
                    </button>
                  );
                })}
              </div>
              {showState && (
                <div
                  className="pr-feedback"
                  data-ok={choice === question.answer}
                >
                  <p>
                    <strong>
                      {choice === question.answer ? "Correct. " : "Not quite. "}
                    </strong>
                    <Rich text={question.explanation} />
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {!submitted ? (
        <div className="test-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={answered !== prepared.length}
            onClick={submit}
          >
            Submit assessment
          </button>
          <span className="test-note">
            {answered === prepared.length
              ? "All questions answered."
              : `Answer every question first (${answered} of ${prepared.length}).`}
          </span>
        </div>
      ) : (
        <div className="pr-score" data-passed={score?.passed ?? false}>
          <div>
            <span className="eyebrow">Result</span>
            <h2>
              {score?.correct} / {prepared.length} — {score?.percent}%
            </h2>
            {missed.length === 0 ? (
              <p>Every question is correct. This chapter is solid.</p>
            ) : (
              <div className="pr-missed">
                <p>Revisit these lessons before trying again:</p>
                <ul className="test-links">
                  {missed.map((lesson) => {
                    const title =
                      prepared.find((question) => question.lesson === lesson)
                        ?.lessonTitle ?? lesson;
                    return (
                      <li key={lesson}>
                        <Link href={`/courses/${courseSlug}/${lesson}`}>{title}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <p className={score?.passed ? "pr-pass" : "pr-fail"}>
              {score?.passed
                ? `Passed with the ${PASS_MARK}% threshold. Saved to your practice record.`
                : `Below the ${PASS_MARK}% pass mark. Retry for a fresh order.`}
            </p>
          </div>
          <div className="pr-score-actions">
            <button type="button" className="btn btn-dark" onClick={retry}>
              Try again
            </button>
            <Link href="/practice/assessment" className="btn btn-ghost">
              All assessments
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
