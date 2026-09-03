"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea } from "@/components/admin/ui/field";
import type { ActionResult } from "@/lib/actions/types";

export interface FaqFormValues {
  id?: string;
  question: string;
  answer: string;
  order: number;
  status: string;
}

export function FaqForm({
  values,
  action,
  onDelete,
}: {
  values?: Partial<FaqFormValues>;
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const e = useFieldError;
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/faqs"
      successMessage={isEdit ? "FAQ updated." : "FAQ created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <div className="max-w-2xl space-y-6">
        <Field label="Question" htmlFor="question" error={e("question")}>
          <TextInput id="question" name="question" defaultValue={values?.question ?? ""} required />
        </Field>
        <Field label="Answer" htmlFor="answer" error={e("answer")}>
          <Textarea id="answer" name="answer" rows={5} defaultValue={values?.answer ?? ""} required />
        </Field>
        <Field label="Order" htmlFor="order" error={e("order")}>
          <TextInput id="order" name="order" type="number" min={0} defaultValue={values?.order ?? 0} className="max-w-[8rem]" />
        </Field>
      </div>
    </FormShell>
  );
}
