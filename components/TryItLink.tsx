"use client";

import { usePathname } from "next/navigation";
import { playgroundHref, snippetLanguage } from "@/lib/playground";

/**
 * Opens a lesson code block in the playground in a new tab, so the lesson stays
 * where it is. `from` lets the playground offer a way back when a browser opens
 * the link in the same tab instead.
 *
 * A plain anchor rather than next/link: the client router navigates in the same
 * tab even with target="_blank".
 */
export function TryItLink({ lang, code }: { lang: string; code: string }) {
  const target = snippetLanguage(lang);
  const pathname = usePathname();
  if (!target) return null;

  const href = `${playgroundHref(target, code)}&from=${encodeURIComponent(
    pathname ?? "",
  )}`;

  return (
    <a
      href={href}
      className="tryit-btn"
      target="_blank"
      rel="noreferrer"
    >
      Try it <span aria-hidden="true">↗</span>
      <span className="sr-only"> in the playground</span>
    </a>
  );
}
