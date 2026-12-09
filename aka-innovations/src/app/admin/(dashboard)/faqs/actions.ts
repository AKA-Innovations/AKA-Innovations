"use server";

import { makeCrud } from "@/lib/actions/crud";
import { faqSchema } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "fAQ",
  schema: faqSchema,
  adminPath: "/admin/faqs",
  publicPaths: ["/", "/services", "/school-erp"],
  label: "FAQ",
});

export async function createFaq(prev: ActionResult | null, fd: FormData) {
  return crud.create(prev, fd);
}
export async function updateFaq(
  id: string,
  prev: ActionResult | null,
  fd: FormData,
) {
  return crud.update(id, prev, fd);
}
export async function deleteFaq(id: string) {
  return crud.remove(id);
}
export async function setFaqStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveFaq(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}
