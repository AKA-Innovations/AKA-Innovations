// Database-backed blog and content helper (replaces external Sanity.io connection)
import { db } from "@/lib/db";
import { mockPosts } from "@/lib/mockData";

export interface Post {
  title: string;
  slug: string;
  description: string;
  mainImage: any;
  publishedAt: string;
  readingTime: number;
  author: {
    name: string;
    image: any;
    bio?: any[];
  };
  category: {
    title: string;
  };
  tags?: string[];
  body?: any;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  localSeo?: {
    targetCity?: string;
    targetRegion?: string;
    businessName?: string;
    latitude?: number;
    longitude?: number;
    postalCode?: string;
    address?: string;
  };
}

export function urlFor(source: any) {
  let url = "";
  if (typeof source === "string") {
    url = source;
  } else if (source?.asset?.url) {
    url = source.asset.url;
  } else if (source?.url) {
    url = source.url;
  }

  const builder = {
    width: (_w?: number) => builder,
    height: (_h?: number) => builder,
    fit: (_f?: string) => builder,
    quality: (_q?: number) => builder,
    url: () => url || "/images/placeholder.jpg",
  };

  return builder;
}

// Fetch all posts (first from PostgreSQL database, fallback to mockPosts)
export async function getPosts(): Promise<Post[]> {
  try {
    const dbPosts = await db.blogPost.findMany({
      where: {
        status: "PUBLISHED",
        OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
      },
      orderBy: { publishedAt: "desc" },
      include: {
        category: true,
        author: { select: { name: true, image: true } },
        tags: true,
      },
    });

    if (dbPosts.length > 0) {
      return dbPosts.map((p) => ({
        title: p.title,
        slug: p.slug,
        description: p.excerpt || "",
        mainImage: p.featuredImage ? { asset: { url: p.featuredImage } } : null,
        publishedAt: (p.publishedAt || p.createdAt).toISOString(),
        readingTime: Math.max(1, Math.ceil((p.content?.split(/\s+/).length || 0) / 200)),
        author: {
          name: p.author?.name || "AKA Innovations Team",
          image: p.author?.image || "/images/team-avatar.png",
        },
        category: {
          title: p.category?.name || "Product Engineering",
        },
        tags: p.tags.map((t) => t.name),
        content: p.content,
        metaTitle: p.seoTitle || undefined,
        metaDescription: p.seoDescription || undefined,
      }));
    }
  } catch (error) {
    console.error("[getPosts] Database fetch error, using fallback posts:", error);
  }

  return mockPosts;
}

// Fetch single post by slug
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const dbPost = await db.blogPost.findFirst({
      where: {
        slug,
        status: "PUBLISHED",
        OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
      },
      include: {
        category: true,
        author: { select: { name: true, image: true } },
        tags: true,
      },
    });

    if (dbPost) {
      return {
        title: dbPost.title,
        slug: dbPost.slug,
        description: dbPost.excerpt || "",
        mainImage: dbPost.featuredImage ? { asset: { url: dbPost.featuredImage } } : null,
        publishedAt: (dbPost.publishedAt || dbPost.createdAt).toISOString(),
        readingTime: Math.max(1, Math.ceil((dbPost.content?.split(/\s+/).length || 0) / 200)),
        author: {
          name: dbPost.author?.name || "AKA Innovations Team",
          image: dbPost.author?.image || "/images/team-avatar.png",
        },
        category: {
          title: dbPost.category?.name || "Product Engineering",
        },
        tags: dbPost.tags.map((t) => t.name),
        content: dbPost.content,
        metaTitle: dbPost.seoTitle || undefined,
        metaDescription: dbPost.seoDescription || undefined,
      };
    }
  } catch (error) {
    console.error(`[getPostBySlug] DB fetch error for slug ${slug}:`, error);
  }

  const mock = mockPosts.find((p) => p.slug === slug);
  return mock || null;
}

// Fetch related posts
export async function getRelatedPosts(slug: string, categoryTitle?: string): Promise<Post[]> {
  try {
    const all = await getPosts();
    return all
      .filter((p) => p.slug !== slug && (!categoryTitle || p.category?.title === categoryTitle))
      .slice(0, 3);
  } catch {
    return mockPosts.filter((p) => p.slug !== slug).slice(0, 3);
  }
}
