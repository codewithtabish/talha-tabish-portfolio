"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { generateSEO } from "@/lib/blogs/generate-seo";
import { revalidateBlog } from "@/lib/cache-keys";
import prisma from "@/lib/clients/prisam-client";

const schema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  bannerImage: z.url(),
  bannerImageAlt: z.string().trim(),
  ogImage: z.url(),
  metaTitle: z.string().trim().max(70),
  metaDescription: z.string().trim().max(170),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
  content: z.looseObject({ blocks: z.array(z.any()).min(1) }),
});

const KEYS = ["text", "content", "items", "message", "title", "caption"];

function collect(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collect);
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).filter(([k]) => KEYS.includes(k)).flatMap(([, v]) => collect(v));
}

export async function createBlogAction(input: unknown) {
  await requireAdmin();

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: `Please check: ${parsed.error.issues[0].path.join(".")}` };
  }
  const { content, ogImage, metaTitle, metaDescription, bannerImageAlt, ...data } = parsed.data;

  const text = content.blocks
    .flatMap((block) => collect(block.data))
    .join(" ")
    .replace(/<[^>]*>|&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const ai = await generateSEO(data.title, text);
  const title = metaTitle || ai.metaTitle;
  const description = metaDescription || ai.metaDescription;
  const site = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");

  try {
    await prisma.blog.create({
      data: {
        ...data,
        content: JSON.parse(JSON.stringify(content)),
        bannerImageAlt: bannerImageAlt || data.title,
        shortDescription: ai.excerpt,
        readingTime: Math.max(1, Math.ceil(text.split(" ").length / 200)),
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        seo: {
          create: {
            metaTitle: title,
            metaDescription: description,
            canonicalUrl: site ? `${site}/blog/${data.slug}` : null,
            ogTitle: title,
            ogDescription: description,
            ogImage,
            twitterTitle: title,
            twitterDescription: description,
            twitterImage: ogImage,
          },
        },
      },
    });
  } catch (error) {
    console.error("Create blog failed:", error);
    const duplicate = (error as { code?: string }).code === "P2002";
    return { success: false as const, error: duplicate ? "This slug is already used." : "Could not save." };
  }

  revalidateBlog(data.slug);
  return { success: true as const };
}