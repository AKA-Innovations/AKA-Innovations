"use client";

import { useRef, useState } from "react";

import { slugify } from "@/lib/utils";
import { TextInput } from "@/components/admin/ui/field";

/**
 * Slug input that mirrors a source field (by element id) until the user
 * edits it manually.
 */
export function SlugInput({
  name = "slug",
  sourceId,
  defaultValue = "",
}: {
  name?: string;
  sourceId: string;
  defaultValue?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const touched = useRef(defaultValue !== "");

  function syncFromSource() {
    if (touched.current) return;
    const el = document.getElementById(sourceId) as HTMLInputElement | null;
    if (el) setValue(slugify(el.value));
  }

  return (
    <TextInput
      name={name}
      id={name}
      value={value}
      onChange={(e) => {
        touched.current = true;
        setValue(e.target.value);
      }}
      onFocus={syncFromSource}
      // also catch the common case: user tabs straight from name to slug
      onPointerEnter={syncFromSource}
      placeholder="my-service"
    />
  );
}
