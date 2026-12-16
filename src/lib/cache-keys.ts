import { updateTag } from "next/cache";

export const CACHE_TAGS = {
  blogs: "blogs",
  blog: (slug: string) => `blog:${slug}`,

  projects: "projects", // every project cache
  projectsSection: "projects:section",
  projectsPublished: "projects:published",
  projectsHome: "projects:home",
  projectsAdmin: "projects:admin",
  project: (slug: string) => `project:${slug}`,
} as const;

/** Server Actions only */
export function revalidateBlog(slug: string) {
  updateTag(CACHE_TAGS.blogs);
  updateTag(CACHE_TAGS.blog(slug));
}

/** Server Actions only */
export function revalidateProject(slug: string) {
  updateTag(CACHE_TAGS.projects); // clears all the project lists and the section
  updateTag(CACHE_TAGS.project(slug));
}