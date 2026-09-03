import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui/page-header";
import { BlogForm } from "@/components/admin/forms/blog-form";
import { getAuthorOptions, getBlogCategoryNames } from "@/lib/blog/authors";
import { deleteBlogPost, updateBlogPost } from "../../actions";

export const dynamic = "force-dynamic";

function toLocalInput(date: Date | null): string | null {
  if (!date) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, authors, categories] = await Promise.all([
    db.blogPost.findUnique({
      where: { id },
      include: { tags: true, category: true },
    }),
    getAuthorOptions(),
    getBlogCategoryNames(),
  ]);
  if (!post) notFound();

  return (
    <>
      <PageHeader
        title={`Edit: ${post.title}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Blog", href: "/admin/blog" },
          { label: post.title },
        ]}
      />
      <BlogForm
        authors={authors}
        categories={categories}
        values={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          featuredImage: post.featuredImage,
          categoryName: post.category?.name ?? null,
          tags: post.tags.map((t) => t.name),
          authorId: post.authorId,
          seoTitle: post.seoTitle,
          seoDescription: post.seoDescription,
          status: post.status,
          publishedAt: toLocalInput(post.publishedAt),
        }}
        action={updateBlogPost.bind(null, post.id)}
        onDelete={deleteBlogPost.bind(null, post.id)}
      />
    </>
  );
}
