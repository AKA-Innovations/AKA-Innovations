import { PageHeader } from "@/components/admin/ui/page-header";
import { BlogForm } from "@/components/admin/forms/blog-form";
import { getAuthorOptions, getBlogCategoryNames } from "@/lib/blog/authors";
import { createBlogPost } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewBlogPostPage() {
  const [authors, categories] = await Promise.all([
    getAuthorOptions(),
    getBlogCategoryNames(),
  ]);
  return (
    <>
      <PageHeader
        title="New post"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Blog", href: "/admin/blog" },
          { label: "New" },
        ]}
      />
      <BlogForm action={createBlogPost} authors={authors} categories={categories} />
    </>
  );
}
