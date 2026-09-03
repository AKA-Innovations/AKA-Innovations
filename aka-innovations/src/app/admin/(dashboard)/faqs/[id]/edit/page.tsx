import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { FaqForm } from "@/components/admin/forms/faq-form";
import { deleteFaq, updateFaq } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const f = await db.fAQ.findUnique({ where: { id } });
  if (!f) notFound();

  return (
    <>
      <PageHeader
        title="Edit FAQ"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "FAQs", href: "/admin/faqs" },
          { label: "Edit" },
        ]}
      />
      <FaqForm
        values={{
          id: f.id,
          question: f.question,
          answer: f.answer,
          order: f.order,
          status: f.status,
        }}
        action={updateFaq.bind(null, f.id)}
        onDelete={deleteFaq.bind(null, f.id)}
      />
    </>
  );
}
