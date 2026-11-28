"use client";

import { useEffect, useState } from "react";
import type { PathView } from "@/lib/paths";
import { pathState } from "@/lib/path-progress";
import {
  PROGRESS_EVENT,
  readProgress,
  type ProgressMap,
} from "@/lib/progress";

export function PathProgress({
  path,
  showLabel = true,
}: {
  path: PathView;
  showLabel?: boolean;
}) {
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

  return (
    <div className="path-progress">
      {showLabel && (
        <div className="progress-label">
          <span>
            {state.doneSteps} of {state.totalSteps} steps complete
          </span>
          <span>{state.percent}%</span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={state.percent}
        aria-label={`${path.title} progress`}
      >
        <div className="progress-fill" style={{ width: `${state.percent}%` }} />
      </div>
    </div>
  );
}
