import type { ReactNode } from "react";

import { requireAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopbar } from "@/components/admin/topbar";
import { ToastProvider } from "@/components/admin/ui/toast";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <ToastProvider>
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar email={session.user.email} />
          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
}
