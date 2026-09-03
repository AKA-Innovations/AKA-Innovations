"use server";

import { makeCrud } from "@/lib/actions/crud";
import { testimonialSchema } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "testimonial",
  schema: testimonialSchema,
  adminPath: "/admin/testimonials",
  publicPaths: ["/"],
  label: "Testimonial",
});

export async function createTestimonial(prev: ActionResult | null, fd: FormData) {
  return crud.create(prev, fd);
}
export async function updateTestimonial(
  id: string,
  prev: ActionResult | null,
  fd: FormData,
) {
  return crud.update(id, prev, fd);
}
export async function deleteTestimonial(id: string) {
  return crud.remove(id);
}
export async function setTestimonialStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveTestimonial(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}
