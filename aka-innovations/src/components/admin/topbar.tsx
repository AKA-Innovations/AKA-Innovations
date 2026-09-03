import { signOut } from "@/lib/auth";
import { LogOut } from "lucide-react";

export function AdminTopbar({ email }: { email?: string | null }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-[#0c111d] px-6">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        <span className="text-xs font-medium text-slate-300">
          AKA Innovations Console
        </span>
      </div>

      <div className="flex items-center gap-3">
        {email && (
          <span className="text-xs text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/60 font-mono">
            {email}
          </span>
        )}

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <button
            type="submit"
            className="flex items-center gap-1.5 h-8 rounded-md border border-slate-700/70 bg-slate-800/50 px-2.5 text-xs font-medium text-slate-300 hover:text-red-400 hover:border-red-900/50 hover:bg-red-950/20 transition-all"
          >
            <LogOut size={13} />
            <span>Sign out</span>
          </button>
        </form>
      </div>
    </header>
  );
}
