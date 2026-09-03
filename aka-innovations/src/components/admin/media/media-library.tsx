"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, ImagePlus, Loader2, Search, Trash2 } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import { deleteMedia } from "@/app/admin/(dashboard)/media/actions";

export interface MediaItem {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  alt: string | null;
  createdAt: string;
}

function fmtSize(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function MediaLibrary({ items }: { items: MediaItem[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s
      ? items.filter(
          (m) =>
            m.filename.toLowerCase().includes(s) ||
            (m.alt ?? "").toLowerCase().includes(s),
        )
      : items;
  }, [items, q]);

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true);
    let okCount = 0;
    for (const file of files) {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      if (res.ok) okCount++;
      else toast((await res.json()).error ?? "Upload failed", "error");
    }
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    if (okCount) {
      toast(`${okCount} file${okCount > 1 ? "s" : ""} uploaded.`, "success");
      router.refresh();
    }
  }

  function copy(item: MediaItem) {
    const abs = `${window.location.origin}${item.url}`;
    navigator.clipboard?.writeText(abs).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-2"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search files…"
            className="h-10 w-full rounded-lg border border-border bg-surface-2 pl-9 pr-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <ImagePlus size={15} />}
          Upload
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface/40 p-12 text-center text-sm text-muted">
          {q ? "No files match your search." : "No media yet — upload some images."}
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((m) => (
            <li
              key={m.id}
              className="overflow-hidden rounded-xl border border-border bg-surface"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.url}
                alt={m.alt ?? m.filename}
                className="aspect-square w-full bg-surface-2 object-cover"
              />
              <div className="space-y-1.5 p-3 text-xs">
                <p className="truncate text-foreground" title={m.filename}>
                  {m.filename}
                </p>
                <p className="text-muted-2">
                  {m.mimeType.replace("image/", "")} · {fmtSize(m.size)}
                </p>
                <div className="flex gap-1 pt-1">
                  <button
                    type="button"
                    onClick={() => copy(m)}
                    className="inline-flex h-7 flex-1 items-center justify-center gap-1 rounded-md border border-border text-muted hover:text-foreground"
                  >
                    {copiedId === m.id ? (
                      <Check size={12} />
                    ) : (
                      <Copy size={12} />
                    )}
                    URL
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    aria-label="Delete"
                    onClick={() => {
                      if (!window.confirm("Delete this file permanently?")) return;
                      start(async () => {
                        const res = await deleteMedia(m.id);
                        if (res.ok) {
                          toast("File deleted.", "success");
                          router.refresh();
                        } else toast(res.error, "error");
                      });
                    }}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-red-500/30 text-red-400 hover:bg-red-500/10 disabled:opacity-40"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
