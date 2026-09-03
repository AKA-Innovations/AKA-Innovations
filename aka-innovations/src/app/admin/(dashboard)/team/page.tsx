import { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { EmptyState, NewButton, StatusBadge, TableShell } from "@/components/admin/ui/misc";
import { RowActions } from "@/components/admin/ui/row-actions";
import { deleteTeamMember, moveTeamMember, setTeamMemberStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function TeamAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, status, page, skip, take } = parseListParams(sp);

  const where: Prisma.TeamMemberWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { fullName: { contains: q, mode: "insensitive" } },
            { role: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    db.teamMember.findMany({ where, orderBy: { order: "asc" }, skip, take }),
    db.teamMember.count({ where }),
  ]);

  return (
    <>
      <PageHeader
        title="Team"
        description="Team members shown on /team and the homepage."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Team" }]}
        action={<NewButton href="/admin/team/new" label="New member" />}
      />
      <ListControls searchPlaceholder="Search team…" />

      {rows.length === 0 ? (
        <EmptyState
          title="No team members found"
          description={q || status ? "Try clearing filters." : "Add your first team member."}
          actionHref="/admin/team/new"
          actionLabel="New member"
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Experience</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m, i) => (
              <tr key={m.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-foreground">{m.fullName}</div>
                  <div className="text-xs text-muted-2">/{m.slug}</div>
                </td>
                <td className="px-4 py-3 text-muted">{m.role}</td>
                <td className="px-4 py-3 text-muted">{m.yearsExperience} yrs</td>
                <td className="px-4 py-3">
                  <StatusBadge status={m.status} />
                </td>
                <td className="px-4 py-3 text-muted">{m.featured ? "Yes" : "—"}</td>
                <td className="px-4 py-3">
                  <RowActions
                    editHref={`/admin/team/${m.id}/edit`}
                    previewHref={`/team/${m.slug}?preview=1`}
                    status={m.status}
                    onSetStatus={setTeamMemberStatus.bind(null, m.id)}
                    onDelete={deleteTeamMember.bind(null, m.id)}
                    onMove={moveTeamMember.bind(null, m.id)}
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
