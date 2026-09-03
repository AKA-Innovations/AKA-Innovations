"use client";

import { useRef, useState } from "react";
import { Bold, Italic, Link2, List, Heading2, Code } from "lucide-react";

/**
 * Lightweight Markdown editor: a textarea with a small formatting toolbar.
 * Content is stored as Markdown and rendered to sanitized HTML on the server.
 */
export function MarkdownEditor({
  name,
  defaultValue = "",
  rows = 16,
}: {
  name: string;
  defaultValue?: string;
  rows?: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(defaultValue);

  function wrap(before: string, after = before, placeholder = "text") {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + before + selected + after + value.slice(e);
    setValue(next);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = s + before.length;
      el.selectionEnd = s + before.length + selected.length;
    });
  }

  function prefixLine(prefix: string) {
    const el = ref.current;
    if (!el) return;
    const s = el.selectionStart;
    const lineStart = value.lastIndexOf("\n", s - 1) + 1;
    const next = value.slice(0, lineStart) + prefix + value.slice(lineStart);
    setValue(next);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = el.selectionEnd = s + prefix.length;
    });
  }

  const tool =
    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted hover:text-foreground";

  return (
    <div>
      <div className="mb-2 flex gap-1">
        <button type="button" className={tool} aria-label="Bold" onClick={() => wrap("**")}>
          <Bold size={14} />
        </button>
        <button type="button" className={tool} aria-label="Italic" onClick={() => wrap("_")}>
          <Italic size={14} />
        </button>
        <button type="button" className={tool} aria-label="Heading" onClick={() => prefixLine("## ")}>
          <Heading2 size={14} />
        </button>
        <button type="button" className={tool} aria-label="List" onClick={() => prefixLine("- ")}>
          <List size={14} />
        </button>
        <button type="button" className={tool} aria-label="Code" onClick={() => wrap("`")}>
          <Code size={14} />
        </button>
        <button
          type="button"
          className={tool}
          aria-label="Link"
          onClick={() => wrap("[", "](https://)", "link text")}
        >
          <Link2 size={14} />
        </button>
      </div>
      <textarea
        ref={ref}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
      <p className="mt-1 text-xs text-muted-2">
        Markdown supported · {value.length} characters · use “Preview” from the
        list to see the rendered post
      </p>
    </div>
  );
}
