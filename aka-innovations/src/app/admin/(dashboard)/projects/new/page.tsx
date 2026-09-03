import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ProjectForm } from "@/components/admin/forms/project-form";
import { createProject } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const [categories, team] = await Promise.all([
    db.projectCategory.findMany({ orderBy: { order: "asc" } }),
    db.teamMember.findMany({
      orderBy: { fullName: "asc" },
      select: { id: true, fullName: true },
    }),
  ]);
  return (
    <>
      <PageHeader
        title="New project"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Projects", href: "/admin/projects" },
          { label: "New" },
        ]}
      />
      <ProjectForm
        action={createProject}
        categories={categories}
        teamMembers={team.map((m) => ({ id: m.id, name: m.fullName }))}
      />
      <p className="mt-6 text-sm text-muted-2">
        Save the project first, then add gallery images from its edit page.
      </p>
    </>
  );
}
