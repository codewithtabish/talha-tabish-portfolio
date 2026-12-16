"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { revalidateProject } from "@/lib/cache-keys";
import prisma from "@/lib/clients/prisam-client";

const schema = z.object({
  id: z.string().trim().min(1),
});

export async function deleteProjectAction(input: unknown) {
  await requireAdmin();

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "Invalid project id." };
  }

  let slug: string;

  try {
    const deleted = await prisma.project.delete({
      where: { id: parsed.data.id },
      select: { slug: true },
    });
    slug = deleted.slug;
  } catch (error) {
    console.error("Delete project failed:", error);
    const notFound = (error as { code?: string }).code === "P2025";
    return { success: false as const, error: notFound ? "Project not found." : "Could not delete." };
  }

  revalidateProject(slug);
  return { success: true as const };
}