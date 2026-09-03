"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/admin/ui/toast";
import { ImageInput } from "@/components/admin/ui/image-input";
import { saveSettings } from "@/app/admin/(dashboard)/settings/actions";
import type { ActionResult } from "@/lib/actions/types";

export type SettingsField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "image" | "select";
  hint?: string;
  options?: { value: string; label: string }[];
};

export function SettingsSectionForm({
  section,
  title,
  description,
  fields,
  values,
}: {
  section: string;
  title: string;
  description?: string;
  fields: SettingsField[];
  values: Record<string, string>;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    saveSettings.bind(null, section),
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      toast(`${title} saved.`, "success");
      router.refresh();
    } else if (state && !state.ok && !state.fieldErrors) {
      toast(state.error, "error");
    }
  }, [state, toast, router, title]);

  const err = (n: string) =>
    state && !state.ok ? state.fieldErrors?.[n]?.[0] : undefined;

  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}

      <form action={action} className="mt-5 space-y-4">
        {fields.map((f) => (
          <div key={f.name}>
            {f.type === "image" ? (
              <ImageInput
                name={f.name}
                defaultValue={values[f.name] ?? ""}
                label={f.label}
              />
            ) : (
              <>
                <label
                  htmlFor={`${section}-${f.name}`}
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  {f.label}
                </label>
                {f.type === "textarea" ? (
                  <textarea
                    id={`${section}-${f.name}`}
                    name={f.name}
                    rows={3}
                    defaultValue={values[f.name] ?? ""}
                    className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                ) : f.type === "select" ? (
                  <select
                    id={`${section}-${f.name}`}
                    name={f.name}
                    defaultValue={values[f.name] ?? ""}
                    className="h-10 rounded-lg border border-border bg-surface-2 px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`${section}-${f.name}`}
                    name={f.name}
                    defaultValue={values[f.name] ?? ""}
                    className="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                )}
              </>
            )}
            {f.hint && !err(f.name) && (
              <p className="mt-1 text-xs text-muted-2">{f.hint}</p>
            )}
            {err(f.name) && (
              <p className="mt-1 text-xs text-red-400">{err(f.name)}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save"}
        </button>
      </form>
    </section>
  );
}
