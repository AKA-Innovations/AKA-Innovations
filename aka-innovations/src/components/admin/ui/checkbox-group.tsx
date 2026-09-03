"use client";

import { useState } from "react";

/**
 * Multi-select rendered as checkboxes. Serializes selected ids to a JSON
 * array in a hidden input named `name`.
 */
export function CheckboxGroup({
  name,
  options,
  defaultValue = [],
}: {
  name: string;
  options: { id: string; label: string }[];
  defaultValue?: string[];
}) {
  const [selected, setSelected] = useState<string[]>(defaultValue);

  function toggle(id: string) {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );
  }

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(selected)} />
      {options.length === 0 ? (
        <p className="text-sm text-muted-2">Nothing to choose from yet.</p>
      ) : (
        <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-lg border border-border bg-surface-2 p-3">
          {options.map((o) => (
            <label
              key={o.id}
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <input
                type="checkbox"
                checked={selected.includes(o.id)}
                onChange={() => toggle(o.id)}
                className="h-4 w-4 accent-accent"
              />
              {o.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
