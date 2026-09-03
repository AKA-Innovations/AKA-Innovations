import "server-only";

import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

marked.setOptions({ gfm: true, breaks: true });

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "a", "ul", "ol", "li", "blockquote", "hr", "br",
    "strong", "em", "del", "code", "pre",
    "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel"],
    img: ["src", "alt", "title"],
    code: ["class"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: {
        ...attribs,
        rel: "noopener noreferrer",
        ...(attribs.href?.startsWith("http") ? { target: "_blank" } : {}),
      },
    }),
  },
};

/** Parses Markdown to sanitized HTML. Safe to render with dangerouslySetInnerHTML. */
export function renderMarkdown(markdown: string): string {
  const raw = marked.parse(markdown ?? "", { async: false }) as string;
  return sanitizeHtml(raw, SANITIZE_OPTIONS);
}

/** Plain-text excerpt fallback from Markdown content. */
export function excerptFromMarkdown(markdown: string, max = 160): string {
  const text = sanitizeHtml(
    marked.parse(markdown ?? "", { async: false }) as string,
    { allowedTags: [], allowedAttributes: {} },
  )
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}
