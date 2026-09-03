import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { redirect } from "next/navigation";
import { z } from "zod";

import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { authConfig } from "@/lib/auth/config";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "EDITOR";
    } & DefaultSession["user"];
  }

  interface User {
    role: "ADMIN" | "EDITOR";
  }
}

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        const user = await db.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
        });
        if (!user) return null;

        const ok = await verifyPassword(parsed.data.password, user.passwordHash);
        if (!ok) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
});

/** Returns the session or redirects to the login page. */
export async function requireAdmin() {
  try {
    const session = await auth();
    if (!session?.user) {
      redirect("/admin/login");
    }
    return session;
  } catch (err) {
    const digest = (err as { digest?: string })?.digest;
    if (
      digest?.startsWith("NEXT_REDIRECT") ||
      digest?.startsWith("DYNAMIC_SERVER_USAGE")
    ) {
      throw err;
    }
    console.error("Auth error in requireAdmin:", err);
    redirect("/admin/login");
  }
}
