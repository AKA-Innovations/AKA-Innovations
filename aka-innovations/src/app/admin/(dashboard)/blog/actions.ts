"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { blogPostSchema } from "@/lib/validation/cms";
import { slugify } from "@/lib/utils";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";

function revalidate(slug?: string) {
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/");
  if (slug) revalidatePath(`/blog/${slug}`);
}

async function resolveCategory(name: string | null): Promise<string | null> {
  if (!name) return null;
  const cat = await db.blogCategory.upsert({
    where: { slug: slugify(name) },
    update: {},
    create: { name, slug: slugify(name) },
  });
  return cat.id;
}

async function tagConnect(names: string[]) {
  return names.map((name) => ({
    where: { slug: slugify(name) },
    create: { name, slug: slugify(name) },
  }));
}

type Parsed = ReturnType<typeof blogPostSchema.safeParse>;

function computePublishedAt(
  status: string,
  provided: Date | null | undefined,
  current: Date | null,
): Date | null {
  if (provided) return provided; // an explicit date/time was entered
  if (status === "PUBLISHED") return current ?? new Date(); // publish-now
  return current; // keep whatever was there (may be null)
}

export async function createBlogPost(
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult<{ id: string }>> {
  const session = await requireAdmin();
  const parsed: Parsed = blogPostSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return zodFail(parsed.error);

  const { categoryName, tags, authorId, publishedAt, ...data } = parsed.data;
  try {
    const post = await db.blogPost.create({
      data: {
        ...data,
        authorId: authorId ?? session.user.id,
        categoryId: await resolveCategory(categoryName),
        publishedAt: computePublishedAt(data.status, publishedAt, null),
        tags: { connectOrCreate: await tagConnect(tags) },
      },
    });
    revalidate(post.slug);
    return ok({ id: post.id });
  } catch (err) {
    return dbFail(err);
  }
}

export async function updateBlogPost(
  id: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin();
  const parsed: Parsed = blogPostSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return zodFail(parsed.error);

  const existing = await db.blogPost.findUnique({ where: { id } });
  if (!existing) return fail("Post not found.");

  const { categoryName, tags, authorId, publishedAt, ...data } = parsed.data;
  try {
    const post = await db.blogPost.update({
      where: { id },
      data: {
        ...data,
        authorId: authorId ?? existing.authorId,
        categoryId: await resolveCategory(categoryName),
        publishedAt: computePublishedAt(
          data.status,
          publishedAt,
          existing.publishedAt,
        ),
        tags: { set: [], connectOrCreate: await tagConnect(tags) },
      },
    });
    revalidate(post.slug);
    if (existing.slug !== post.slug) revalidatePath(`/blog/${existing.slug}`);
    return ok({ id });
  } catch (err) {
    return dbFail(err);
  }
}

export async function deleteBlogPost(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const post = await db.blogPost.delete({ where: { id } });
    revalidate(post.slug);
    return ok();
  } catch {
    return fail("Could not delete the post.");
  }
}

export async function setBlogPostStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
): Promise<ActionResult> {
  await requireAdmin();
  try {
    const current = await db.blogPost.findUnique({ where: { id } });
    if (!current) return fail("Post not found.");
    const post = await db.blogPost.update({
      where: { id },
      data: {
        status,
        publishedAt:
          status === "PUBLISHED"
            ? current.publishedAt ?? new Date()
            : current.publishedAt,
      },
    });
    revalidate(post.slug);
    return ok();
  } catch {
    return fail("Could not update the post.");
  }
}

function dbFail(err: unknown): ActionResult<never> {
  const code = (err as { code?: string }).code;
  if (code === "P2002") return fail("A post with that slug already exists.");
  if (code === "P2025") return fail("Post not found.");
  console.error("[blog]", err);
  return fail("Could not save the post. Please try again.");
}
