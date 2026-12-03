"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { practiceQuizSets } from "@/content/practice-quiz-data";
import { practiceQuizId } from "@/lib/practice-quiz";
import {
  PRACTICE_EVENT,
  bestQuizScore,
  emptyPracticeState,
  readPractice,
  type PracticeState,
} from "@/lib/practice-progress";

export function QuizList() {
  const [state, setState] = useState<PracticeState>(emptyPracticeState);

  useEffect(() => {
    const sync = () => setState(readPractice());
    sync();
    window.addEventListener(PRACTICE_EVENT, sync);
    return () => window.removeEventListener(PRACTICE_EVENT, sync);
  }, []);

  return (
    <div className="pr-set-grid">
      {practiceQuizSets.map((set) => {
        const id = practiceQuizId(set.slug);
        const best = bestQuizScore(state, id);
        const passed = state.passedQuizzes.includes(id);
        return (
          <Link
            key={set.slug}
            href={`/practice/quiz/${set.slug}`}
            className={`pr-card pr-set-card${passed ? " is-done" : ""}`}
          >
            <div className="pr-card-top">
              <span className="pr-glyph" data-lang={set.language.toLowerCase()}>
                {set.questions.length}q
              </span>
              <span className="level-pill" data-level={set.difficulty}>
                {set.difficulty}
              </span>
            </div>
            <h3>{set.title}</h3>
            <p>{set.description}</p>
            <div className="pr-card-meta">
              <span>{set.language}</span>
              <span className="dot-sep">·</span>
              <span>{set.questions.length} questions</span>
              <span className="dot-sep">·</span>
              <span>{set.minutes} min</span>
            </div>
            <div className="pr-set-foot">
              <span>{best === null ? "Not attempted" : `Best ${best}%`}</span>
              {passed && <span className="pr-done">✓ Passed</span>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
