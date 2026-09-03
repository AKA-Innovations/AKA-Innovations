"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useActionState } from "react";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/admin/ui/toast";
import type { ActionResult } from "@/lib/actions/types";

type FieldErrors = Record<string, string[]>;
const FieldErrorContext = createContext<FieldErrors>({});

export function useFieldError(name: string): string[] | undefined {
  return useContext(FieldErrorContext)[name];
}

type FormAction = (
  prev: ActionResult | null,
  formData: FormData,
) => Promise<ActionResult>;

export function FormShell({
  action,
  children,
  redirectTo,
  successMessage,
  submitLabel = "Save",
  mode = "create",
  onDelete,
  deleteLabel = "Delete",
  defaultStatus = "DRAFT",
}: {
  action: FormAction;
  children: ReactNode;
  redirectTo: string;
  successMessage: string;
  submitLabel?: string;
  mode?: "create" | "edit";
  onDelete?: () => Promise<ActionResult>;
  deleteLabel?: string;
  defaultStatus?: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLInputElement>(null);
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    action,
    null,
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (state?.ok) {
      toast(successMessage, "success");
      router.push(redirectTo);
      router.refresh();
    } else if (state && !state.ok && !state.fieldErrors) {
      toast(state.error, "error");
    }
  }, [state, toast, router, redirectTo, successMessage]);

  const fieldErrors: FieldErrors =
    state && !state.ok ? (state.fieldErrors ?? {}) : {};

  function submitWithStatus(status: string) {
    if (statusRef.current) statusRef.current.value = status;
    formRef.current?.requestSubmit();
  }

  return (
    <FieldErrorContext.Provider value={fieldErrors}>
      <form ref={formRef} action={formAction} className="space-y-8">
        <input
          ref={statusRef}
          type="hidden"
          name="status"
          defaultValue={defaultStatus}
        />
        {children}

        {state && !state.ok && state.fieldErrors && (
          <p className="text-sm text-red-400">{state.error}</p>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <button
            type="button"
            disabled={pending || deleting}
            onClick={() => submitWithStatus("PUBLISHED")}
            className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
          >
            {pending ? "Saving…" : `${submitLabel} & publish`}
          </button>
          <button
            type="button"
            disabled={pending || deleting}
            onClick={() => submitWithStatus("DRAFT")}
            className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-foreground hover:bg-surface-2 disabled:opacity-50"
          >
            Save draft
          </button>
          <button
            type="button"
            disabled={pending || deleting}
            onClick={() => router.push(redirectTo)}
            className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-muted hover:text-foreground"
          >
            Cancel
          </button>

          {mode === "edit" && onDelete && (
            <button
              type="button"
              disabled={pending || deleting}
              onClick={async () => {
                if (
                  !window.confirm(
                    "Delete this permanently? This cannot be undone.",
                  )
                )
                  return;
                setDeleting(true);
                const res = await onDelete();
                setDeleting(false);
                if (res.ok) {
                  toast("Deleted.", "success");
                  router.push(redirectTo);
                  router.refresh();
                } else {
                  toast(res.error, "error");
                }
              }}
              className="ml-auto inline-flex h-10 items-center rounded-lg border border-red-500/30 px-4 text-sm font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
            >
              {deleting ? "Deleting…" : deleteLabel}
            </button>
          )}
        </div>
      </form>
    </FieldErrorContext.Provider>
  );
}
