"use client";

export type ConsoleMessage = {
  id: number;
  level: "log" | "info" | "warn" | "error" | "system";
  text: string;
};

const MARK: Record<ConsoleMessage["level"], string> = {
  log: "›",
  info: "›",
  warn: "!",
  error: "✕",
  system: "·",
};

export function ConsolePanel({
  messages,
  status,
  notice,
  empty,
  onClear,
}: {
  messages: ConsoleMessage[];
  status: string | null;
  /** Set when the selected language cannot be executed. */
  notice?: string;
  empty: string;
  onClear: () => void;
}) {
  return (
    <section className="pg-console" aria-label="Console output">
      <div className="pg-console-head">
        <span>Output</span>
        <span className="pg-console-tools">
          {status && (
            <span className="pg-status" aria-live="polite">
              <span className="pg-status-dot" aria-hidden="true" />
              {status}
            </span>
          )}
          <button
            type="button"
            className="pg-console-clear"
            onClick={onClear}
            disabled={messages.length === 0}
          >
            Clear
          </button>
        </span>
      </div>

      <div className="pg-console-body" aria-live="polite">
        {notice ? (
          <div className="pg-notice">
            <strong>Execution is not available here yet</strong>
            <p>{notice}</p>
          </div>
        ) : messages.length === 0 ? (
          <p className="pg-console-empty">{empty}</p>
        ) : (
          messages.map((message) => (
            <p className="pg-msg" data-level={message.level} key={message.id}>
              <span className="pg-msg-mark" aria-hidden="true">
                {MARK[message.level]}
              </span>
              <span>{message.text}</span>
            </p>
          ))
        )}
      </div>
    </section>
  );
}
