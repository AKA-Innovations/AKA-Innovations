import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { TeamForm } from "@/components/admin/forms/team-form";
import { deleteTeamMember, updateTeamMember } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const m = await db.teamMember.findUnique({ where: { id } });
  if (!m) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${m.fullName}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Team", href: "/admin/team" },
          { label: m.fullName },
        ]}
      />
      <TeamForm
        values={{
          id: m.id,
          fullName: m.fullName,
          slug: m.slug,
          image: m.image,
          role: m.role,
          yearsExperience: m.yearsExperience,
          shortDescription: m.shortDescription,
          bio: m.bio,
          skills: m.skills,
          linkedinUrl: m.linkedinUrl,
          githubUrl: m.githubUrl,
          portfolioUrl: m.portfolioUrl,
          otherUrl: m.otherUrl,
          order: m.order,
          featured: m.featured,
          status: m.status,
        }}
        action={updateTeamMember.bind(null, m.id)}
        onDelete={deleteTeamMember.bind(null, m.id)}
      />
    </>
  );
}
