"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";

import { requireAdmin } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { isSettingsKey, saveSettingsSection } from "@/lib/settings";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";
import { db } from "@/lib/db";
import { homeMetricSchema } from "@/lib/validation/cms";

export async function saveSettings(
  section: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  if (!isSettingsKey(section)) return fail("Unknown settings section.");
  try {
    await saveSettingsSection(section, Object.fromEntries(formData));
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/services/healthcare-software-development");
    revalidatePath("/products");
    revalidatePath("/school-erp");
    revalidatePath("/producthealth");
    revalidatePath("/farm-mitra");
    revalidatePath("/profile");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/pages");
    return ok();
  } catch (err) {
    if (err instanceof ZodError) return zodFail(err);
    console.error("[settings]", err);
    return fail("Could not save settings.");
  }
}

// --- Homepage metrics -------------------------------------------------------
function revalidateHome() {
  revalidatePath("/");
  revalidatePath("/admin/settings");
}

export async function createHomeMetric(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = homeMetricSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return zodFail(parsed.error);
  const count = await db.homeMetric.count();
  await db.homeMetric.create({ data: { ...parsed.data, order: count } });
  revalidateHome();
  return ok();
}

export async function updateHomeMetric(
  id: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = homeMetricSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return zodFail(parsed.error);
  await db.homeMetric.update({ where: { id }, data: parsed.data });
  revalidateHome();
  return ok();
}

export async function deleteHomeMetric(id: string): Promise<ActionResult> {
  await requireAdmin();
  await db.homeMetric.delete({ where: { id } });
  revalidateHome();
  return ok();
}

export async function toggleHomeMetric(id: string): Promise<ActionResult> {
  await requireAdmin();
  const m = await db.homeMetric.findUnique({ where: { id } });
  if (!m) return fail("Metric not found.");
  await db.homeMetric.update({
    where: { id },
    data: { status: m.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED" },
  });
  revalidateHome();
  return ok();
}

export async function moveHomeMetric(
  id: string,
  dir: "up" | "down",
): Promise<ActionResult> {
  await requireAdmin();
  const rows = await db.homeMetric.findMany({ orderBy: { order: "asc" } });
  const i = rows.findIndex((r) => r.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i === -1 || j < 0 || j >= rows.length) return ok();
  await db.homeMetric.update({ where: { id: rows[i].id }, data: { order: -1 } });
  await db.homeMetric.update({ where: { id: rows[j].id }, data: { order: rows[i].order } });
  await db.homeMetric.update({ where: { id: rows[i].id }, data: { order: rows[j].order } });
  revalidateHome();
  return ok();
}

export async function changePasswordAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireAdmin();
  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword || !newPassword || !confirmPassword) {
    return fail("Please fill in all fields.");
  }
  if (newPassword.length < 6) {
    return fail("New password must be at least 6 characters long.");
  }
  if (newPassword !== confirmPassword) {
    return fail("New passwords do not match.");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
  });
  if (!user) return fail("User not found.");

  const valid = await verifyPassword(currentPassword, user.passwordHash);
  if (!valid) {
    return fail("Incorrect current password.");
  }

  const newHash = await hashPassword(newPassword);
  await db.user.update({
    where: { id: user.id },
    data: { passwordHash: newHash },
  });

  return ok("Password updated successfully.");
}
