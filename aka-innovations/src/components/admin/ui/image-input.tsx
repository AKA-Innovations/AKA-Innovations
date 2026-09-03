"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Library, Loader2, X } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";

interface MediaItem {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
}

async function uploadFile(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Upload failed");
  return data.url as string;
}

/**
 * Image field: preview + upload + pick from Media Library + remove.
 * Serializes the chosen URL into a hidden input named `name`.
 */
export function ImageInput({
  name,
  defaultValue = "",
  label = "Image",
}: {
  name: string;
  defaultValue?: string;
  label?: string;
}) {
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [library, setLibrary] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    if (!pickerOpen || library) return;
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((d) => setLibrary(Array.isArray(d) ? d : []))
      .catch(() => setLibrary([]));
  }, [pickerOpen, library]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const uploaded = await uploadFile(file);
      setUrl(uploaded);
      setLibrary(null); // refresh library next open
      toast("Image uploaded.", "success");
    } catch (err) {
      toast((err as Error).message, "error");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <p className="mb-1.5 text-sm font-medium text-foreground">{label}</p>

      <div className="flex items-start gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface-2">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus size={20} className="text-muted-2" />
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-foreground hover:bg-surface-2 disabled:opacity-50"
          >
            {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
            Upload
          </button>
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-foreground hover:bg-surface-2"
          >
            <Library size={14} />
            Library
          </button>
          {url && (
            <button
              type="button"
              onClick={() => setUrl("")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/30 px-3 text-sm text-red-400 hover:bg-red-500/10"
            >
              <X size={14} />
              Remove
            </button>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={onFile}
        />
      </div>

      {pickerOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setPickerOpen(false)}
        >
          <div
            className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-surface p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Media library</h3>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close"
                className="text-muted hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>
            {library === null ? (
              <p className="text-sm text-muted">Loading…</p>
            ) : library.length === 0 ? (
              <p className="text-sm text-muted">
                No media yet. Use Upload to add images.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {library.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setUrl(m.url);
                      setPickerOpen(false);
                    }}
                    className="overflow-hidden rounded-lg border border-border hover:border-accent"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.url}
                      alt={m.alt ?? m.filename}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
