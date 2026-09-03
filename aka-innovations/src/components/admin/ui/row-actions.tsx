"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Pencil,
  Trash2,
  Upload,
  Archive,
  RotateCcw,
} from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import type { ActionResult } from "@/lib/actions/types";

type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export function RowActions({
  editHref,
  previewHref,
  status,
  onSetStatus,
  onDelete,
  onMove,
  canMoveUp,
  canMoveDown,
}: {
  editHref: string;
  previewHref?: string;
  status: Status;
  onSetStatus: (status: Status) => Promise<ActionResult>;
  onDelete: () => Promise<ActionResult>;
  onMove?: (dir: "up" | "down") => Promise<ActionResult>;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();

  function run(fn: () => Promise<ActionResult>, successMsg: string) {
    start(async () => {
      const res = await fn();
      if (res.ok) {
        toast(successMsg, "success");
        router.refresh();
      } else {
        toast(res.error, "error");
      }
    });
  }

  const btn =
    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-800 bg-[#0e1424] text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all disabled:opacity-30";

  return (
    <div className="flex items-center justify-end gap-1">
      {onMove && (
        <>
          <button
            className={btn}
            disabled={pending || !canMoveUp}
            aria-label="Move up"
            onClick={() => run(() => onMove("up"), "Reordered.")}
          >
            <ArrowUp size={14} />
          </button>
          <button
            className={btn}
            disabled={pending || !canMoveDown}
            aria-label="Move down"
            onClick={() => run(() => onMove("down"), "Reordered.")}
          >
            <ArrowDown size={14} />
          </button>
        </>
      )}

      {previewHref && (
        <Link
          href={previewHref}
          target="_blank"
          rel="noreferrer"
          className={btn}
          aria-label="Preview"
        >
          <Eye size={14} />
        </Link>
      )}

      <Link href={editHref} className={btn} aria-label="Edit">
        <Pencil size={14} />
      </Link>

      {status !== "PUBLISHED" ? (
        <button
          className={btn}
          disabled={pending}
          aria-label="Publish"
          onClick={() => run(() => onSetStatus("PUBLISHED"), "Published.")}
        >
          <Upload size={14} />
        </button>
      ) : (
        <button
          className={btn}
          disabled={pending}
          aria-label="Unpublish"
          onClick={() => run(() => onSetStatus("DRAFT"), "Unpublished.")}
        >
          <RotateCcw size={14} />
        </button>
      )}

      {status !== "ARCHIVED" ? (
        <button
          className={btn}
          disabled={pending}
          aria-label="Archive"
          onClick={() => run(() => onSetStatus("ARCHIVED"), "Archived.")}
        >
          <Archive size={14} />
        </button>
      ) : (
        <button
          className={btn}
          disabled={pending}
          aria-label="Restore"
          onClick={() => run(() => onSetStatus("DRAFT"), "Restored to draft.")}
        >
          <RotateCcw size={14} />
        </button>
      )}

      <button
        className={`${btn} border-red-500/30 text-red-400 hover:bg-red-500/10`}
        disabled={pending}
        aria-label="Delete"
        onClick={() => {
          if (!window.confirm("Delete this permanently? This cannot be undone."))
            return;
          run(onDelete, "Deleted.");
        }}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
