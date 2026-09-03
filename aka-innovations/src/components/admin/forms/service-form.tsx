"use client";

import { FormShell } from "@/components/admin/ui/form-shell";
import {
  Field,
  TextInput,
  Textarea,
} from "@/components/admin/ui/field";
import { TagInput } from "@/components/admin/ui/tag-input";
import { SlugInput } from "@/components/admin/ui/slug-input";
import { useFieldError } from "@/components/admin/ui/form-shell";
import type { ActionResult } from "@/lib/actions/types";

export interface ServiceFormValues {
  id?: string;
  name: string;
  slug: string;
  icon: string | null;
  shortDescription: string;
  detailedDescription: string | null;
  features: string[];
  technologies: string[];
  benefits: string[];
  pricing: string | null;
  ctaText: string | null;
  ctaUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  order: number;
  featured: boolean;
  status: string;
}

function Fields({ v }: { v: Partial<ServiceFormValues> }) {
  const e = useFieldError;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <Field label="Name" htmlFor="name" error={e("name")}>
          <TextInput id="name" name="name" defaultValue={v.name ?? ""} required />
        </Field>
        <Field label="Slug" htmlFor="slug" error={e("slug")} hint="Used in the public URL /services/[slug]">
          <SlugInput sourceId="name" defaultValue={v.slug ?? ""} />
        </Field>
        <Field label="Icon" htmlFor="icon" error={e("icon")} hint="Lucide icon name, e.g. Code2, Palette, TrendingUp">
          <TextInput id="icon" name="icon" defaultValue={v.icon ?? ""} />
        </Field>
        <Field label="Short description" htmlFor="shortDescription" error={e("shortDescription")}>
          <Textarea id="shortDescription" name="shortDescription" defaultValue={v.shortDescription ?? ""} rows={2} required />
        </Field>
        <Field label="Detailed description" htmlFor="detailedDescription" error={e("detailedDescription")}>
          <Textarea id="detailedDescription" name="detailedDescription" defaultValue={v.detailedDescription ?? ""} rows={5} />
        </Field>
        <Field label="Features" error={e("features")} hint="Press Enter to add">
          <TagInput name="features" defaultValue={v.features ?? []} />
        </Field>
        <Field label="Technologies" error={e("technologies")}>
          <TagInput name="technologies" defaultValue={v.technologies ?? []} />
        </Field>
        <Field label="Benefits / outcomes" error={e("benefits")}>
          <TagInput name="benefits" defaultValue={v.benefits ?? []} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="CTA text" htmlFor="ctaText" error={e("ctaText")}>
            <TextInput id="ctaText" name="ctaText" defaultValue={v.ctaText ?? ""} />
          </Field>
          <Field label="CTA URL" htmlFor="ctaUrl" error={e("ctaUrl")}>
            <TextInput id="ctaUrl" name="ctaUrl" defaultValue={v.ctaUrl ?? ""} />
          </Field>
        </div>
        <Field label="Pricing note" htmlFor="pricing" error={e("pricing")}>
          <TextInput id="pricing" name="pricing" defaultValue={v.pricing ?? ""} />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Display</p>
          <div className="mt-3 space-y-4">
            <Field label="Order" htmlFor="order" error={e("order")}>
              <TextInput id="order" name="order" type="number" min={0} defaultValue={v.order ?? 0} />
            </Field>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" name="featured" defaultChecked={v.featured ?? false} className="h-4 w-4 accent-accent" />
              Featured
            </label>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">SEO</p>
          <div className="mt-3 space-y-4">
            <Field label="SEO title" htmlFor="seoTitle" error={e("seoTitle")}>
              <TextInput id="seoTitle" name="seoTitle" defaultValue={v.seoTitle ?? ""} />
            </Field>
            <Field label="SEO description" htmlFor="seoDescription" error={e("seoDescription")}>
              <Textarea id="seoDescription" name="seoDescription" defaultValue={v.seoDescription ?? ""} rows={3} />
            </Field>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function ServiceForm({
  values,
  action,
  onDelete,
}: {
  values?: Partial<ServiceFormValues>;
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/services"
      successMessage={isEdit ? "Service updated." : "Service created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <Fields v={values ?? {}} />
    </FormShell>
  );
}
