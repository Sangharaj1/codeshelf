import type { PathStepView, PathView } from "./paths";
import type { ProgressMap } from "./progress";

export type StepState = {
  complete: boolean;
  started: boolean;
  /** Lessons finished in the furthest-along course for this step. */
  done: number;
  total: number;
  percent: number;
  /** Course to link to for this step, if any. */
  courseSlug?: string;
  courseTotal?: number;
  courseDone?: number;
};

export function stepState(
  step: PathStepView,
  progress: ProgressMap,
): StepState {
  if (step.courses.length === 0) {
    return { complete: false, started: false, done: 0, total: 0, percent: 0 };
  }

  // Progress keys are `courseSlug/lessonSlug`, so a prefix count is exact.
  const counted = step.courses.map((course) => {
    const done = Object.keys(progress).filter(
      (key) => key.startsWith(`${course.slug}/`) && progress[key],
    ).length;
    return { course, done: Math.min(done, course.total) };
  });

  const best = counted.reduce((acc, item) =>
    item.done / Math.max(item.course.total, 1) >
    acc.done / Math.max(acc.course.total, 1)
      ? item
      : acc,
  );

  const complete = counted.some((item) => item.done >= item.course.total);
  return {
    complete,
    started: best.done > 0,
    done: best.done,
    total: best.course.total,
    percent: best.course.total
      ? Math.round((best.done / best.course.total) * 100)
      : 0,
    courseSlug: best.course.slug,
    courseTotal: best.course.total,
    courseDone: best.done,
  };
}

export type PathState = {
  steps: StepState[];
  doneSteps: number;
  totalSteps: number;
  percent: number;
  /** Index of the first step that still needs work, or -1 when finished. */
  nextStep: number;
};

export function pathState(path: PathView, progress: ProgressMap): PathState {
  const steps = path.steps.map((step) => stepState(step, progress));
  const available = path.steps
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => !step.soon);
  const doneSteps = available.filter(({ index }) => steps[index].complete).length;
  const nextStep = available.find(({ index }) => !steps[index].complete)?.index ?? -1;

  return {
    steps,
    doneSteps,
    totalSteps: available.length,
    percent: available.length
      ? Math.round((doneSteps / available.length) * 100)
      : 0,
    nextStep,
  };
}
