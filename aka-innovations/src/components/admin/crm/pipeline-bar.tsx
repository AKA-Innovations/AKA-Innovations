import { LEAD_STATUSES } from "@/lib/validation/cms";

const COLORS: Record<string, string> = {
  NEW: "bg-sky-500/70",
  CONTACTED: "bg-indigo-500/70",
  QUALIFIED: "bg-violet-500/70",
  PROPOSAL: "bg-fuchsia-500/70",
  NEGOTIATION: "bg-amber-500/70",
  WON: "bg-emerald-500/70",
  LOST: "bg-red-500/60",
};

export function PipelineBar({ byStatus }: { byStatus: Record<string, number> }) {
  const total = LEAD_STATUSES.reduce((n, s) => n + (byStatus[s] ?? 0), 0);
  if (total === 0) return null;

  return (
    <div>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-surface-2">
        {LEAD_STATUSES.map((s) => {
          const count = byStatus[s] ?? 0;
          if (count === 0) return null;
          return (
            <div
              key={s}
              className={COLORS[s]}
              style={{ width: `${(count / total) * 100}%` }}
              title={`${s}: ${count}`}
            />
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        {LEAD_STATUSES.map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${COLORS[s]}`} />
            {s.charAt(0) + s.slice(1).toLowerCase()} {byStatus[s] ?? 0}
          </span>
        ))}
      </div>
    </div>
  );
}
