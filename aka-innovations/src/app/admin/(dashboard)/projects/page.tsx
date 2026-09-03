import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import { deleteProject, moveProject, setProjectStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function ProjectsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.ProjectWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
            { client: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    db.project.findMany({
      where,
      orderBy: { order: "asc" },
      skip,
      take,
      include: { category: true },
    }),
    db.project.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="Projects"
        description="Portfolio case studies shown on /work."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Projects" }]}
        action={<NewButton href="/admin/projects/new" label="New project" />}
      />
      <ListControls searchPlaceholder="Search projects…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No projects found"
          description={q || status ? "Try clearing filters." : "Add your first project."}
          actionHref="/admin/projects/new"
          actionLabel="New project"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={p.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-foreground">{p.name}</div>
                  <div className="text-xs text-muted-2">
                    /{p.slug}
                    {p.client ? ` · ${p.client}` : ""}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{p.category?.name ?? "—"}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-muted">{p.featured ? "Yes" : "—"}</td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/projects/${p.id}/edit`}
                    previewHref={`/work/${p.slug}?preview=1`}
                    status={p.status}
                    onSetStatus={setProjectStatus.bind(null, p.id)}
                    onDelete={deleteProject.bind(null, p.id)}
                    onMove={moveProject.bind(null, p.id)}
                    canMoveUp={i > 0 || page > 1}
                    canMoveDown={i < rows.length - 1 || page < pageCount(total)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      )}
      <Pagination page={page} pageCount={pageCount(total)} />
    </>
  );
}
