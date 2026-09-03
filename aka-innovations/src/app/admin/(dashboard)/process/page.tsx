import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import {
  deleteProcessStep,
  moveProcessStep,
  setProcessStepStatus,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function ProcessAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.ProcessStepWhereInput = {
    ...(status ? { status } : {}),
    ...(q ? { title: { contains: q, mode: "insensitive" } } : {}),
  };

  const [rows, total] = await Promise.all([
    db.processStep.findMany({ where, orderBy: { order: "asc" }, skip, take }),
    db.processStep.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="Process"
        description="Workflow steps shown on the homepage."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Process" }]}
        action={<NewButton href="/admin/process/new" label="New step" />}
      />
      <ListControls searchPlaceholder="Search steps…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No process steps found"
          description={q || status ? "Try clearing filters." : "Add your first step."}
          actionHref="/admin/process/new"
          actionLabel="New step"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s, i) => (
              <tr key={s.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3 text-muted">{s.number}</td>
                <td className="px-4 py-3 font-medium text-foreground">{s.title}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/process/${s.id}/edit`}
                    status={s.status}
                    onSetStatus={setProcessStepStatus.bind(null, s.id)}
                    onDelete={deleteProcessStep.bind(null, s.id)}
                    onMove={moveProcessStep.bind(null, s.id)}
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
