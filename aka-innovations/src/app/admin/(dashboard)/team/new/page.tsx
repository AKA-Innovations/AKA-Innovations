import { PageHeader } from "@/components/admin/ui/page-header";
import { TeamForm } from "@/components/admin/forms/team-form";
import { createTeamMember } from "../actions";

export default function NewTeamMemberPage() {
  return (
    <>
      <PageHeader
        title="New team member"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Team", href: "/admin/team" },
          { label: "New" },
        ]}
      />
      <TeamForm action={createTeamMember} />
    </>
  );
}
