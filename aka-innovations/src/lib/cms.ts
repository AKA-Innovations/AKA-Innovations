import "server-only";

import { db } from "@/lib/db";

/**
 * Read helpers for published CMS content used by the public website.
 * Everything here filters to status = PUBLISHED.
 */

export function getHomeMetrics() {
  return db.homeMetric.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { order: "asc" },
  });
}

export function getPublishedServices() {
  return db.service.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });
}

export function getServiceBySlug(slug: string, preview = false) {
  return db.service.findFirst({
    where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
  });
}

export function getFeaturedProjects(take = 3) {
  return db.project.findMany({
    where: { status: "PUBLISHED", featured: true },
    orderBy: { order: "asc" },
    include: { category: true },
    take,
  });
}

export function getPublishedProjects() {
  return db.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { order: "asc" }],
    include: { category: true },
  });
}

export function getProjectBySlug(slug: string, preview = false) {
  return db.project.findFirst({
    where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
    include: {
      category: true,
      images: { orderBy: { order: "asc" } },
      teamMembers: {
        where: preview ? {} : { teamMember: { status: "PUBLISHED" } },
        include: { teamMember: true },
      },
    },
  });
}

export function getProjectCategories() {
  return db.projectCategory.findMany({ orderBy: { order: "asc" } });
}

export function getPublishedTeam() {
  return db.teamMember.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });
}

export function getTeamMemberBySlug(slug: string, preview = false) {
  return db.teamMember.findFirst({
    where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
    include: {
      projects: {
        where: preview ? {} : { project: { status: "PUBLISHED" } },
        include: { project: true },
      },
    },
  });
}

export function getPublishedProcessSteps() {
  return db.processStep.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { order: "asc" },
  });
}

export function getFeaturedTestimonials(take = 6) {
  return db.testimonial.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { order: "asc" }],
    take,
  });
}

export function getPublishedFaqs() {
  return db.fAQ.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { order: "asc" },
  });
}

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

const publishedPostWhere = () => ({
  status: "PUBLISHED" as const,
  OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
});

export function getPublishedPosts(opts?: { category?: string; take?: number }) {
  return db.blogPost.findMany({
    where: {
      ...publishedPostWhere(),
      ...(opts?.category ? { category: { slug: opts.category } } : {}),
    },
    orderBy: { publishedAt: "desc" },
    take: opts?.take,
    include: {
      category: true,
      author: { select: { name: true, image: true } },
      tags: true,
    },
  });
}

export function getPostBySlug(slug: string, preview = false) {
  return db.blogPost.findFirst({
    where: preview ? { slug } : { slug, ...publishedPostWhere() },
    include: {
      category: true,
      author: { select: { name: true, image: true } },
      tags: true,
    },
  });
}

export async function getRelatedPosts(
  postId: string,
  categoryId: string | null,
  tagIds: string[],
  take = 3,
) {
  const or = [
    ...(categoryId ? [{ categoryId }] : []),
    ...(tagIds.length ? [{ tags: { some: { id: { in: tagIds } } } }] : []),
  ];
  return db.blogPost.findMany({
    where: {
      ...publishedPostWhere(),
      id: { not: postId },
      ...(or.length ? { OR: or } : {}),
    },
    orderBy: { publishedAt: "desc" },
    take,
    include: { category: true },
  });
}

export function getBlogCategories() {
  return db.blogCategory.findMany({ orderBy: { name: "asc" } });
}

export {
  getSettingsSection as getSetting,
  getAllSettings as getSiteSettings,
} from "@/lib/settings";
