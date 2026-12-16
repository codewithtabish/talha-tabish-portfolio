import type { ProjectCategoryValue } from "@/lib/projects/project-filters";

/** Lean, serializable shape passed from the server to the client grid. */
export type ProjectCardData = {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  label: string | null;
  shortDescription: string | null;
  coverImage: string | null;
  logoUrl: string | null;
  liveUrl: string | null;
  liveLabel: string | null;
  techStack: string[];
  category: ProjectCategoryValue;
};