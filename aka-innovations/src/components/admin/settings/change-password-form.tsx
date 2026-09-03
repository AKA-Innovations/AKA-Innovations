"use client";

import { useActionState, useEffect, useRef } from "react";
import { KeyRound } from "lucide-react";

import { useToast } from "@/components/admin/ui/toast";
import { changePasswordAction } from "@/app/admin/(dashboard)/settings/actions";
import type { ActionResult } from "@/lib/actions/types";

export function ChangePasswordForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    changePasswordAction,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      toast("Password updated successfully.", "success");
      formRef.current?.reset();
    } else if (state && !state.ok) {
      toast(state.error, "error");
    }
  }, [state, toast]);

  return (
    <section className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <KeyRound className="h-5 w-5 text-accent" />
        <h2 className="text-base font-semibold text-foreground">Change Password</h2>
      </div>
      <p className="mt-1 text-sm text-muted">
        Update your admin credentials. Choose a secure password with at least 6 characters.
      </p>

      <form ref={formRef} action={action} className="mt-6 space-y-4">
        {state && !state.ok && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {state.error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="currentPassword"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Current password
            </label>
            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              required
              className="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-foreground placeholder:text-muted-2 outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>

          <div>
            <label
              htmlFor="newPassword"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              New password
            </label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              className="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-foreground placeholder:text-muted-2 outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Confirm new password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              className="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-foreground placeholder:text-muted-2 outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-strong disabled:opacity-50"
          >
            {pending ? "Updating…" : "Update password"}
          </button>
        </div>
      </form>
    </section>
  );
}
