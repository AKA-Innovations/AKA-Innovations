import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import { deleteFaq, moveFaq, setFaqStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function FaqsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.FAQWhereInput = {
    ...(status ? { status } : {}),
    ...(q ? { question: { contains: q, mode: "insensitive" } } : {}),
  };

  const [rows, total] = await Promise.all([
    db.fAQ.findMany({ where, orderBy: { order: "asc" }, skip, take }),
    db.fAQ.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="FAQs"
        description="Frequently asked questions."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "FAQs" }]}
        action={<NewButton href="/admin/faqs/new" label="New FAQ" />}
      />
      <ListControls searchPlaceholder="Search FAQs…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No FAQs found"
          description={q || status ? "Try clearing filters." : "Add your first FAQ."}
          actionHref="/admin/faqs/new"
          actionLabel="New FAQ"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Question</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((f, i) => (
              <tr key={f.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3 max-w-md">
                  <div className="truncate font-medium text-foreground">
                    {f.question}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={f.status} />
                </td>
                <td className="px-4 py-3 text-muted">{f.order}</td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/faqs/${f.id}/edit`}
                    status={f.status}
                    onSetStatus={setFaqStatus.bind(null, f.id)}
                    onDelete={deleteFaq.bind(null, f.id)}
                    onMove={moveFaq.bind(null, f.id)}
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
