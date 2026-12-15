import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export type RichTextProps = {
  text: string;
  linkClassName?: string;
};

/**
 * Wandelt `[Ankertext](/pfad)` in Links und `**Text**` in Fettung um.
 * Externe Ziele öffnen in einem neuen Tab.
 */
export function RichText({ text, linkClassName }: RichTextProps) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index));

    const [, label, href, bold] = match;
    if (bold) {
      nodes.push(
        <strong key={index} className="font-semibold text-ink">
          {bold}
        </strong>,
      );
    } else if (label && href) {
      const className = cn(
        "font-medium text-brand underline underline-offset-4 transition-motion hover:text-brand-dark",
        linkClassName,
      );
      nodes.push(
        href.startsWith("http") ? (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
            {label}
          </a>
        ) : (
          <Link key={index} href={href} className={className}>
            {label}
          </Link>
        ),
      );
    }
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return <>{nodes}</>;
}
