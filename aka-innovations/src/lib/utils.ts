import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** First "{value} {label}" from a project's JSON metrics array, or null. */
export function firstMetric(metrics: unknown): string | null {
  if (Array.isArray(metrics) && metrics.length > 0) {
    const m = metrics[0] as { label?: string; value?: string };
    if (m?.value) return `${m.value}${m.label ? ` ${m.label}` : ""}`;
  }
  return null;
}

export function allMetrics(
  metrics: unknown,
): { label: string; value: string }[] {
  return Array.isArray(metrics)
    ? (metrics as { label: string; value: string }[]).filter((m) => m?.value)
    : [];
}
