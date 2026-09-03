"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea, Select } from "@/components/admin/ui/field";
import { ImageInput } from "@/components/admin/ui/image-input";
import type { ActionResult } from "@/lib/actions/types";

export interface TestimonialFormValues {
  id?: string;
  clientName: string;
  company: string | null;
  position: string | null;
  image: string | null;
  quote: string;
  rating: number;
  projectId: string | null;
  order: number;
  featured: boolean;
  status: string;
}

function Fields({
  v,
  projects,
}: {
  v: Partial<TestimonialFormValues>;
  projects: { id: string; name: string }[];
}) {
  const e = useFieldError;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <Field label="Client name" htmlFor="clientName" error={e("clientName")}>
          <TextInput id="clientName" name="clientName" defaultValue={v.clientName ?? ""} required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company" htmlFor="company" error={e("company")}>
            <TextInput id="company" name="company" defaultValue={v.company ?? ""} />
          </Field>
          <Field label="Position" htmlFor="position" error={e("position")}>
            <TextInput id="position" name="position" defaultValue={v.position ?? ""} />
          </Field>
        </div>
        <ImageInput name="image" defaultValue={v.image ?? ""} label="Profile image" />
        <Field label="Testimonial" htmlFor="quote" error={e("quote")}>
          <Textarea id="quote" name="quote" rows={5} defaultValue={v.quote ?? ""} required />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Details</p>
          <div className="mt-3 space-y-4">
            <Field label="Rating (1–5)" htmlFor="rating" error={e("rating")}>
              <TextInput id="rating" name="rating" type="number" min={1} max={5} defaultValue={v.rating ?? 5} />
            </Field>
            <Field label="Related project" htmlFor="projectId" error={e("projectId")}>
              <Select id="projectId" name="projectId" defaultValue={v.projectId ?? ""}>
                <option value="">— None —</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Order" htmlFor="order" error={e("order")}>
              <TextInput id="order" name="order" type="number" min={0} defaultValue={v.order ?? 0} />
            </Field>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" name="featured" defaultChecked={v.featured ?? false} className="h-4 w-4 accent-accent" />
              Featured
            </label>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function TestimonialForm({
  values,
  projects,
  action,
  onDelete,
}: {
  values?: Partial<TestimonialFormValues>;
  projects: { id: string; name: string }[];
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/testimonials"
      successMessage={isEdit ? "Testimonial updated." : "Testimonial created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <Fields v={values ?? {}} projects={projects} />
    </FormShell>
  );
}
