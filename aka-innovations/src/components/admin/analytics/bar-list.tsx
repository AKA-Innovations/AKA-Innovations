export function BarList({
  items,
  emptyLabel = "No data yet.",
}: {
  items: { label: string; count: number; href?: string }[];
  emptyLabel?: string;
}) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-2">{emptyLabel}</p>;
  }
  const max = Math.max(...items.map((i) => i.count), 1);

  return (
    <ul className="space-y-1.5">
      {items.map((it) => (
        <li key={it.label} className="relative">
          <div
            className="absolute inset-y-0 left-0 rounded bg-accent/15"
            style={{ width: `${(it.count / max) * 100}%` }}
          />
          <div className="relative flex items-center justify-between px-2 py-1.5 text-sm">
            <span className="truncate text-foreground" title={it.label}>
              {it.label}
            </span>
            <span className="ml-3 shrink-0 tabular-nums text-muted">
              {it.count}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Sparkline({
  data,
}: {
  data: { date: string; count: number }[];
}) {
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="flex h-24 items-end gap-1">
      {data.map((d) => (
        <div
          key={d.date}
          className="flex-1 rounded-t bg-accent/40"
          style={{ height: `${Math.max((d.count / max) * 100, 3)}%` }}
          title={`${d.date}: ${d.count}`}
        />
      ))}
    </div>
  );
}
