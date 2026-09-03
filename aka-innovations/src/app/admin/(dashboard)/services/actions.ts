"use server";

import { makeCrud } from "@/lib/actions/crud";
import { serviceSchema } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "service",
  schema: serviceSchema,
  adminPath: "/admin/services",
  publicPaths: ["/", "/services"],
  label: "Service",
});

export async function createService(prev: ActionResult | null, fd: FormData) {
  return crud.create(prev, fd);
}
export async function updateService(
  id: string,
  prev: ActionResult | null,
  fd: FormData,
) {
  return crud.update(id, prev, fd);
}
export async function deleteService(id: string) {
  return crud.remove(id);
}
export async function setServiceStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveService(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}
