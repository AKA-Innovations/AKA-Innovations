import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ProjectForm } from "@/components/admin/forms/project-form";
import { GalleryEditor } from "@/components/admin/forms/gallery-editor";
import { deleteProject, updateProject } from "../../actions";

export const dynamic = "force-dynamic";

type Metric = { label: string; value: string };

function toMetrics(value: unknown): Metric[] {
  return Array.isArray(value)
    ? (value as Metric[]).filter((m) => m && (m.label || m.value))
    : [];
}

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p, categories, team] = await Promise.all([
    db.project.findUnique({
      where: { id },
      include: {
        images: { orderBy: { order: "asc" } },
        teamMembers: { select: { teamMemberId: true } },
      },
    }),
    db.projectCategory.findMany({ orderBy: { order: "asc" } }),
    db.teamMember.findMany({
      orderBy: { fullName: "asc" },
      select: { id: true, fullName: true },
    }),
  ]);
  if (!p) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${p.name}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Projects", href: "/admin/projects" },
          { label: p.name },
        ]}
      />
      <ProjectForm
        categories={categories}
        teamMembers={team.map((m) => ({ id: m.id, name: m.fullName }))}
        values={{
          id: p.id,
          name: p.name,
          slug: p.slug,
          coverImage: p.coverImage,
          shortDescription: p.shortDescription,
          detailedDescription: p.detailedDescription,
          client: p.client,
          industry: p.industry,
          categoryId: p.categoryId,
          services: p.services,
          technologies: p.technologies,
          objectives: p.objectives,
          challenges: p.challenges,
          solution: p.solution,
          results: p.results,
          liveUrl: p.liveUrl,
          caseStudyUrl: p.caseStudyUrl,
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
          order: p.order,
          featured: p.featured,
          status: p.status,
          metrics: toMetrics(p.metrics),
          teamMemberIds: p.teamMembers.map((t) => t.teamMemberId),
        }}
        action={updateProject.bind(null, p.id)}
        onDelete={deleteProject.bind(null, p.id)}
      />

      <div className="mt-8">
        <GalleryEditor
          projectId={p.id}
          coverImage={p.coverImage}
          images={p.images.map((img) => ({
            id: img.id,
            url: img.url,
            alt: img.alt,
          }))}
        />
      </div>
    </>
  );
}
