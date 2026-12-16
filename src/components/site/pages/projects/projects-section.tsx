import { getPublishedProjects } from "@/actions/projects/get-projects";
import type { ProjectCardData } from "@/types/project-card";
import { ProjectsGrid } from "./projects-grid";

/** Async server component: reads the cached query, hands lean data to the client grid. */
export async function ProjectsSection() {
  const rows = await getPublishedProjects();

  const projects: ProjectCardData[] = rows.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.title,
    tagline: project.tagline,
    label: project.label,
    shortDescription: project.shortDescription,
    coverImage: project.coverImage,
    logoUrl: project.logoUrl,
    liveUrl: project.liveUrl,
    liveLabel: project.liveLabel,
    techStack: project.techStack,
    category: project.category,
  }));

  return <ProjectsGrid projects={projects} />;
}