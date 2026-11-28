"use client";

import { useEffect, useRef, useState } from "react";
import {
  LAST_KEY,
  PROGRESS_EVENT,
  readLast,
  readProgress,
  writeProgress,
} from "@/lib/progress";

type Payload = {
  app?: string;
  version?: number;
  progress?: Record<string, boolean>;
  last?: string | null;
};

function isProgressMap(value: unknown): value is Record<string, boolean> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.entries(value as Record<string, unknown>).every(
    ([key, done]) =>
      typeof key === "string" && key.includes("/") && typeof done === "boolean",
  );
}

export function ProgressTools() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sync = () => setCount(Object.keys(readProgress()).length);
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const download = () => {
    const payload: Payload = {
      app: "codeshelf",
      version: 1,
      progress: readProgress(),
      last: readLast(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `codeshelf-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Progress file downloaded.");
  };

  const restore = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const data = (parsed ?? {}) as Payload;
      const incoming = isProgressMap(parsed) ? parsed : data.progress;
      if (!isProgressMap(incoming)) {
        setMessage("That file does not look like CodeShelf progress.");
        return;
      }
      const merged = { ...readProgress(), ...incoming };
      writeProgress(merged);
      if (typeof data.last === "string" && data.last.includes("/")) {
        window.localStorage.setItem(LAST_KEY, data.last);
      }
      setMessage(
        `Restored ${Object.keys(incoming).length} completed lesson${
          Object.keys(incoming).length === 1 ? "" : "s"
        }.`,
      );
    } catch {
      setMessage("That file could not be read.");
    }
  };

  return (
    <div className="progress-tools">
      <span className="progress-tools-label">
        {count === 0
          ? "No progress saved in this browser yet"
          : `${count} lesson${count === 1 ? "" : "s"} saved in this browser`}
      </span>
      <div className="progress-tools-actions">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={download}
          disabled={count === 0}
        >
          Download progress
        </button>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => fileInput.current?.click()}
        >
          Restore from file
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void restore(file);
            event.target.value = "";
          }}
        />
      </div>
      {message && (
        <p className="progress-tools-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
