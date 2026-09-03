import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ProcessForm } from "@/components/admin/forms/process-form";
import { deleteProcessStep, updateProcessStep } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditProcessStepPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = await db.processStep.findUnique({ where: { id } });
  if (!s) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${s.title}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Process", href: "/admin/process" },
          { label: s.title },
        ]}
      />
      <ProcessForm
        values={{
          id: s.id,
          title: s.title,
          description: s.description,
          icon: s.icon,
          number: s.number,
          order: s.order,
          status: s.status,
        }}
        action={updateProcessStep.bind(null, s.id)}
        onDelete={deleteProcessStep.bind(null, s.id)}
      />
    </>
  );
}
