import "server-only";

import { revalidatePath } from "next/cache";
import type { ZodType } from "zod";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";

interface PrismaDelegate {
  create(args: { data: Record<string, unknown> }): Promise<{ id: string }>;
  update(args: {
    where: { id: string };
    data: Record<string, unknown>;
  }): Promise<{ id: string }>;
  delete(args: { where: { id: string } }): Promise<unknown>;
  findUnique(args: { where: { id: string } }): Promise<Record<string, unknown> | null>;
  findMany(args: {
    orderBy?: unknown;
    select?: unknown;
  }): Promise<{ id: string; order: number }[]>;
}

export interface CrudConfig<S extends ZodType> {
  /** Prisma model key, e.g. "service", "fAQ". */
  model: string;
  schema: S;
  /** Admin list path to revalidate, e.g. "/admin/services". */
  adminPath: string;
  /** Public paths to revalidate on any change. */
  publicPaths?: string[];
  label: string;
}

function delegate(model: string): PrismaDelegate {
  const d = (db as unknown as Record<string, PrismaDelegate>)[model];
  if (!d) throw new Error(`Unknown model: ${model}`);
  return d;
}

export function makeCrud<S extends ZodType>(cfg: CrudConfig<S>) {
  const d = () => delegate(cfg.model);

  function revalidate() {
    revalidatePath(cfg.adminPath);
    for (const p of cfg.publicPaths ?? []) revalidatePath(p);
  }

  async function create(
    _prev: ActionResult | null,
    formData: FormData,
  ): Promise<ActionResult<{ id: string }>> {
    await requireAdmin();
    const parsed = cfg.schema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return zodFail(parsed.error);
    try {
      const row = await d().create({ data: parsed.data as Record<string, unknown> });
      revalidate();
      return ok({ id: row.id });
    } catch (err) {
      return fail(dbError(err, cfg.label));
    }
  }

  async function update(
    id: string,
    _prev: ActionResult | null,
    formData: FormData,
  ): Promise<ActionResult<{ id: string }>> {
    await requireAdmin();
    const parsed = cfg.schema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return zodFail(parsed.error);
    try {
      await d().update({
        where: { id },
        data: parsed.data as Record<string, unknown>,
      });
      revalidate();
      return ok({ id });
    } catch (err) {
      return fail(dbError(err, cfg.label));
    }
  }

  async function remove(id: string): Promise<ActionResult> {
    await requireAdmin();
    try {
      await d().delete({ where: { id } });
      revalidate();
      return ok();
    } catch (err) {
      return fail(dbError(err, cfg.label));
    }
  }

  async function setStatus(
    id: string,
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
  ): Promise<ActionResult> {
    await requireAdmin();
    try {
      await d().update({ where: { id }, data: { status } });
      revalidate();
      return ok();
    } catch (err) {
      return fail(dbError(err, cfg.label));
    }
  }

  async function move(id: string, direction: "up" | "down"): Promise<ActionResult> {
    await requireAdmin();
    try {
      const rows = await d().findMany({
        orderBy: { order: "asc" },
        select: { id: true, order: true },
      });
      const idx = rows.findIndex((r) => r.id === id);
      const swapWith = direction === "up" ? idx - 1 : idx + 1;
      if (idx === -1 || swapWith < 0 || swapWith >= rows.length) return ok();
      const a = rows[idx];
      const b = rows[swapWith];
      await d().update({ where: { id: a.id }, data: { order: -1 } });
      await d().update({ where: { id: b.id }, data: { order: a.order } });
      await d().update({ where: { id: a.id }, data: { order: b.order } });
      revalidate();
      return ok();
    } catch (err) {
      return fail(dbError(err, cfg.label));
    }
  }

  return { create, update, remove, setStatus, move };
}

function dbError(err: unknown, label: string): string {
  const code = (err as { code?: string }).code;
  if (code === "P2002") return `A ${label.toLowerCase()} with that slug already exists.`;
  if (code === "P2025") return `${label} not found.`;
  console.error(`[crud:${label}]`, err);
  return `Could not save the ${label.toLowerCase()}. Please try again.`;
}
