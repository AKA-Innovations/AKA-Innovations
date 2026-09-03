import "server-only";

import { db } from "@/lib/db";

export async function getAuthorOptions() {
  const users = await db.user.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return users.map((u) => ({ id: u.id, name: u.name || u.email }));
}

export async function getBlogCategoryNames() {
  const cats = await db.blogCategory.findMany({ orderBy: { name: "asc" } });
  return cats.map((c) => c.name);
}
