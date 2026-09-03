"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea, Select } from "@/components/admin/ui/field";
import { TagInput } from "@/components/admin/ui/tag-input";
import { SlugInput } from "@/components/admin/ui/slug-input";
import { ImageInput } from "@/components/admin/ui/image-input";
import { KeyValueEditor } from "@/components/admin/ui/key-value-editor";
import { CheckboxGroup } from "@/components/admin/ui/checkbox-group";
import type { ActionResult } from "@/lib/actions/types";

export interface ProjectFormValues {
  id?: string;
  name: string;
  slug: string;
  coverImage: string | null;
  shortDescription: string;
  detailedDescription: string | null;
  client: string | null;
  industry: string | null;
  categoryId: string | null;
  services: string[];
  technologies: string[];
  objectives: string | null;
  challenges: string | null;
  solution: string | null;
  results: string | null;
  liveUrl: string | null;
  caseStudyUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  order: number;
  featured: boolean;
  status: string;
  metrics: { label: string; value: string }[];
  teamMemberIds: string[];
}

function Fields({
  v,
  categories,
  teamMembers,
}: {
  v: Partial<ProjectFormValues>;
  categories: { id: string; name: string }[];
  teamMembers: { id: string; name: string }[];
}) {
  const e = useFieldError;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <Field label="Name" htmlFor="name" error={e("name")}>
          <TextInput id="name" name="name" defaultValue={v.name ?? ""} required />
        </Field>
        <Field label="Slug" htmlFor="slug" error={e("slug")} hint="/work/[slug]">
          <SlugInput sourceId="name" defaultValue={v.slug ?? ""} />
        </Field>
        <ImageInput name="coverImage" defaultValue={v.coverImage ?? ""} label="Cover image" />
        <Field label="Short description" htmlFor="shortDescription" error={e("shortDescription")}>
          <Textarea id="shortDescription" name="shortDescription" rows={2} defaultValue={v.shortDescription ?? ""} required />
        </Field>
        <Field label="Detailed description" htmlFor="detailedDescription" error={e("detailedDescription")}>
          <Textarea id="detailedDescription" name="detailedDescription" rows={4} defaultValue={v.detailedDescription ?? ""} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Client" htmlFor="client" error={e("client")}>
            <TextInput id="client" name="client" defaultValue={v.client ?? ""} />
          </Field>
          <Field label="Industry" htmlFor="industry" error={e("industry")}>
            <TextInput id="industry" name="industry" defaultValue={v.industry ?? ""} />
          </Field>
        </div>
        <Field label="Services" error={e("services")}>
          <TagInput name="services" defaultValue={v.services ?? []} />
        </Field>
        <Field label="Technologies" error={e("technologies")}>
          <TagInput name="technologies" defaultValue={v.technologies ?? []} />
        </Field>
        <Field label="Objectives" htmlFor="objectives" error={e("objectives")}>
          <Textarea id="objectives" name="objectives" rows={3} defaultValue={v.objectives ?? ""} />
        </Field>
        <Field label="Challenges" htmlFor="challenges" error={e("challenges")}>
          <Textarea id="challenges" name="challenges" rows={3} defaultValue={v.challenges ?? ""} />
        </Field>
        <Field label="Solution" htmlFor="solution" error={e("solution")}>
          <Textarea id="solution" name="solution" rows={3} defaultValue={v.solution ?? ""} />
        </Field>
        <Field label="Results" htmlFor="results" error={e("results")}>
          <Textarea id="results" name="results" rows={3} defaultValue={v.results ?? ""} />
        </Field>
        <Field label="Impact metrics" error={e("metrics")} hint="Short label + value, e.g. Conversion / +34%">
          <KeyValueEditor name="metrics" defaultValue={v.metrics ?? []} />
        </Field>
        <Field label="Team members" error={e("teamMemberIds")} hint="Who contributed to this project">
          <CheckboxGroup
            name="teamMemberIds"
            defaultValue={v.teamMemberIds ?? []}
            options={teamMembers.map((m) => ({ id: m.id, label: m.name }))}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Live URL" htmlFor="liveUrl" error={e("liveUrl")}>
            <TextInput id="liveUrl" name="liveUrl" defaultValue={v.liveUrl ?? ""} />
          </Field>
          <Field label="Case study URL" htmlFor="caseStudyUrl" error={e("caseStudyUrl")}>
            <TextInput id="caseStudyUrl" name="caseStudyUrl" defaultValue={v.caseStudyUrl ?? ""} />
          </Field>
        </div>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Display</p>
          <div className="mt-3 space-y-4">
            <Field label="Category" htmlFor="categoryId" error={e("categoryId")}>
              <Select id="categoryId" name="categoryId" defaultValue={v.categoryId ?? ""}>
                <option value="">— None —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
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
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">SEO</p>
          <div className="mt-3 space-y-4">
            <Field label="SEO title" htmlFor="seoTitle" error={e("seoTitle")}>
              <TextInput id="seoTitle" name="seoTitle" defaultValue={v.seoTitle ?? ""} />
            </Field>
            <Field label="SEO description" htmlFor="seoDescription" error={e("seoDescription")}>
              <Textarea id="seoDescription" name="seoDescription" rows={3} defaultValue={v.seoDescription ?? ""} />
            </Field>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function ProjectForm({
  values,
  categories,
  teamMembers,
  action,
  onDelete,
}: {
  values?: Partial<ProjectFormValues>;
  categories: { id: string; name: string }[];
  teamMembers: { id: string; name: string }[];
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/projects"
      successMessage={isEdit ? "Project updated." : "Project created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <Fields v={values ?? {}} categories={categories} teamMembers={teamMembers} />
    </FormShell>
  );
}
