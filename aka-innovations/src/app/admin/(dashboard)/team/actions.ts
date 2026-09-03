"use server";

import { makeCrud } from "@/lib/actions/crud";
import { teamSchema } from "@/lib/validation/cms";
import type { ActionResult } from "@/lib/actions/types";

const crud = makeCrud({
  model: "teamMember",
  schema: teamSchema,
  adminPath: "/admin/team",
  publicPaths: ["/", "/team"],
  label: "Team member",
});

export async function createTeamMember(prev: ActionResult | null, fd: FormData) {
  return crud.create(prev, fd);
}
export async function updateTeamMember(
  id: string,
  prev: ActionResult | null,
  fd: FormData,
) {
  return crud.update(id, prev, fd);
}
export async function deleteTeamMember(id: string) {
  return crud.remove(id);
}
export async function setTeamMemberStatus(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  return crud.setStatus(id, status);
}
export async function moveTeamMember(id: string, dir: "up" | "down") {
  return crud.move(id, dir);
}
