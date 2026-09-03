"use client";

import { useActionState, useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, Trash2 } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import {
  createHomeMetric,
  deleteHomeMetric,
  moveHomeMetric,
  toggleHomeMetric,
  updateHomeMetric,
} from "@/app/admin/(dashboard)/settings/actions";
import type { ActionResult } from "@/lib/actions/types";

export interface MetricRow {
  id: string;
  label: string;
  value: string;
  suffix: string | null;
  status: string;
}

const cell =
  "h-9 rounded-lg border border-border bg-surface-2 px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function MetricsEditor({
  metrics,
  count,
}: {
  metrics: MetricRow[];
  count: number;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();

  function run(fn: () => Promise<ActionResult>, msg: string) {
    start(async () => {
      const res = await fn();
      if (res.ok) {
        toast(msg, "success");
        router.refresh();
      } else toast(res.error, "error");
    });
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <h2 className="text-lg font-semibold text-foreground">Homepage metrics</h2>
      <p className="mt-1 text-sm text-muted">
        The trust indicators shown under the hero. Disabled metrics are hidden
        from the public site.
      </p>

      <ul className="mt-5 space-y-2">
        {metrics.map((m, i) => (
          <MetricInlineRow
            key={m.id}
            m={m}
            canUp={i > 0}
            canDown={i < metrics.length - 1}
            pending={pending}
            onSave={(fd) => run(() => updateHomeMetric(m.id, null, fd), "Metric saved.")}
            onMove={(d) => run(() => moveHomeMetric(m.id, d), "Reordered.")}
            onToggle={() => run(() => toggleHomeMetric(m.id), "Visibility updated.")}
            onDelete={() => {
              if (!window.confirm("Delete this metric?")) return;
              run(() => deleteHomeMetric(m.id), "Metric deleted.");
            }}
          />
        ))}
        {metrics.length === 0 && (
          <li className="text-sm text-muted-2">No metrics yet.</li>
        )}
      </ul>

      <NewMetricForm disabled={count >= 8} />
    </section>
  );
}

function MetricInlineRow({
  m,
  canUp,
  canDown,
  pending,
  onSave,
  onMove,
  onToggle,
  onDelete,
}: {
  m: MetricRow;
  canUp: boolean;
  canDown: boolean;
  pending: boolean;
  onSave: (fd: FormData) => void;
  onMove: (d: "up" | "down") => void;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const btn =
    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted hover:text-foreground disabled:opacity-40";
  return (
    <li className="flex flex-wrap items-center gap-2">
      <form
        action={onSave}
        className="flex flex-1 flex-wrap items-center gap-2"
      >
        <input type="hidden" name="status" value={m.status} />
        <input name="label" defaultValue={m.label} className={`${cell} min-w-[10rem] flex-1`} />
        <input name="value" defaultValue={m.value} className={`${cell} w-20`} />
        <input
          name="suffix"
          defaultValue={m.suffix ?? ""}
          placeholder="+"
          className={`${cell} w-16`}
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-8 items-center rounded-md border border-border px-2.5 text-xs text-foreground hover:bg-surface-2 disabled:opacity-50"
        >
          Save
        </button>
      </form>
      <div className="flex gap-1">
        <button type="button" className={btn} disabled={pending || !canUp} aria-label="Move up" onClick={() => onMove("up")}>
          <ArrowUp size={13} />
        </button>
        <button type="button" className={btn} disabled={pending || !canDown} aria-label="Move down" onClick={() => onMove("down")}>
          <ArrowDown size={13} />
        </button>
        <button type="button" className={btn} disabled={pending} aria-label="Toggle visibility" onClick={onToggle}>
          {m.status === "PUBLISHED" ? <Eye size={13} /> : <EyeOff size={13} />}
        </button>
        <button
          type="button"
          className={`${btn} border-red-500/30 text-red-400 hover:bg-red-500/10`}
          disabled={pending}
          aria-label="Delete"
          onClick={onDelete}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </li>
  );
}

function NewMetricForm({ disabled }: { disabled: boolean }) {
  const router = useRouter();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createHomeMetric,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      toast("Metric added.", "success");
      formRef.current?.reset();
      router.refresh();
    } else if (state && !state.ok && !state.fieldErrors) {
      toast(state.error, "error");
    }
  }, [state, toast, router]);

  if (disabled) {
    return (
      <p className="mt-4 text-xs text-muted-2">
        Maximum of 8 metrics reached. Delete one to add another.
      </p>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-5"
    >
      <input name="label" placeholder="Projects Delivered" required className={`${cell} min-w-[12rem] flex-1`} />
      <input name="value" placeholder="120" required className={`${cell} w-20`} />
      <input name="suffix" placeholder="+" className={`${cell} w-16`} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
      >
        Add metric
      </button>
    </form>
  );
}
