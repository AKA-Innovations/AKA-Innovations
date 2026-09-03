import type { ZodError } from "zod";

export type ActionResult<T = unknown> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export function fail(
  error: string,
  fieldErrors?: Record<string, string[]>,
): ActionResult<never> {
  return { ok: false, error, fieldErrors };
}

export function ok<T>(data?: T): ActionResult<T> {
  return { ok: true, data };
}

export function zodFail(err: ZodError): ActionResult<never> {
  return {
    ok: false,
    error: "Please fix the highlighted fields.",
    fieldErrors: err.flatten().fieldErrors as Record<string, string[]>,
  };
}
