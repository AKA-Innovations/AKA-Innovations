import Link from "next/link";
import type { ReactNode } from "react";
import { Plus, Inbox } from "lucide-react";

export function StatusBadge({ status }: { status: string }) {
  const isPublished = status === "PUBLISHED" || status === "WON";
  const isDraft = status === "DRAFT" || status === "NEW" || status === "CONTACTED";
  const isQualified = status === "QUALIFIED" || status === "PROPOSAL";

  if (isPublished) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 text-[11px] font-medium text-emerald-400 font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
        {status.charAt(0) + status.slice(1).toLowerCase()}
      </span>
    );
  }

  if (isQualified) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-950/60 border border-blue-800/60 px-2 py-0.5 text-[11px] font-medium text-blue-400 font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
        {status.charAt(0) + status.slice(1).toLowerCase()}
      </span>
    );
  }

  if (isDraft) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-950/50 border border-amber-800/50 px-2 py-0.5 text-[11px] font-medium text-amber-300 font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
        {status.charAt(0) + status.slice(1).toLowerCase()}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-800/80 border border-slate-700/60 px-2 py-0.5 text-[11px] font-medium text-slate-300 font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-800 bg-[#0e1424] p-12 text-center">
      <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 text-slate-400 mb-3">
        <Inbox size={20} />
      </div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      {description && <p className="mt-1 text-xs text-slate-400 max-w-sm mx-auto">{description}</p>}
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors shadow-sm"
        >
          <Plus size={13} />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function NewButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors shadow-sm"
    >
      <Plus size={14} />
      <span>{label}</span>
    </Link>
  );
}

export function TableShell({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0e1424] shadow-sm">
      <table className="w-full text-left text-sm text-slate-200">
        {children}
      </table>
    </div>
  );
}
