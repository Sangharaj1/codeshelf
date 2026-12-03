"use client";

import { useEffect, useRef } from "react";
import { highlightLine } from "@/lib/highlight";

/**
 * A textarea layered over highlighted text. No editor package is downloaded:
 * the highlighter already used by lessons does the colouring, and the textarea
 * keeps native selection, undo and IME behaviour.
 */
export function CodeEditor({
  id,
  label,
  language,
  value,
  onChange,
  onRun,
  indent = 2,
}: {
  id: string;
  label: string;
  language: string;
  value: string;
  onChange: (next: string) => void;
  onRun?: () => void;
  indent?: number;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = value.split("\n");

  const syncScroll = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    if (layerRef.current) {
      layerRef.current.style.transform = `translate(${-textarea.scrollLeft}px, ${-textarea.scrollTop}px)`;
    }
    if (gutterRef.current) {
      gutterRef.current.style.transform = `translateY(${-textarea.scrollTop}px)`;
    }
  };

  // A new value can arrive from Reset or an example change while scrolled down.
  useEffect(syncScroll, [value]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const spaces = " ".repeat(indent);
      onChange(`${value.slice(0, start)}${spaces}${value.slice(end)}`);
      requestAnimationFrame(() => {
        target.selectionStart = start + spaces.length;
        target.selectionEnd = start + spaces.length;
      });
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      onRun?.();
    }
  };

  return (
    <div className="pg-editor">
      <div className="pg-editor-head">
        <span className="pg-file">
          <span className="pg-file-dot" data-lang={language} aria-hidden="true" />
          {label}
        </span>
        <span className="pg-editor-meta">
          {lines.length} {lines.length === 1 ? "line" : "lines"}
        </span>
      </div>
      <div className="pg-editor-body">
        <div className="pg-gutter" aria-hidden="true">
          <div ref={gutterRef} className="pg-gutter-inner">
            {lines.map((_, index) => (
              <span key={index}>{index + 1}</span>
            ))}
          </div>
        </div>
        <div className="pg-code">
          <div className="pg-highlight" aria-hidden="true">
            <div ref={layerRef} className="pg-layer">
              {lines.map((line, index) => (
                <span className="pg-code-line" key={index}>
                  {highlightLine(line, language)}
                </span>
              ))}
            </div>
          </div>
          <textarea
            id={id}
            ref={textareaRef}
            value={value}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            wrap="off"
            aria-label={`${label} code editor`}
            onChange={(event) => onChange(event.target.value)}
            onScroll={syncScroll}
            onKeyDown={onKeyDown}
          />
        </div>
      </div>
    </div>
  );
}
