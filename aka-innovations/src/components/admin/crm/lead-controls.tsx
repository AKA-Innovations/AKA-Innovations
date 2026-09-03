"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/admin/ui/toast";
import {
  assignLead,
  updateLeadPriority,
  updateLeadStatus,
} from "@/app/admin/(dashboard)/leads/actions";
import { LEAD_PRIORITIES, LEAD_STATUSES } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const selectCls =
  "h-9 rounded-lg border border-border bg-surface-2 px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent";

function useRunner() {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<ActionResult>, msg: string) =>
    start(async () => {
      const res = await fn();
      if (res.ok) {
        toast(msg, "success");
        router.refresh();
      } else {
        toast(res.error, "error");
      }
    });
  return { run, pending };
}

export function StatusSelect({ id, value }: { id: string; value: string }) {
  const { run, pending } = useRunner();
  return (
    <select
      className={selectCls}
      value={value}
      disabled={pending}
      onChange={(e) =>
        run(
          () => updateLeadStatus(id, e.target.value as never),
          "Stage updated.",
        )
      }
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s.charAt(0) + s.slice(1).toLowerCase()}
        </option>
      ))}
    </select>
  );
}

export function PrioritySelect({ id, value }: { id: string; value: string }) {
  const { run, pending } = useRunner();
  return (
    <select
      className={selectCls}
      value={value}
      disabled={pending}
      onChange={(e) =>
        run(
          () => updateLeadPriority(id, e.target.value as never),
          "Priority updated.",
        )
      }
    >
      {LEAD_PRIORITIES.map((p) => (
        <option key={p} value={p}>
          {p.charAt(0) + p.slice(1).toLowerCase()}
        </option>
      ))}
    </select>
  );
}

export function AssigneeSelect({
  id,
  value,
  users,
}: {
  id: string;
  value: string | null;
  users: { id: string; name: string }[];
}) {
  const { run, pending } = useRunner();
  return (
    <select
      className={selectCls}
      value={value ?? ""}
      disabled={pending}
      onChange={(e) =>
        run(
          () => assignLead(id, e.target.value || null),
          "Assignment updated.",
        )
      }
    >
      <option value="">Unassigned</option>
      {users.map((u) => (
        <option key={u.id} value={u.id}>
          {u.name}
        </option>
      ))}
    </select>
  );
}
