import { PageHeader } from "@/components/admin/ui/page-header";
import { FaqForm } from "@/components/admin/forms/faq-form";
import { createFaq } from "../actions";

export default function NewFaqPage() {
  return (
    <>
      <PageHeader
        title="New FAQ"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "FAQs", href: "/admin/faqs" },
          { label: "New" },
        ]}
      />
      <FaqForm action={createFaq} />
    </>
  );
}
