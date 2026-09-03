"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
      <h2 className="font-semibold text-foreground">Failed to load</h2>
      <p className="mt-1 text-sm text-muted">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 h-9 rounded-lg bg-accent px-3 text-sm font-medium text-white hover:bg-accent-strong"
      >
        Retry
      </button>
    </div>
  );
}
