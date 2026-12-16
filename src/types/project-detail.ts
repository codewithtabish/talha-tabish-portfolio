import type { ProjectCategoryValue } from "@/lib/projects/project-filters";

export type ProjectDetailData = {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  label: string | null;
  shortDescription: string | null;
  coverImage: string | null;
  liveUrl: string | null;
  liveLabel: string | null;
  techStack: string[];
  category: ProjectCategoryValue;
  createdAt: Date;
};