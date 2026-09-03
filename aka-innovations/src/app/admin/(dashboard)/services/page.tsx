import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import { deleteService, moveService, setServiceStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function ServicesAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.ServiceWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    db.service.findMany({ where, orderBy: { order: "asc" }, skip, take }),
    db.service.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="Services"
        description="Manage the services shown on the public site."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Services" }]}
        action={<NewButton href="/admin/services/new" label="New service" />}
      />

      <ListControls searchPlaceholder="Search services…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No services found"
          description={q || status ? "Try clearing filters." : "Create your first service."}
          actionHref="/admin/services/new"
          actionLabel="New service"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s, i) => (
              <tr key={s.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-foreground">{s.name}</div>
                  <div className="text-xs text-muted-2">/{s.slug}</div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-4 py-3 text-muted">{s.featured ? "Yes" : "—"}</td>
                <td className="px-4 py-3 text-muted">{s.order}</td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/services/${s.id}/edit`}
                    previewHref={`/services/${s.slug}?preview=1`}
                    status={s.status}
                    onSetStatus={setServiceStatus.bind(null, s.id)}
                    onDelete={deleteService.bind(null, s.id)}
                    onMove={moveService.bind(null, s.id)}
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
