"use server";

import { makeCrud } from "@/lib/actions/crud";
import { processSchema } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "processStep",
  schema: processSchema,
  adminPath: "/admin/process",
  publicPaths: ["/"],
  label: "Process step",
});

export async function createProcessStep(prev: ActionResult | null, fd: FormData) {
  return crud.create(prev, fd);
}
export async function updateProcessStep(
  id: string,
  prev: ActionResult | null,
  fd: FormData,
) {
  return crud.update(id, prev, fd);
}
export async function deleteProcessStep(id: string) {
  return crud.remove(id);
}
export async function setProcessStepStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveProcessStep(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}
