"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

interface Pair {
  label: string;
  value: string;
}

/**
 * Repeatable label/value editor. Serializes to a JSON array of {label, value}
 * in a hidden input named `name` (used for project impact metrics).
 */
export function KeyValueEditor({
  name,
  defaultValue = [],
  labelPlaceholder = "Metric",
  valuePlaceholder = "Value",
}: {
  name: string;
  defaultValue?: Pair[];
  labelPlaceholder?: string;
  valuePlaceholder?: string;
}) {
  const [pairs, setPairs] = useState<Pair[]>(
    defaultValue.length ? defaultValue : [],
  );

  function update(i: number, patch: Partial<Pair>) {
    setPairs(pairs.map((p, idx) => (idx === i ? { ...p, ...patch } : p)));
  }

  const clean = pairs.filter((p) => p.label.trim() || p.value.trim());

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={JSON.stringify(clean)} />
      {pairs.map((p, i) => (
        <div key={i} className="flex gap-2">
          <input
            value={p.label}
            onChange={(e) => update(i, { label: e.target.value })}
            placeholder={labelPlaceholder}
            className="h-9 flex-1 rounded-lg border border-border bg-surface-2 px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
          <input
            value={p.value}
            onChange={(e) => update(i, { value: e.target.value })}
            placeholder={valuePlaceholder}
            className="h-9 w-32 rounded-lg border border-border bg-surface-2 px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
          <button
            type="button"
            aria-label="Remove row"
            onClick={() => setPairs(pairs.filter((_, idx) => idx !== i))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted hover:text-foreground"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => setPairs([...pairs, { label: "", value: "" }])}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-muted hover:text-foreground"
      >
        <Plus size={14} />
        Add row
      </button>
    </div>
  );
}
