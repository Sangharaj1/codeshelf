"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Rich } from "@/components/practice/Rich";
import {
  allAnswered,
  isCorrectSelection,
  isMultiAnswer,
  practiceQuizId,
  questionTypeLabels,
  shuffleWithSeed,
  shuffledChoices,
  type PracticeQuizSet,
} from "@/lib/practice-quiz";
import {
  PRACTICE_EVENT,
  bestQuizScore,
  emptyPracticeState,
  readPractice,
  recordQuizAttempt,
  type PracticeState,
} from "@/lib/practice-progress";

const PASS_MARK = 70;

export function QuizPlayer({ set }: { set: PracticeQuizSet }) {
  const [attempt, setAttempt] = useState(0);
  const [seed, setSeed] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<{
    correct: number;
    percent: number;
    passed: boolean;
  } | null>(null);
  const [state, setState] = useState<PracticeState>(emptyPracticeState);

  useEffect(() => {
    setSeed(`${set.slug}:${attempt}:${Date.now()}`);
  }, [set.slug, attempt]);

  useEffect(() => {
    const sync = () => setState(readPractice());
    sync();
    window.addEventListener(PRACTICE_EVENT, sync);
    return () => window.removeEventListener(PRACTICE_EVENT, sync);
  }, []);

  const questions = useMemo(
    () => (seed ? shuffleWithSeed(set.questions, seed) : set.questions),
    [seed, set.questions],
  );

  const best = bestQuizScore(state, practiceQuizId(set.slug));
  const passedBefore = state.passedQuizzes.includes(practiceQuizId(set.slug));
  const answered = allAnswered(questions, answers);

  const toggle = (id: string, choice: string, multi: boolean) => {
    if (submitted) return;
    setAnswers((current) => {
      const picked = current[id] ?? [];
      if (!multi) return { ...current, [id]: [choice] };
      const next = picked.includes(choice)
        ? picked.filter((item) => item !== choice)
        : [...picked, choice];
      return { ...current, [id]: next };
    });
  };

  const submit = () => {
    if (!answered || submitted) return;
    const correct = questions.filter((question) =>
      isCorrectSelection(question, answers[question.id] ?? []),
    ).length;
    const percent = questions.length
      ? Math.round((correct / questions.length) * 100)
      : 0;
    const passed = percent >= PASS_MARK;
    setScore({ correct, percent, passed });
    setSubmitted(true);
    recordQuizAttempt({
      id: practiceQuizId(set.slug),
      kind: "set",
      correct,
      total: questions.length,
      passed,
    });
  };

  const retry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(null);
    setAttempt((value) => value + 1);
  };

  return (
    <div className="pr-quiz">
      <div className="pr-quiz-head">
        <div>
          <p className="crumb">
            <Link href="/practice">Practice</Link> /{" "}
            <Link href="/practice/quiz">Quizzes</Link> / {set.title}
          </p>
          <h1>{set.title}</h1>
          <p>{set.description}</p>
          <div className="pr-badges">
            <span className="level-pill" data-level={set.difficulty}>
              {set.difficulty}
            </span>
            <span className="meta-tag pr-meta-dark">{set.language}</span>
            <span className="meta-tag pr-meta-dark">
              {questions.length} questions
            </span>
            <span className="meta-tag pr-meta-dark">Pass mark {PASS_MARK}%</span>
          </div>
        </div>
        <div className="pr-quiz-side">
          <span className="pg-chip">Best score</span>
          <strong>{best === null ? "—" : `${best}%`}</strong>
          <small>
            {passedBefore ? "Passed on an earlier attempt" : "Not passed yet"}
          </small>
          {score && <small>Latest attempt: {score.percent}%</small>}
        </div>
      </div>

      <div className="pr-question-list">
        {questions.map((question, index) => {
          const picked = answers[question.id] ?? [];
          const multi = isMultiAnswer(question);
          const choices = seed ? shuffledChoices(question, seed) : question.choices;
          const isRight = isCorrectSelection(question, picked);
          const correctText = question.correct
            .map((id) => question.choices.find((choice) => choice.id === id)?.text)
            .filter(Boolean)
            .join(", ");

          return (
            <section
              className="pr-question"
              key={question.id}
              data-question={question.id}
            >
              <div className="pr-question-head">
                <span className="pr-question-number">{index + 1}</span>
                <div className="pr-question-tags">
                  <span className="pg-chip">{questionTypeLabels[question.type]}</span>
                  <span className="pg-chip">{question.topic}</span>
                  <span className="pg-chip">{question.difficulty}</span>
                </div>
                {submitted && (
                  <span className="pr-question-state" data-ok={isRight}>
                    {isRight ? "Correct" : "Incorrect"}
                  </span>
                )}
              </div>

              <p className="pr-question-prompt">
                <Rich text={question.prompt} />
                {multi && <span className="pr-multi-note"> Select all that apply.</span>}
              </p>

              {question.code && (
                <pre className="pr-code" tabIndex={0}>
                  <code>{question.code}</code>
                </pre>
              )}

              <div className="pr-choice-list">
                {choices.map((choice, choiceIndex) => {
                  const isPicked = picked.includes(choice.id);
                  const isAnswer = question.correct.includes(choice.id);
                  const state = !submitted
                    ? ""
                    : isAnswer
                      ? " correct"
                      : isPicked
                        ? " wrong"
                        : "";
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      className={`pr-choice${state}`}
                      aria-pressed={isPicked}
                      disabled={submitted}
                      data-choice={choice.id}
                      onClick={() => toggle(question.id, choice.id, multi)}
                    >
                      <span className="pr-choice-mark" aria-hidden="true">
                        {multi ? (isPicked ? "◼" : "◻") : String.fromCharCode(65 + choiceIndex)}
                      </span>
                      <span>
                        <Rich text={choice.text} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="pr-feedback" data-ok={isRight}>
                  <p>
                    <strong>{isRight ? "Correct. " : "Not quite. "}</strong>
                    <Rich text={question.explanation} />
                  </p>
                  {!isRight && (
                    <p className="pr-correct-answer">
                      Correct answer: <Rich text={correctText} />
                    </p>
                  )}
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
            disabled={!answered}
            onClick={submit}
          >
            Check answers
          </button>
          <span className="test-note">
            {answered
              ? "Every question is answered."
              : `Answer every question to see the score (${Object.keys(answers).length} of ${questions.length} done).`}
          </span>
        </div>
      ) : (
        <div className="pr-score" data-passed={score?.passed ?? false}>
          <div>
            <span className="eyebrow">Result</span>
            <h2>
              {score?.correct} / {questions.length} — {score?.percent}%
            </h2>
            <p>
              {score?.passed
                ? `Passed. The ${PASS_MARK}% mark is met and the result is saved in this browser.`
                : `Below the ${PASS_MARK}% pass mark. Read the explanations, then try a fresh, reshuffled attempt.`}
            </p>
          </div>
          <div className="pr-score-actions">
            <button type="button" className="btn btn-dark" onClick={retry}>
              Try again
            </button>
            <Link href="/practice/quiz" className="btn btn-ghost">
              All quizzes
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
