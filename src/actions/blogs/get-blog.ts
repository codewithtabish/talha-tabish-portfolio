import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import prisma from "@/lib/clients/prisam-client";
import { CACHE_TAGS } from "@/lib/cache-keys";

export async function getPublishedBlogBySlug(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.blogs, CACHE_TAGS.blog(slug));

  return prisma.blog.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      id: true,
      title: true,
      slug: true,
      shortDescription: true,
      bannerImage: true,
      bannerImageAlt: true,
      readingTime: true,
      viewCount: true,
      content: true,
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
      seo: true,
    },
  });
}

export async function getRelatedBlogs(slug: string, limit = 3) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.blogs);

  return prisma.blog.findMany({
    where: { status: "PUBLISHED", slug: { not: slug } },
    orderBy: { publishedAt: "desc" },
    take: limit,
    select: {
      id: true,
      title: true,
      slug: true,
      bannerImage: true,
      bannerImageAlt: true,
      readingTime: true,
      publishedAt: true,
      createdAt: true,
    },
  });
}