"use server";

import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { makeCrud } from "@/lib/actions/crud";
import { projectSchema } from "@/lib/validation/cms";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "project",
  schema: projectSchema,
  adminPath: "/admin/projects",
  publicPaths: ["/", "/work"],
  label: "Project",
});

// remove / setStatus / move: generic factory is fine.
export async function deleteProject(id: string) {
  return crud.remove(id);
}
export async function setProjectStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveProject(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}

function revalidate(slug?: string) {
  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/work");
  if (slug) revalidatePath(`/work/${slug}`);
}

async function syncTeam(projectId: string, teamMemberIds: string[]) {
  await db.teamMemberProject.deleteMany({ where: { projectId } });
  if (teamMemberIds.length) {
    await db.teamMemberProject.createMany({
      data: teamMemberIds.map((teamMemberId) => ({ teamMemberId, projectId })),
      skipDuplicates: true,
    });
  }
}

export async function createProject(
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return zodFail(parsed.error);

  const { teamMemberIds, metrics, ...data } = parsed.data;
  try {
    const project = await db.project.create({
      data: {
        ...data,
        metrics: (metrics.length ? metrics : undefined) as Prisma.InputJsonValue,
      },
    });
    await syncTeam(project.id, teamMemberIds);
    revalidate(project.slug);
    return ok({ id: project.id });
  } catch (err) {
    return errResult(err);
  }
}

export async function updateProject(
  id: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return zodFail(parsed.error);

  const { teamMemberIds, metrics, ...data } = parsed.data;
  try {
    const project = await db.project.update({
      where: { id },
      data: {
        ...data,
        metrics: (metrics.length ? metrics : []) as Prisma.InputJsonValue,
      },
    });
    await syncTeam(id, teamMemberIds);
    revalidate(project.slug);
    return ok({ id });
  } catch (err) {
    return errResult(err);
  }
}

function errResult(err: unknown): ActionResult<never> {
  const code = (err as { code?: string }).code;
  if (code === "P2002") return fail("A project with that slug already exists.");
  if (code === "P2025") return fail("Project not found.");
  console.error("[projects]", err);
  return fail("Could not save the project. Please try again.");
}
