import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Removes [label](href) markup, keeping the label: for meta tags and JSON-LD. */
export function stripInlineLinks(text: string) {
  return text.replace(LINK_PATTERN, "$1");
}

/**
 * Renders blog text with inline links written as [label](/path) or
 * [label](https://...). Internal paths go through the locale-aware Link.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }
    const className = "font-medium text-primary underline underline-offset-4 hover:no-underline";
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${start}-${href}`} href={href} className={className}>
          {label}
        </Link>
      ) : (
        <a key={`${start}-${href}`} href={href} className={className} rel="noopener noreferrer" target="_blank">
          {label}
        </a>
      ),
    );
    lastIndex = start + whole.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
