import { PageHeader } from "@/components/admin/ui/page-header";
import { ServiceForm } from "@/components/admin/forms/service-form";
import { createService } from "../actions";

export default function NewServicePage() {
  return (
    <>
      <PageHeader
        title="New service"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Services", href: "/admin/services" },
          { label: "New" },
        ]}
      />
      <ServiceForm action={createService} />
    </>
  );
}
