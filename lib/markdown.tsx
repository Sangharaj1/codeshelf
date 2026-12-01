import React from "react";
import { CopyButton } from "@/components/CopyButton";
import { Reveal } from "@/components/Reveal";
import { RunCode } from "@/components/RunCode";

const RUNNABLE = new Set(["python", "py", "python3", "javascript", "js"]);

function inline(text: string, keyPrefix = "i"): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let n = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${n++}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        nodes.push(
          <a key={key} href={link[2]} target="_blank" rel="noreferrer">
            {link[1]}
          </a>,
        );
      }
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const BLOCK_START =
  /^(#{1,3}\s|~~~|```|:::\s*answer|>\s?|[-*]\s|\d+\.\s)/;

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").trim().split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    const fence = line.match(/^(~~~+|```+)\s*([\w+-]*)\s*$/);
    if (fence) {
      const marker = fence[1].slice(0, 3);
      const lang = fence[2] || "text";
      i++;
      const code: string[] = [];
      while (i < lines.length && !lines[i].startsWith(marker)) {
        code.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <Reveal key={key++}>
          <CodeBlock lang={lang} code={code.join("\n")} />
        </Reveal>,
      );
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(<h3 key={key++}>{inline(line.slice(4))}</h3>);
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(<h2 key={key++}>{inline(line.slice(3))}</h2>);
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(<h2 key={key++}>{inline(line.slice(2))}</h2>);
      i++;
      continue;
    }

    if (line.trim() === ":::answer") {
      i++;
      const answer: string[] = [];
      while (i < lines.length && lines[i].trim() !== ":::") {
        answer.push(lines[i]);
        i++;
      }
      i++; // closing :::
      blocks.push(
        <details key={key++} className="reveal">
          <summary>Show answer</summary>
          <div className="reveal-body">
            <Markdown source={answer.join("\n")} />
          </div>
        </details>,
      );
      continue;
    }

    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <aside key={key++} className="callout">
          {quote.map((q, qi) => (
            <p key={qi}>{inline(q, `q${key}-${qi}`)}</p>
          ))}
        </aside>,
      );
      continue;
    }

    if (/^[-*]\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++}>
          {items.map((item, ii) => (
            <li key={ii}>{inline(item, `l${key}-${ii}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++}>
          {items.map((item, ii) => (
            <li key={ii}>{inline(item, `o${key}-${ii}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraph: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !BLOCK_START.test(lines[i])
    ) {
      paragraph.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={key++}>{inline(paragraph.join(" "), `p${key}`)}</p>,
    );
  }

  return <div className="prose">{blocks}</div>;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  return (
    <div className="code-block">
      <div className="code-head">
        <span>{lang}</span>
        <div className="code-actions">
          {RUNNABLE.has(lang) && <RunCode code={code} lang={lang} />}
          <CopyButton text={code} />
        </div>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
