"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PathView } from "@/lib/paths";
import { pathState } from "@/lib/path-progress";
import {
  PROGRESS_EVENT,
  readProgress,
  type ProgressMap,
} from "@/lib/progress";
import { plural } from "@/lib/text";

export function PathSteps({ path }: { path: PathView }) {
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const state = pathState(path, progress);
  const next = state.nextStep >= 0 ? path.steps[state.nextStep] : null;
  const nextCourse = next?.courses[0];

  return (
    <div className="path-body">
      <div className="path-head">
        <div>
          <span className="eyebrow">Your progress</span>
          <p className="path-progress-line">
            <strong>
              {state.doneSteps} of {state.totalSteps} steps complete
            </strong>
            <span> · {state.percent}%</span>
          </p>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={state.percent}
            aria-label={`${path.title} progress`}
          >
            <div
              className="progress-fill"
              style={{ width: `${state.percent}%` }}
            />
          </div>
        </div>
        {nextCourse ? (
          <Link
            href={`/courses/${nextCourse.slug}`}
            className="btn btn-primary"
          >
            {state.doneSteps === 0 ? "Start this path" : "Continue"} →
          </Link>
        ) : (
          <span className="path-finished">Path complete 🎉</span>
        )}
      </div>

      <ol className="step-list">
        {path.steps.map((step, index) => {
          const stepInfo = state.steps[index];
          const isNext = index === state.nextStep;
          return (
            <li
              key={step.title}
              className={`path-step${step.soon ? " is-soon" : ""}${
                stepInfo.complete ? " is-done" : ""
              }${isNext ? " is-next" : ""}`}
            >
              <span className="step-num" aria-hidden="true">
                {stepInfo.complete ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <div className="step-main">
                <div className="step-title-row">
                  <h2>{step.title}</h2>
                  {step.soon ? (
                    <span className="soon-badge">Coming soon</span>
                  ) : stepInfo.complete ? (
                    <span className="step-status done">Done</span>
                  ) : isNext ? (
                    <span className="step-status next">Do this next</span>
                  ) : stepInfo.started ? (
                    <span className="step-status started">In progress</span>
                  ) : (
                    <span className="step-status">Not started</span>
                  )}
                </div>
                <p>{step.detail}</p>
                {step.soon && <p className="step-soon-note">{step.soon}</p>}
                {step.courses.length > 0 && (
                  <div className="step-courses">
                    {step.courses.map((course) => (
                      <Link
                        key={course.slug}
                        href={`/courses/${course.slug}`}
                        className="step-course"
                      >
                        <strong>{course.title}</strong>
                        <span>
                          {plural(course.total, "lesson")} · {course.level}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
                {!step.soon && stepInfo.started && !stepInfo.complete && (
                  <p className="step-progress-note">
                    {stepInfo.done} of {plural(stepInfo.total, "lesson")} done in{" "}
                    {step.courses.find(
                      (course) => course.slug === stepInfo.courseSlug,
                    )?.title ?? stepInfo.courseSlug}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
