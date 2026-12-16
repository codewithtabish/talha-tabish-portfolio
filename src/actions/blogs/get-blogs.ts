import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import prisma from "@/lib/clients/prisam-client";
import { CACHE_TAGS } from "@/lib/cache-keys";
import { requireAdmin } from "@/lib/require-admin";

const BLOG_PREVIEW_SELECT = {
  id: true,
  title: true,
  slug: true,
  shortDescription: true,
  bannerImage: true,
  bannerImageAlt: true,
  status: true,
  featured: true,
  readingTime: true,
  viewCount: true,
  publishedAt: true,
  createdAt: true,
} as const;

async function queryBlogs(publishedOnly: boolean) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.blogs);

  return prisma.blog.findMany({
    where: publishedOnly ? { status: "PUBLISHED" } : undefined,
    orderBy: publishedOnly ? { publishedAt: "desc" } : { createdAt: "desc" },
    select: BLOG_PREVIEW_SELECT,
  });
}

async function queryLatestBlogs(limit: number) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.blogs);

  return prisma.blog.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: limit,
    select: BLOG_PREVIEW_SELECT,
  });
}

export async function getAdminBlogs() {
  await requireAdmin();
  return queryBlogs(false);
}

export async function getPublishedBlogs() {
  return queryBlogs(true);
}

export async function getLatestBlogs(limit = 3) {
  return queryLatestBlogs(limit);
}