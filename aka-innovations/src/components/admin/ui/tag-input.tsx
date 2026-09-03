"use client";

import { useState } from "react";
import { X } from "lucide-react";

/**
 * Editable list of short string values. Serializes to a JSON array in a hidden
 * input named `name` so it round-trips through FormData / the Zod schema.
 */
export function TagInput({
  name,
  defaultValue = [],
  placeholder = "Type and press Enter",
}: {
  name: string;
  defaultValue?: string[];
  placeholder?: string;
}) {
  const [tags, setTags] = useState<string[]>(defaultValue);
  const [draft, setDraft] = useState("");

  function add(value: string) {
    const v = value.trim();
    if (v && !tags.includes(v)) setTags([...tags, v]);
    setDraft("");
  }

  return (
    <div className="rounded-lg border border-border bg-surface-2 p-2">
      <input type="hidden" name={name} value={JSON.stringify(tags)} />
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-xs text-foreground"
          >
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              onClick={() => setTags(tags.filter((x) => x !== t))}
              className="text-muted-2 hover:text-foreground"
            >
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add(draft);
            } else if (e.key === "Backspace" && !draft && tags.length) {
              setTags(tags.slice(0, -1));
            }
          }}
          onBlur={() => draft && add(draft)}
          placeholder={placeholder}
          className="min-w-[8rem] flex-1 bg-transparent px-1 py-1 text-sm text-foreground outline-none placeholder:text-muted-2"
        />
      </div>
    </div>
  );
}
