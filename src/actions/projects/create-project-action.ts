"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { revalidateProject } from "@/lib/cache-keys";
import prisma from "@/lib/clients/prisam-client";

const optionalUrl = z.union([z.url(), z.literal("")]);

const schema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  tagline: z.string().trim().max(160),
  label: z.string().trim().max(60),
  shortDescription: z.string().trim().max(300),
  coverImage: optionalUrl,
  logoUrl: optionalUrl,
  liveUrl: optionalUrl,
  liveLabel: z.string().trim().max(60),
  techStack: z.array(z.string().trim().min(1).max(40)).max(30),
  category: z.enum([
    "WEB_APP",
    "MOBILE_APP",
    "ANDROID_APP",
    "SAAS",
    "AI",
    "ECOMMERCE",
    "PDF_TOOLS",
    "OTHER",
  ]),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
  isAdditional: z.boolean(),
  showOnHome: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
  content: z.looseObject({ blocks: z.array(z.any()) }),
});

export async function createProjectAction(input: unknown) {
  await requireAdmin();

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: `Please check: ${parsed.error.issues[0].path.join(".")}` };
  }

  const { content, tagline, label, shortDescription, coverImage, logoUrl, liveUrl, liveLabel, ...data } =
    parsed.data;

  try {
    await prisma.project.create({
      data: {
        ...data,
        tagline: tagline || null,
        label: label || null,
        shortDescription: shortDescription || null,
        coverImage: coverImage || null,
        logoUrl: logoUrl || null,
        liveUrl: liveUrl || null,
        liveLabel: liveLabel || null,
        content: content.blocks.length ? JSON.parse(JSON.stringify(content)) : undefined,
      },
    });
  } catch (error) {
    console.error("Create project failed:", error);
    const duplicate = (error as { code?: string }).code === "P2002";
    return { success: false as const, error: duplicate ? "This slug is already used." : "Could not save." };
  }

  revalidateProject(data.slug);
  return { success: true as const };
}