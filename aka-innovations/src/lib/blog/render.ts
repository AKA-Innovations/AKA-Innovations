import "server-only";

import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

marked.setOptions({ gfm: true, breaks: true });

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "a", "ul", "ol", "li", "blockquote", "hr", "br",
    "strong", "em", "del", "code", "pre", "u", "s", "sub", "sup", "mark", "font", "span", "div",
    "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td",
    "iframe", "video", "source"
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel", "class", "style"],
    img: ["src", "alt", "title", "class", "style", "width", "height", "align"],
    figure: ["class", "style"],
    figcaption: ["class", "style"],
    iframe: ["src", "width", "height", "frameborder", "allow", "allowfullscreen", "class", "style"],
    video: ["src", "poster", "controls", "autoplay", "loop", "muted", "width", "height", "class", "style"],
    source: ["src", "type"],
    span: ["class", "style"],
    div: ["class", "style", "align"],
    p: ["class", "style", "align"],
    h1: ["class", "style", "align"],
    h2: ["class", "style", "align"],
    h3: ["class", "style", "align"],
    h4: ["class", "style", "align"],
    mark: ["class", "style"],
    font: ["color", "size", "face"],
    code: ["class"],
  },
  allowedStyles: {
    '*': {
      'color': [/^#(0-9a-f]{3,8})$/i, /^rgb\(/, /^hsl\(/, /^[a-z]+$/i],
      'background-color': [/^#(0-9a-f]{3,8})$/i, /^rgb\(/, /^hsl\(/, /^[a-z]+$/i, /^transparent$/],
      'text-align': [/^left$/, /^right$/, /^center$/, /^justify$/],
      'font-size': [/^\d+(px|em|rem|%)$/],
      'font-weight': [/^\d+$/, /^bold$/, /^normal$/],
      'font-style': [/^italic$/, /^normal$/],
      'text-decoration': [/^underline$/, /^line-through$/, /^none$/],
      'float': [/^left$/, /^right$/, /^none$/],
      'margin': [/.*/],
      'padding': [/.*/],
      'max-width': [/.*/],
      'width': [/.*/],
      'height': [/.*/]
    }
  },
  allowedSchemes: ["http", "https", "mailto", "data"],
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

/** Parses HTML or Markdown to sanitized HTML. Safe to render with dangerouslySetInnerHTML. */
export function renderMarkdown(content: string): string {
  const trimmed = (content || "").trim();
  let raw = trimmed;
  
  // If it doesn't look like HTML tags, run through marked parser first
  if (!trimmed.startsWith("<") && !/<[a-z][\s\S]*>/i.test(trimmed)) {
    raw = marked.parse(trimmed, { async: false }) as string;
  }
  
  return sanitizeHtml(raw, SANITIZE_OPTIONS);
}

/** Plain-text excerpt fallback from HTML or Markdown content. */
export function excerptFromMarkdown(content: string, max = 160): string {
  const text = sanitizeHtml(
    content || "",
    { allowedTags: [], allowedAttributes: {} },
  )
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}
