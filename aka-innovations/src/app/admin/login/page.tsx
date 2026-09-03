import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/admin/login-form";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = { title: "Sign in | AKA Innovations Admin" };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 bg-[#030712] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="rounded-3xl border border-[#1e2e54] bg-[#091024] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#040533] p-1.5 border border-cyan-500/30 shadow-lg shadow-cyan-500/25">
              <Image
                src="/logo.svg"
                alt="AKA Innovations Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                AKA Innovations
              </h1>
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono font-semibold">
                <ShieldCheck size={13} />
                <span>Command & CMS Portal</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-400 mb-6">
            Enter authorized administrator credentials to manage solutions, analytics, and CRM leads.
          </p>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
