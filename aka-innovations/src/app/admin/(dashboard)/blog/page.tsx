import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { Badge } from "@/components/ui/badge";
import { RowActions } from "@/components/admin/ui/row-actions";
import { deleteBlogPost, setBlogPostStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function BlogAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.BlogPostWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    db.blogPost.findMany({
      where,
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      skip,
      take,
      include: { category: true, author: { select: { name: true } } },
    }),
    db.blogPost.count({ where }),
  ]);

  // Server Component — evaluated once per request.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  return (
    <>
      <PageHeader
        title="Blog"
        description="Articles published at /blog."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Blog" }]}
        action={<NewButton href="/admin/blog/new" label="New post" />}
      />
      <ListControls searchPlaceholder="Search posts…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No posts found"
          description={q || status ? "Try clearing filters." : "Write your first post."}
          actionHref="/admin/blog/new"
          actionLabel="New post"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Author</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const scheduled =
                p.status === "PUBLISHED" &&
                p.publishedAt !== null &&
                p.publishedAt.getTime() > now;
              return (
                <tr key={p.id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground">{p.title}</div>
                    <div className="text-xs text-muted-2">/{p.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-muted">{p.category?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">{p.author?.name ?? "—"}</td>
                  <td className="px-4 py-3">
                    {scheduled ? (
                      <Badge tone="accent">Scheduled</Badge>
                    ) : (
                      <StatusBadge status={p.status} />
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-2">
                    {p.publishedAt
                      ? p.publishedAt.toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <RowActions
                      editHref={`/admin/blog/${p.id}/edit`}
                      previewHref={`/blog/${p.slug}?preview=1`}
                      status={p.status}
                      onSetStatus={setBlogPostStatus.bind(null, p.id)}
                      onDelete={deleteBlogPost.bind(null, p.id)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </TableShell>
      )}
      <Pagination page={page} pageCount={pageCount(total)} />
    </>
  );
}
