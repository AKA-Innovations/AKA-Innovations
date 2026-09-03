"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import {
  addProjectImage,
  moveProjectImage,
  removeProjectImage,
  setProjectCover,
} from "@/app/admin/(dashboard)/projects/gallery-actions";
import type { ActionResult } from "@/lib/actions/types";

interface Img {
  id: string;
  url: string;
  alt: string | null;
}

export function GalleryEditor({
  projectId,
  images,
  coverImage,
}: {
  projectId: string;
  images: Img[];
  coverImage: string | null;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [pending, start] = useTransition();

  function run(fn: () => Promise<ActionResult>, msg: string) {
    start(async () => {
      const res = await fn();
      if (res.ok) {
        toast(msg, "success");
        router.refresh();
      } else {
        toast(res.error, "error");
      }
    });
  }

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true);
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await addProjectImage(projectId, fd);
      if (!res.ok) toast(res.error, "error");
    }
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    toast("Gallery updated.", "success");
    router.refresh();
  }

  const btn =
    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted hover:text-foreground disabled:opacity-40";

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">Image gallery</h3>
          <p className="text-xs text-muted-2">
            Upload, reorder, remove, and pick the cover image.
          </p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-foreground hover:bg-surface-2 disabled:opacity-50"
        >
          {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
          Add images
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={onFiles}
        />
      </div>

      {images.length === 0 ? (
        <p className="text-sm text-muted">No images yet.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => {
            const isCover = coverImage === img.url;
            return (
              <li
                key={img.id}
                className="overflow-hidden rounded-lg border border-border bg-surface-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.alt ?? ""}
                  className="aspect-video w-full object-cover"
                />
                <div className="flex items-center justify-between p-2">
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      run(
                        () => setProjectCover(projectId, img.url),
                        "Cover image set.",
                      )
                    }
                    className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs ${
                      isCover
                        ? "bg-accent/15 text-accent"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    <Star size={12} fill={isCover ? "currentColor" : "none"} />
                    {isCover ? "Cover" : "Set cover"}
                  </button>
                  <div className="flex gap-1">
                    <button
                      className={btn}
                      disabled={pending || i === 0}
                      aria-label="Move left"
                      onClick={() =>
                        run(() => moveProjectImage(img.id, "up"), "Reordered.")
                      }
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      className={btn}
                      disabled={pending || i === images.length - 1}
                      aria-label="Move right"
                      onClick={() =>
                        run(() => moveProjectImage(img.id, "down"), "Reordered.")
                      }
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      className={`${btn} border-red-500/30 text-red-400 hover:bg-red-500/10`}
                      disabled={pending}
                      aria-label="Remove"
                      onClick={() => {
                        if (!window.confirm("Remove this image?")) return;
                        run(() => removeProjectImage(img.id), "Image removed.");
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
