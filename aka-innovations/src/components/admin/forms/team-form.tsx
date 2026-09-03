"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea } from "@/components/admin/ui/field";
import { TagInput } from "@/components/admin/ui/tag-input";
import { SlugInput } from "@/components/admin/ui/slug-input";
import { ImageInput } from "@/components/admin/ui/image-input";
import type { ActionResult } from "@/lib/actions/types";

export interface TeamFormValues {
  id?: string;
  fullName: string;
  slug: string;
  image: string | null;
  role: string;
  yearsExperience: number;
  shortDescription: string;
  bio: string | null;
  skills: string[];
  linkedinUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  otherUrl: string | null;
  order: number;
  featured: boolean;
  status: string;
}

function Fields({ v }: { v: Partial<TeamFormValues> }) {
  const e = useFieldError;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <Field label="Full name" htmlFor="fullName" error={e("fullName")}>
          <TextInput id="fullName" name="fullName" defaultValue={v.fullName ?? ""} required />
        </Field>
        <Field label="Slug" htmlFor="slug" error={e("slug")} hint="/team/[slug]">
          <SlugInput sourceId="fullName" defaultValue={v.slug ?? ""} />
        </Field>
        <ImageInput name="image" defaultValue={v.image ?? ""} label="Profile image" />
        {e("image")?.length ? (
          <p className="text-xs text-red-400">{e("image")![0]}</p>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Role / position" htmlFor="role" error={e("role")}>
            <TextInput id="role" name="role" defaultValue={v.role ?? ""} required />
          </Field>
          <Field label="Years of experience" htmlFor="yearsExperience" error={e("yearsExperience")}>
            <TextInput id="yearsExperience" name="yearsExperience" type="number" min={0} defaultValue={v.yearsExperience ?? 0} />
          </Field>
        </div>
        <Field label="Short description" htmlFor="shortDescription" error={e("shortDescription")}>
          <Textarea id="shortDescription" name="shortDescription" rows={2} defaultValue={v.shortDescription ?? ""} required />
        </Field>
        <Field label="Bio" htmlFor="bio" error={e("bio")}>
          <Textarea id="bio" name="bio" rows={5} defaultValue={v.bio ?? ""} />
        </Field>
        <Field label="Skills / expertise" error={e("skills")} hint="Press Enter to add">
          <TagInput name="skills" defaultValue={v.skills ?? []} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="LinkedIn URL" htmlFor="linkedinUrl" error={e("linkedinUrl")}>
            <TextInput id="linkedinUrl" name="linkedinUrl" defaultValue={v.linkedinUrl ?? ""} />
          </Field>
          <Field label="GitHub URL" htmlFor="githubUrl" error={e("githubUrl")}>
            <TextInput id="githubUrl" name="githubUrl" defaultValue={v.githubUrl ?? ""} />
          </Field>
          <Field label="Portfolio URL" htmlFor="portfolioUrl" error={e("portfolioUrl")}>
            <TextInput id="portfolioUrl" name="portfolioUrl" defaultValue={v.portfolioUrl ?? ""} />
          </Field>
          <Field label="Other URL" htmlFor="otherUrl" error={e("otherUrl")}>
            <TextInput id="otherUrl" name="otherUrl" defaultValue={v.otherUrl ?? ""} />
          </Field>
        </div>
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
      </aside>
    </div>
  );
}

export function TeamForm({
  values,
  action,
  onDelete,
}: {
  values?: Partial<TeamFormValues>;
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/team"
      successMessage={isEdit ? "Team member updated." : "Team member created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <Fields v={values ?? {}} />
    </FormShell>
  );
}
