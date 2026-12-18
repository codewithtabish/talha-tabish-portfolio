import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { SITE_URL } from "@/lib/projects/project-meta";
import { getPublishedProjectSlugs } from "@/actions/projects/get-project";
import { getPublishedProjectBySlug } from "@/actions/projects/get-projects";
import { ProjectDetailHeader } from "@/components/site/pages/projects/detail/project-detail-header";
import { ProjectCover } from "@/components/site/pages/projects/detail/project-cover";
import { ProjectContentBlocks } from "@/components/site/pages/projects/detail/project-content-blocks";
import { ProjectTechStack } from "@/components/site/pages/projects/detail/project-tech-stack";
import { ProjectShare } from "@/components/site/pages/projects/detail/project-share";
import {
  RelatedProjects,
  RelatedProjectsSkeleton,
} from "@/components/site/pages/projects/detail/related-projects";
import { ProjectDetailSkeleton } from "@/components/site/pages/projects/detail/project-detail-skeleton";

type PageParams = { params: Promise<{ slug: string }> };

// Pre-render every published project. Projects published after the build are
// rendered on first request and then cached (dynamicParams defaults to true).
export async function generateStaticParams() {
  const projects = await getPublishedProjectSlugs();

  // Cache Components requires at least one result; an unknown slug just 404s.
  return projects.length > 0
    ? projects.map(({ slug }) => ({ slug }))
    : [{ slug: "not-found" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    project.shortDescription ??
    project.tagline ??
    `${project.title} — a project by Talha Tabish.`;

  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} | Talha Tabish`,
      description,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: project.coverImage
        ? [{ url: project.coverImage, alt: project.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Talha Tabish`,
      description,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

async function ProjectDetailContent({ params }: PageParams) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) notFound();

  const projectUrl = `${SITE_URL}/projects/${project.slug}`;

  return (
    <article className="flex flex-col gap-12 lg:gap-16">
      <ProjectDetailHeader project={project} />

      {project.coverImage ? (
        <div className="mx-auto w-full max-w-5xl">
          <ProjectCover src={project.coverImage} title={project.title} />
        </div>
      ) : null}

      {/* One reading column: story, then tech stack, then share. */}
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-12">
        <ProjectContentBlocks
          content={project.content}
          fallbackText={project.shortDescription}
        />
        <ProjectTechStack techStack={project.techStack} />
        <ProjectShare title={project.title} projectUrl={projectUrl} />
      </div>

      <Suspense fallback={<RelatedProjectsSkeleton />}>
        <RelatedProjects slug={project.slug} />
      </Suspense>
    </article>
  );
}

export default function ProjectPage({ params }: PageParams) {
  return (
    // Top spacing lives here (not inside the article) so the loading skeleton
    // and the real content sit at the same distance from the navbar.
    // No horizontal padding: <Container> already provides it.
    <div className="w-full pt-6 sm:pt-8 lg:pt-10">
      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </div>
  );
}