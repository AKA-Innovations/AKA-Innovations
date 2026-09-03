import { signOut } from "@/lib/auth";

export function AdminTopbar({ email }: { email?: string | null }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      <div className="text-sm text-muted">Content management</div>
      <div className="flex items-center gap-4">
        {email && <span className="text-sm text-muted">{email}</span>}
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <button
            type="submit"
            className="h-8 rounded-lg border border-border px-3 text-sm text-muted hover:text-foreground"
          >
            Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
