import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { getLiveBlogPosts } from "@/lib/blog-posts";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Removes [label](href) markup, keeping the label: for meta tags and JSON-LD. */
export function stripInlineLinks(text: string) {
  return text.replace(LINK_PATTERN, "$1");
}

/**
 * Renders blog text with inline links written as [label](/path) or
 * [label](https://...). Internal paths go through the locale-aware Link.
 * A link to a blog article that is not live yet (scheduled or held) renders
 * as plain text until the article is published.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let liveSlugs: Set<string> | undefined;
  const isLiveTarget = (href: string) => {
    const slug = href.match(/^\/blog\/([^/?#]+)$/)?.[1];
    if (!slug) return true;
    liveSlugs ??= new Set(getLiveBlogPosts().map((post) => post.slug));
    return liveSlugs.has(slug);
  };
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }
    const className = "font-medium text-primary underline underline-offset-4 hover:no-underline";
    if (!isLiveTarget(href)) {
      parts.push(label);
      lastIndex = start + whole.length;
      continue;
    }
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
