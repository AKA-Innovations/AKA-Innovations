"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";
import { z } from "zod";

const guestPostSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  authorName: z.string().min(2, "Author name is required"),
  authorEmail: z.string().email("Valid email address is required"),
  categoryName: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().min(20, "Article content must be at least 20 characters"),
  featuredImage: z.string().optional(),
  tags: z.string().optional(),
});

async function resolveCategory(name?: string): Promise<string | null> {
  if (!name || !name.trim()) return null;
  const cleanName = name.trim();
  const cat = await db.blogCategory.upsert({
    where: { slug: slugify(cleanName) },
    update: {},
    create: { name: cleanName, slug: slugify(cleanName) },
  });
  return cat.id;
}

async function resolveGuestAuthor(name: string, email: string): Promise<string> {
  // Find user by email or create a guest author user
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return existing.id;

  const created = await db.user.create({
    data: {
      name,
      email,
      passwordHash: "guest_author_no_password",
      role: "EDITOR",
    },
  });
  return created.id;
}

export async function submitGuestPost(
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult<{ id: string }>> {
  try {
    const rawData = Object.fromEntries(fd);
    const parsed = guestPostSchema.safeParse(rawData);
    if (!parsed.success) return zodFail(parsed.error);

    const { title, authorName, authorEmail, categoryName, excerpt, content, featuredImage, tags } = parsed.data;

    // Rate-limit submissions per author email (max 3 per 5 minutes)
    const { rateLimit } = await import("@/lib/rate-limit");
    const rateCheck = rateLimit(`guest-submit:${authorEmail.toLowerCase()}`, { limit: 3, windowMs: 300_000 });
    if (!rateCheck.ok) {
      return fail(`Too many submissions. Please wait ${rateCheck.retryAfterSec}s before submitting again.`);
    }

    let baseSlug = slugify(title);
    if (!baseSlug) baseSlug = `post-${Date.now()}`;

    // Ensure unique slug
    let slug = baseSlug;
    let counter = 1;
    while (await db.blogPost.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const authorId = await resolveGuestAuthor(authorName, authorEmail);
    const categoryId = await resolveCategory(categoryName);

    // Format tags if provided as comma-separated string
    const tagNames = (tags || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const tagConnect = tagNames.map((t) => ({
      where: { slug: slugify(t) },
      create: { name: t, slug: slugify(t) },
    }));

    const post = await db.blogPost.create({
      data: {
        title,
        slug,
        excerpt: excerpt || content.replace(/<[^>]*>/g, "").slice(0, 160) + "…",
        content,
        featuredImage: featuredImage || null,
        authorId,
        categoryId,
        status: "DRAFT", // Saved as DRAFT for admin review & approval!
        publishedAt: null, // Not published until admin approves
        seoDescription: `Submitted for editorial review by ${authorName} (${authorEmail})`,
        tags: { connectOrCreate: tagConnect },
      },
    });

    revalidatePath("/admin/blog");
    return ok({ id: post.id });
  } catch (err) {
    console.error("[submitGuestPost] Error:", err);
    return fail("Failed to submit article for review. Please try again.");
  }
}
