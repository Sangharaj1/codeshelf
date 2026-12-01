"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      className="btn btn-ghost cheatsheet-actions"
      onClick={() => window.print()}
    >
      Print this sheet
    </button>
  );
}
