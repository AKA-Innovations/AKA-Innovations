import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { TestimonialForm } from "@/components/admin/forms/testimonial-form";
import { deleteTestimonial, updateTestimonial } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [t, projects] = await Promise.all([
    db.testimonial.findUnique({ where: { id } }),
    db.project.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!t) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${t.clientName}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Testimonials", href: "/admin/testimonials" },
          { label: t.clientName },
        ]}
      />
      <TestimonialForm
        projects={projects}
        values={{
          id: t.id,
          clientName: t.clientName,
          company: t.company,
          position: t.position,
          image: t.image,
          quote: t.quote,
          rating: t.rating,
          projectId: t.projectId,
          order: t.order,
          featured: t.featured,
          status: t.status,
        }}
        action={updateTestimonial.bind(null, t.id)}
        onDelete={deleteTestimonial.bind(null, t.id)}
      />
    </>
  );
}
