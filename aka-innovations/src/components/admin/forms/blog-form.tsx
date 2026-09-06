"use client";

import { FormShell, useFieldError } from "@/components/admin/ui/form-shell";
import { Field, TextInput, Textarea, Select } from "@/components/admin/ui/field";
import { SlugInput } from "@/components/admin/ui/slug-input";
import { TagInput } from "@/components/admin/ui/tag-input";
import { ImageInput } from "@/components/admin/ui/image-input";
import { ProRichEditor } from "@/components/admin/ui/pro-rich-editor";
import type { ActionResult } from "@/lib/actions/types";

export interface BlogFormValues {
  id?: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featuredImage: string | null;
  categoryName: string | null;
  tags: string[];
  authorId: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  status: string;
  publishedAt: string | null; // yyyy-MM-ddTHH:mm for datetime-local
}

function Fields({
  v,
  authors,
  categories,
}: {
  v: Partial<BlogFormValues>;
  authors: { id: string; name: string }[];
  categories: string[];
}) {
  const e = useFieldError;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <Field label="Title" htmlFor="title" error={e("title")}>
          <TextInput id="title" name="title" defaultValue={v.title ?? ""} required />
        </Field>
        <Field label="Slug" htmlFor="slug" error={e("slug")} hint="/blog/[slug]">
          <SlugInput sourceId="title" defaultValue={v.slug ?? ""} />
        </Field>
        <Field label="Excerpt" htmlFor="excerpt" error={e("excerpt")} hint="Optional — auto-generated from content if left blank">
          <Textarea id="excerpt" name="excerpt" rows={2} defaultValue={v.excerpt ?? ""} />
        </Field>
        <Field label="Rich Article Content & Media" error={e("content")}>
          <ProRichEditor name="content" defaultValue={v.content ?? ""} />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Publishing</p>
          <div className="mt-3 space-y-4">
            <Field label="Author" htmlFor="authorId" error={e("authorId")}>
              <Select id="authorId" name="authorId" defaultValue={v.authorId ?? ""}>
                <option value="">— Me —</option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label="Publish date"
              htmlFor="publishedAt"
              error={e("publishedAt")}
              hint="Set a future date to schedule. Leave blank to publish immediately."
            >
              <TextInput
                id="publishedAt"
                name="publishedAt"
                type="datetime-local"
                defaultValue={v.publishedAt ?? ""}
              />
            </Field>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Taxonomy</p>
          <div className="mt-3 space-y-4">
            <Field label="Category" htmlFor="categoryName" error={e("categoryName")}>
              <TextInput
                id="categoryName"
                name="categoryName"
                list="blog-categories"
                defaultValue={v.categoryName ?? ""}
                placeholder="e.g. Engineering"
              />
              <datalist id="blog-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Tags" error={e("tags")} hint="Press Enter to add">
              <TagInput name="tags" defaultValue={v.tags ?? []} />
            </Field>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs uppercase tracking-widest text-muted-2">Media & SEO</p>
          <div className="mt-3 space-y-4">
            <ImageInput name="featuredImage" defaultValue={v.featuredImage ?? ""} label="Featured image" />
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

export function BlogForm({
  values,
  authors,
  categories,
  action,
  onDelete,
}: {
  values?: Partial<BlogFormValues>;
  authors: { id: string; name: string }[];
  categories: string[];
  action: (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;
  onDelete?: () => Promise<ActionResult>;
}) {
  const isEdit = Boolean(values?.id);
  return (
    <FormShell
      action={action}
      redirectTo="/admin/blog"
      successMessage={isEdit ? "Post updated." : "Post created."}
      mode={isEdit ? "edit" : "create"}
      defaultStatus={values?.status ?? "DRAFT"}
      onDelete={onDelete}
    >
      <Fields v={values ?? {}} authors={authors} categories={categories} />
    </FormShell>
  );
}
