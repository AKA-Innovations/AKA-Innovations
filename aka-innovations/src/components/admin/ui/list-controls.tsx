"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "DRAFT", label: "Draft" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ARCHIVED", label: "Archived" },
];

export function ListControls({ searchPlaceholder = "Search…" }: { searchPlaceholder?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const setParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params);
      if (value) next.set(key, value);
      else next.delete(key);
      next.delete("page");
      router.replace(`${pathname}?${next.toString()}`);
    },
    [params, pathname, router],
  );

  return (
    <div className="mb-5 flex flex-wrap gap-2.5">
      <div className="relative flex-1 min-w-[220px]">
        <Search
          size={14}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          defaultValue={params.get("q") ?? ""}
          onChange={(e) => setParam("q", e.target.value)}
          placeholder={searchPlaceholder}
          className="h-9 w-full rounded-lg border border-slate-800 bg-[#0e1424] pl-9 pr-3 text-xs text-white placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all"
        />
      </div>
      <select
        defaultValue={params.get("status") ?? ""}
        onChange={(e) => setParam("status", e.target.value)}
        className="h-9 rounded-lg border border-slate-800 bg-[#0e1424] px-3 text-xs text-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all cursor-pointer font-medium"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value} className="bg-slate-900 text-white">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Pagination({
  page,
  pageCount,
}: {
  page: number;
  pageCount: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  if (pageCount <= 1) return null;

  function go(p: number) {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    router.replace(`${pathname}?${next.toString()}`);
  }

  return (
    <div className="mt-4 flex items-center justify-between text-xs text-slate-400 font-mono">
      <span>
        Page <strong className="text-white font-sans">{page}</strong> of <strong className="text-white font-sans">{pageCount}</strong>
      </span>
      <div className="flex gap-2">
        <button
          disabled={page <= 1}
          onClick={() => go(page - 1)}
          className="h-8 rounded-md border border-slate-800 bg-[#0e1424] px-3 text-slate-300 disabled:opacity-30 hover:bg-slate-800 hover:text-white transition-colors"
        >
          Previous
        </button>
        <button
          disabled={page >= pageCount}
          onClick={() => go(page + 1)}
          className="h-8 rounded-md border border-slate-800 bg-[#0e1424] px-3 text-slate-300 disabled:opacity-30 hover:bg-slate-800 hover:text-white transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
