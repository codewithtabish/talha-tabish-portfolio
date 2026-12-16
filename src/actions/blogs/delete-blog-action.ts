"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { revalidateBlog } from "@/lib/cache-keys";
import prisma from "@/lib/clients/prisam-client";

const schema = z.object({
  id: z.string().trim().min(1),
});

export async function deleteBlogAction(input: unknown) {
  await requireAdmin();

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "Invalid blog id." };
  }

  let slug: string;

  try {
    const deleted = await prisma.blog.delete({
      where: { id: parsed.data.id },
      select: { slug: true },
    });
    slug = deleted.slug;
  } catch (error) {
    console.error("Delete blog failed:", error);
    const notFound = (error as { code?: string }).code === "P2025";
    return { success: false as const, error: notFound ? "Blog not found." : "Could not delete." };
  }

  revalidateBlog(slug);
  return { success: true as const };
}