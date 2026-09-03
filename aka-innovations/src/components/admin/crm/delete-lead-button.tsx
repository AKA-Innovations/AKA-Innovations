"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import { deleteLead } from "@/app/admin/(dashboard)/leads/actions";

export function DeleteLeadButton({ id }: { id: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Delete this lead permanently?")) return;
        start(async () => {
          const res = await deleteLead(id);
          if (res.ok) {
            toast("Lead deleted.", "success");
            router.push("/admin/leads");
          } else {
            toast(res.error, "error");
          }
        });
      }}
      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-red-500/30 px-4 text-sm font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
    >
      <Trash2 size={14} />
      Delete
    </button>
  );
}
