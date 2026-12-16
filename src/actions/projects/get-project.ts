import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import prisma from "@/lib/clients/prisam-client";
import { CACHE_TAGS } from "@/lib/cache-keys";
import { requireAdmin } from "@/lib/require-admin";

// ---------------------------------------------------------------------------
// Cached queries (each cache entry is keyed by its arguments)
// ---------------------------------------------------------------------------

async function queryProjects(publishedOnly: boolean) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: publishedOnly ? { status: "PUBLISHED" } : undefined,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    omit: { content: true },
  });
}

async function queryHomeProjects(limit: number) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: { status: "PUBLISHED", showOnHome: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    take: limit,
    omit: { content: true },
  });
}

async function queryProjectBySlug(slug: string, publishedOnly: boolean) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects, CACHE_TAGS.project(slug));

  return prisma.project.findFirst({
    where: { slug, ...(publishedOnly ? { status: "PUBLISHED" as const } : {}) },
  });
}

async function queryRelatedProjects(slug: string, limit: number) {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: { status: "PUBLISHED", slug: { not: slug } },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    take: limit,
    omit: { content: true },
  });
}

async function queryPublishedProjectSlugs() {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function getAdminProjects() {
  await requireAdmin();
  return queryProjects(false);
}

export async function getPublishedProjects() {
  return queryProjects(true);
}

export async function getHomeProjects(limit = 6) {
  return queryHomeProjects(limit);
}

export async function getPublishedProjectBySlug(slug: string) {
  return queryProjectBySlug(slug, true);
}

export async function getAdminProjectBySlug(slug: string) {
  await requireAdmin();
  return queryProjectBySlug(slug, false);
}

export async function getRelatedProjects(slug: string, limit = 3) {
  return queryRelatedProjects(slug, limit);
}

export async function getPublishedProjectSlugs() {
  return queryPublishedProjectSlugs();
}