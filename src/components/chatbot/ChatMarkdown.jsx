import { Fragment } from "react";

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g;
const BULLET = /^\s*[-*]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;

function renderInline(text) {
  return text.split(INLINE).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={index} className="bg-paper px-1 text-[13px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function readBlocks(text) {
  const blocks = [];
  for (const line of text.split("\n")) {
    const kind = BULLET.test(line) ? "ul" : NUMBER.test(line) ? "ol" : line.trim() === "" ? "gap" : "p";
    if (kind === "gap") {
      blocks.push({ kind: "gap" });
      continue;
    }
    const content = kind === "ul" ? line.replace(BULLET, "") : kind === "ol" ? line.replace(NUMBER, "") : line.trim();
    const last = blocks.at(-1);
    if ((kind === "ul" || kind === "ol") && last?.kind === kind) last.items.push(content);
    else if (kind === "ul" || kind === "ol") blocks.push({ kind, items: [content] });
    else blocks.push({ kind: "p", text: content });
  }
  return blocks.filter((block) => block.kind !== "gap");
}

export default function ChatMarkdown({ text }) {
  return (
    <div className="space-y-2 leading-relaxed">
      {readBlocks(text).map((block, index) => {
        if (block.kind === "ul") {
          return (
            <ul key={index} className="list-disc space-y-1 pl-5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.kind === "ol") {
          return (
            <ol key={index} className="list-decimal space-y-1 pl-5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item)}</li>
              ))}
            </ol>
          );
        }
        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
