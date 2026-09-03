import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ServiceForm } from "@/components/admin/forms/service-form";
import { deleteService, updateService } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = await db.service.findUnique({ where: { id } });
  if (!s) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${s.name}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Services", href: "/admin/services" },
          { label: s.name },
        ]}
      />
      <ServiceForm
        values={{
          id: s.id,
          name: s.name,
          slug: s.slug,
          icon: s.icon,
          shortDescription: s.shortDescription,
          detailedDescription: s.detailedDescription,
          features: s.features,
          technologies: s.technologies,
          benefits: s.benefits,
          pricing: s.pricing,
          ctaText: s.ctaText,
          ctaUrl: s.ctaUrl,
          seoTitle: s.seoTitle,
          seoDescription: s.seoDescription,
          order: s.order,
          featured: s.featured,
          status: s.status,
        }}
        action={updateService.bind(null, s.id)}
        onDelete={deleteService.bind(null, s.id)}
      />
    </>
  );
}
