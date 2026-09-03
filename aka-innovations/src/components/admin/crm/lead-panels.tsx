"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/admin/ui/toast";
import { TagInput } from "@/components/admin/ui/tag-input";
import {
  addLeadNote,
  setLeadFollowUp,
  updateLeadDetails,
  updateLeadTags,
} from "@/app/admin/(dashboard)/leads/actions";
import type { ActionResult } from "@/lib/actions/types";

const input =
  "h-9 w-full rounded-lg border border-border bg-surface-2 px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function AddNoteForm({ leadId }: { leadId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    addLeadNote.bind(null, leadId),
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      toast("Note added.", "success");
      formRef.current?.reset();
      router.refresh();
    } else if (state && !state.ok) {
      toast(state.error, "error");
    }
  }, [state, toast, router]);

  return (
    <form ref={formRef} action={action} className="space-y-2">
      <textarea
        name="body"
        rows={3}
        required
        placeholder="Add a note…"
        className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add note"}
      </button>
    </form>
  );
}

export function FollowUpForm({
  leadId,
  value,
}: {
  leadId: string;
  value: string | null;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();

  return (
    <form
      action={(fd) =>
        start(async () => {
          const res = await setLeadFollowUp(leadId, fd);
          if (res.ok) {
            toast("Follow-up updated.", "success");
            router.refresh();
          } else toast(res.error, "error");
        })
      }
      className="flex gap-2"
    >
      <input
        type="datetime-local"
        name="nextFollowUpAt"
        defaultValue={value ?? ""}
        className={input}
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-9 shrink-0 items-center rounded-lg border border-border px-3 text-sm text-foreground hover:bg-surface-2 disabled:opacity-50"
      >
        Save
      </button>
    </form>
  );
}

export function DealValueForm({
  leadId,
  lead,
}: {
  leadId: string;
  lead: {
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
    service: string | null;
    budget: string | null;
    projectType: string | null;
    message: string | null;
    estimatedValue: number | null;
    nextFollowUpAt: string | null;
  };
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm text-accent hover:underline"
      >
        Edit contact details & deal value
      </button>
    );
  }

  const fe = (n: string) => errors[n]?.[0];

  return (
    <form
      action={(fd) =>
        start(async () => {
          const res = await updateLeadDetails(leadId, null, fd);
          if (res.ok) {
            toast("Lead updated.", "success");
            setErrors({});
            setOpen(false);
            router.refresh();
          } else {
            setErrors(res.fieldErrors ?? {});
            if (!res.fieldErrors) toast(res.error, "error");
          }
        })
      }
      className="space-y-3"
    >
      {(
        [
          ["name", "Name"],
          ["email", "Email"],
          ["phone", "Phone"],
          ["company", "Company"],
          ["service", "Service"],
          ["budget", "Budget"],
          ["projectType", "Project type"],
        ] as const
      ).map(([key, label]) => (
        <div key={key}>
          <label className="mb-1 block text-xs text-muted-2">{label}</label>
          <input
            name={key}
            defaultValue={(lead[key] as string | null) ?? ""}
            className={input}
          />
          {fe(key) && <p className="mt-1 text-xs text-red-400">{fe(key)}</p>}
        </div>
      ))}
      <div>
        <label className="mb-1 block text-xs text-muted-2">Message</label>
        <textarea
          name="message"
          defaultValue={lead.message ?? ""}
          rows={3}
          className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted-2">
          Estimated deal value
        </label>
        <input
          name="estimatedValue"
          type="number"
          min={0}
          step={100}
          defaultValue={lead.estimatedValue ?? ""}
          className={input}
        />
      </div>
      <input type="hidden" name="nextFollowUpAt" value={lead.nextFollowUpAt ?? ""} />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="inline-flex h-9 items-center px-3 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export function LeadTagsEditor({
  leadId,
  tags,
}: {
  leadId: string;
  tags: string[];
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, start] = useTransition();

  return (
    <form
      action={(fd) =>
        start(async () => {
          let names: string[] = [];
          try {
            names = JSON.parse(String(fd.get("tags") ?? "[]"));
          } catch {
            names = [];
          }
          const res = await updateLeadTags(leadId, names);
          if (res.ok) {
            toast("Tags updated.", "success");
            router.refresh();
          } else toast(res.error, "error");
        })
      }
      className="space-y-2"
    >
      <TagInput name="tags" defaultValue={tags} placeholder="Add tag…" />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-xs text-foreground hover:bg-surface-2 disabled:opacity-50"
      >
        Save tags
      </button>
    </form>
  );
}
