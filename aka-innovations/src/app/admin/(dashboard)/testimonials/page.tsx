import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import {
  deleteTestimonial,
  moveTestimonial,
  setTestimonialStatus,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function TestimonialsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.TestimonialWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { clientName: { contains: q, mode: "insensitive" } },
            { company: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    db.testimonial.findMany({ where, orderBy: { order: "asc" }, skip, take }),
    db.testimonial.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="Testimonials"
        description="Client quotes shown on the homepage."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Testimonials" }]}
        action={<NewButton href="/admin/testimonials/new" label="New testimonial" />}
      />
      <ListControls searchPlaceholder="Search testimonials…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No testimonials found"
          description={q || status ? "Try clearing filters." : "Add your first testimonial."}
          actionHref="/admin/testimonials/new"
          actionLabel="New testimonial"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Client</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t, i) => (
              <tr key={t.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-foreground">{t.clientName}</div>
                  <div className="text-xs text-muted-2">
                    {[t.position, t.company].filter(Boolean).join(" · ") || "—"}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{t.rating}/5</td>
                <td className="px-4 py-3">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-4 py-3 text-muted">{t.featured ? "Yes" : "—"}</td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/testimonials/${t.id}/edit`}
                    status={t.status}
                    onSetStatus={setTestimonialStatus.bind(null, t.id)}
                    onDelete={deleteTestimonial.bind(null, t.id)}
                    onMove={moveTestimonial.bind(null, t.id)}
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
