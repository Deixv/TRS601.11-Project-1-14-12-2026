import type { ReactNode } from "react";
import { slugify } from "./content";

/* ------------------------------------------------------------------ */
/* Inline formatting                                                  */
/* ------------------------------------------------------------------ */

const INLINE_PATTERN =
  /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function parseInline(text: string, keyPrefix = "inline"): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_PATTERN.lastIndex = 0;

  while ((match = INLINE_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${match.index}`;

    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(
        <code key={key} className="rounded-sm bg-forest/8 px-1.5 py-0.5 font-sans text-[0.88em] text-forest">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        const external = /^https?:/i.test(href);
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            className="text-forest underline decoration-earth/60 decoration-1 underline-offset-4 transition-colors hover:decoration-forest"
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

/* ------------------------------------------------------------------ */
/* Markdown renderer                                                  */
/* ------------------------------------------------------------------ */

const CALLOUT_LABELS: Record<string, { label: string; tone: string }> = {
  note: { label: "Research note", tone: "note" },
  pending: { label: "Verification note", tone: "pending" },
  warning: { label: "Important", tone: "pending" },
};

function splitTableRow(line: string): string[] {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index];
    const next = lines[index + 1] ?? "";

    if (!line.trim()) {
      index += 1;
      continue;
    }

    /* Callout containers */
    const callout = line.match(/^:::(\w+)/);
    if (callout) {
      const type = callout[1];
      const inner: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith(":::")) {
        inner.push(lines[index]);
        index += 1;
      }
      index += 1;
      const meta = CALLOUT_LABELS[type] ?? { label: "Note", tone: "note" };
      const isPending = meta.tone === "pending";
      blocks.push(
        <aside
          key={`callout-${key++}`}
          className={`my-8 border-l-2 py-4 pl-5 pr-4 sm:pl-6 ${
            isPending ? "border-earth bg-earth/8" : "border-olive/50 bg-olive/6"
          }`}
        >
          <p
            className={`mb-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${
              isPending ? "text-earth" : "text-olive"
            }`}
          >
            {meta.label}
          </p>
          <div className="report-prose text-[0.98rem] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
            <Markdown content={inner.join("\n")} />
          </div>
        </aside>,
      );
      continue;
    }

    /* Headings */
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text);
      if (level === 2) {
        blocks.push(
          <h2
            key={`h-${key++}`}
            id={id}
            data-report-target
            className="mt-14 mb-5 scroll-mt-28 font-serif text-[1.8rem] leading-[1.2] text-forest sm:text-[2.05rem]"
          >
            {parseInline(text, `h2-${key}`)}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={`h-${key++}`}
            id={id}
            className="mt-10 mb-3 scroll-mt-28 font-serif text-[1.35rem] leading-snug text-forest"
          >
            {parseInline(text, `h3-${key}`)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={`h-${key++}`}
            id={id}
            className="mt-8 mb-3 font-sans text-[0.95rem] font-semibold text-forest"
          >
            {parseInline(text, `h4-${key}`)}
          </h4>,
        );
      }
      index += 1;
      continue;
    }

    /* Horizontal rule */
    if (/^---+$/.test(line.trim())) {
      blocks.push(<hr key={`hr-${key++}`} className="my-10 border-forest/12" />);
      index += 1;
      continue;
    }

    /* Blockquote */
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].startsWith(">")) {
        quoteLines.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push(
        <blockquote
          key={`quote-${key++}`}
          className="my-8 border-l border-earth/70 pl-6 sm:pl-7"
        >
          {quoteLines.map((quoteLine, quoteIndex) =>
            quoteLine.trim() ? (
              <p
                key={quoteIndex}
                className="mb-2 font-serif text-[1.28rem] leading-[1.55] text-forest/90 italic sm:text-[1.4rem]"
              >
                {parseInline(quoteLine, `quote-${quoteIndex}`)}
              </p>
            ) : null,
          )}
        </blockquote>,
      );
      continue;
    }

    /* Table */
    if (line.includes("|") && /^\|?[\s:\-|]+\|?$/.test(next) && next.includes("-")) {
      const header = splitTableRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      blocks.push(
        <div key={`table-${key++}`} className="my-8 overflow-x-auto border border-forest/15">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9rem]">
            <thead>
              <tr className="bg-forest text-ivory">
                {header.map((cell, cellIndex) => (
                  <th
                    key={cellIndex}
                    scope="col"
                    className="border-b border-forest/30 px-4 py-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.13em]"
                  >
                    {parseInline(cell, `th-${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-forest/12 last:border-b-0 even:bg-forest/[0.035]">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 align-top text-charcoal/75">
                      {parseInline(cell, `td-${rowIndex}-${cellIndex}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    /* Unordered list */
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*]\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ul key={`ul-${key++}`} className="my-6 space-y-3 pl-0">
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="relative pl-6 text-[1.01rem] leading-[1.8] text-charcoal/78">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.72em] h-[5px] w-[5px] rounded-full bg-earth"
              />
              {parseInline(item, `li-${itemIndex}`)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    /* Ordered list */
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={`ol-${key++}`} className="my-6 space-y-3.5 pl-0">
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="flex gap-4 text-[1.01rem] leading-[1.8] text-charcoal/78">
              <span className="mt-0.5 shrink-0 font-serif text-[1.05rem] text-earth tabular-nums">
                {String(itemIndex + 1).padStart(2, "0")}
              </span>
              <span>{parseInline(item, `oli-${itemIndex}`)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    /* Paragraph */
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,6}\s|>|:::|[-*]\s|\d+\.\s|---)/.test(lines[index]) &&
      !(lines[index].includes("|") && /^\|?[\s:\-|]+\|?$/.test(lines[index + 1] ?? ""))
    ) {
      paragraph.push(lines[index]);
      index += 1;
    }
    if (paragraph.length === 0) {
      blocks.push(
        <p key={`p-${key++}`} className="my-5 text-[1.02rem] leading-[1.85] text-charcoal/78">
          {parseInline(line, `p-${key}`)}
        </p>,
      );
      index += 1;
      continue;
    }

    blocks.push(
      <p key={`p-${key++}`} className="my-5 text-[1.02rem] leading-[1.85] text-charcoal/78">
        {parseInline(paragraph.join(" "), `p-${key}`)}
      </p>,
    );
  }

  return <>{blocks}</>;
}
