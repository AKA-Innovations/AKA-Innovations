"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea } from "@/components/admin/ui/field";
import type { ActionResult } from "@/lib/actions/types";

export interface ProcessFormValues {
  id?: string;
  title: string;
  description: string;
  icon: string | null;
  number: number;
  order: number;
  status: string;
}

export function ProcessForm({
  values,
  action,
  onDelete,
}: {
  values?: Partial<ProcessFormValues>;
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const e = useFieldError;
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/process"
      successMessage={isEdit ? "Process step updated." : "Process step created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <div className="max-w-2xl space-y-6">
        <Field label="Title" htmlFor="title" error={e("title")}>
          <TextInput id="title" name="title" defaultValue={values?.title ?? ""} required />
        </Field>
        <Field label="Description" htmlFor="description" error={e("description")}>
          <Textarea id="description" name="description" rows={4} defaultValue={values?.description ?? ""} required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Step number" htmlFor="number" error={e("number")}>
            <TextInput id="number" name="number" type="number" min={1} defaultValue={values?.number ?? 1} />
          </Field>
          <Field label="Order" htmlFor="order" error={e("order")}>
            <TextInput id="order" name="order" type="number" min={0} defaultValue={values?.order ?? 0} />
          </Field>
          <Field label="Icon" htmlFor="icon" error={e("icon")} hint="Lucide name">
            <TextInput id="icon" name="icon" defaultValue={values?.icon ?? ""} />
          </Field>
        </div>
      </div>
    </FormShell>
  );
}
