export const PAGE_SIZE = 10;

export interface ListParams {
  q: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED" | null;
  page: number;
  skip: number;
  take: number;
}

export function parseListParams(
  sp: Record<string, string | string[] | undefined>,
): ListParams {
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const rawStatus = typeof sp.status === "string" ? sp.status : "";
  const status =
    rawStatus === "DRAFT" || rawStatus === "PUBLISHED" || rawStatus === "ARCHIVED"
      ? rawStatus
      : null;
  const page = Math.max(1, Number(sp.page) || 1);
  return { q, status, page, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE };
}

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}
