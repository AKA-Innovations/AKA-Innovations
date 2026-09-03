import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { MediaLibrary } from "@/components/admin/media/media-library";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const media = await db.media.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <PageHeader
        title="Media"
        description="Images used across the site. Upload here or from any content form."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Media" }]}
      />
      <MediaLibrary
        items={media.map((m) => ({
          id: m.id,
          url: m.url,
          filename: m.filename,
          mimeType: m.mimeType,
          size: m.size,
          alt: m.alt,
          createdAt: m.createdAt.toISOString(),
        }))}
      />
    </>
  );
}
