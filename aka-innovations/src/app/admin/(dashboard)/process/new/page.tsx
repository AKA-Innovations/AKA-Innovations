import { PageHeader } from "@/components/admin/ui/page-header";
import { ProcessForm } from "@/components/admin/forms/process-form";
import { createProcessStep } from "../actions";

export default function NewProcessStepPage() {
  return (
    <>
      <PageHeader
        title="New process step"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Process", href: "/admin/process" },
          { label: "New" },
        ]}
      />
      <ProcessForm action={createProcessStep} />
    </>
  );
}
