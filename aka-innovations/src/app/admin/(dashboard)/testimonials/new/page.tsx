import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { TestimonialForm } from "@/components/admin/forms/testimonial-form";
import { createTestimonial } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewTestimonialPage() {
  const projects = await db.project.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
  return (
    <>
      <PageHeader
        title="New testimonial"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Testimonials", href: "/admin/testimonials" },
          { label: "New" },
        ]}
      />
      <TestimonialForm action={createTestimonial} projects={projects} />
    </>
  );
}
