import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface RichTextProps {
  text: string;
  dark?: boolean;
  className?: string;
}

/**
 * Parses inline link tokens:
 * - Internal: [[anchor text|/path]]
 * - External: [[ext:anchor text|https://...]]
 * Renders underlined links with vivid popup accent color on the body.
 */
export function RichText({ text, dark = false, className = "" }: RichTextProps) {
  const tokenRegex = /\[\[(ext:)?([^|\]]+)\|([^\]]+)\]\]/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const isExternal = Boolean(match[1]);
    const label = match[2];
    const href = match[3];
    const linkClass = dark ? "body-link-dark" : "body-link";

    if (isExternal) {
      parts.push(
        <a
          key={`ext-${keyCounter++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} inline-flex items-baseline gap-1`}
        >
          <span>{label}</span>
          <ExternalLink className="inline h-3.5 w-3.5 shrink-0 translate-y-0.5" aria-hidden="true" />
        </a>
      );
    } else {
      parts.push(
        <Link key={`int-${keyCounter++}`} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <p className={className}>{parts}</p>;
}
