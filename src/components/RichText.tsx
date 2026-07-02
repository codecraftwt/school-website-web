import { Fragment } from "react";

/**
 * Renders Strapi `richtext` (markdown-ish) content into styled HTML without a
 * heavy markdown dependency. Handles headings, bullet/numbered lists, blank-line
 * paragraphs, inline **bold** and line breaks — enough for typical CMS copy.
 */
function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={`${keyPrefix}-${i}`}>{part}</Fragment>;
  });
}

export function RichText({
  content,
  className = "",
}: {
  content?: string | null;
  className?: string;
}) {
  if (!content) return null;

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let paragraph: string[] = [];

  const flushList = () => {
    if (list.length && listType) {
      const items = list.map((li, i) => (
        <li key={`li-${blocks.length}-${i}`}>{renderInline(li, `li-${i}`)}</li>
      ));
      blocks.push(
        listType === "ul" ? (
          <ul key={`list-${blocks.length}`}>{items}</ul>
        ) : (
          <ol key={`list-${blocks.length}`}>{items}</ol>
        )
      );
    }
    list = [];
    listType = null;
  };

  const flushParagraph = () => {
    if (paragraph.length) {
      const text = paragraph.join(" ");
      blocks.push(
        <p key={`p-${blocks.length}`}>{renderInline(text, `p-${blocks.length}`)}</p>
      );
      paragraph = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push(<h3 key={`h3-${blocks.length}`}>{line.slice(4)}</h3>);
    } else if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push(<h2 key={`h2-${blocks.length}`}>{line.slice(3)}</h2>);
    } else if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      if (listType !== "ul") flushList();
      listType = "ul";
      list.push(line.replace(/^[-*]\s+/, ""));
    } else if (/^\d+\.\s+/.test(line)) {
      flushParagraph();
      if (listType !== "ol") flushList();
      listType = "ol";
      list.push(line.replace(/^\d+\.\s+/, ""));
    } else {
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();

  return <div className={`prose-content ${className}`}>{blocks}</div>;
}
