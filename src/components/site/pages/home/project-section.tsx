import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";

import { cn } from "@/lib/utils";
import { getHomeProjects } from "@/actions/projects/get-projects";
import { CACHE_TAGS } from "@/lib/cache-keys";
import { ArrowRightIcon } from "@/components/site/general/icons/icons-file";

/**
 * ProjectSection — Home
 *
 *   - Shows published projects that have "Show on home" turned on,
 *     ordered by sortOrder (lower first), max 6 cards.
 *   - Cards are cached with the `projects` tag, so revalidateProject()
 *     refreshes them automatically.
 *   - Long titles/descriptions are clamped (2 lines) so every card keeps
 *     the same height no matter how much text is entered.
 *   - If there are no projects, or the query fails, the section is hidden
 *     instead of breaking the page.
 *   - NO horizontal padding at the top level. <Container> provides it.
 */

const LIMIT = 6;

type ProjectPreview = Awaited<ReturnType<typeof getHomeProjects>>[number];

function SectionShell({ children, busy = false }: { children: ReactNode; busy?: boolean }) {
  return (
    <section aria-labelledby="home-projects-title" aria-busy={busy || undefined} className="w-full">
      <div className="text-center">
        <p className="text-xs font-semibold text-brand sm:text-sm">Selected Work</p>
        <h2
          id="home-projects-title"
          className="mt-2 text-[clamp(1.6rem,1.1rem+1.6vw,2.25rem)] font-bold leading-tight tracking-tight text-foreground"
        >
          Innovative Projects. Real-World Impact.
        </h2>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">{children}</ul>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectPreview }) {
  const description = project.tagline || project.shortDescription;

  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          {project.coverImage && (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col items-center p-4 text-center">
          <h3
            title={project.title}
            className="line-clamp-2 min-h-[2.6em] wrap-break-word text-[0.8rem] font-bold uppercase leading-[1.3] tracking-wide text-foreground transition-colors duration-200 group-hover:text-brand"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 min-h-[2.8em] text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-brand">
            Explore Project
            <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </li>
  );
}

function ProjectCardSkeleton() {
  return (
    <li aria-hidden="true" className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="aspect-video w-full animate-pulse bg-muted" />
      <div className="flex flex-col items-center gap-2.5 p-4">
        <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-3 w-5/6 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-muted" />
      </div>
    </li>
  );
}

function ProjectSectionFallback() {
  return (
    <SectionShell busy>
      {Array.from({ length: LIMIT }, (_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </SectionShell>
  );
}

async function CachedProjectCards() {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  const projects = await getHomeProjects(LIMIT);
  if (!projects.length) return null;

  return (
    <SectionShell>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </SectionShell>
  );
}

// try/catch stays outside the cache, so an error is never cached
async function HomeProjects() {
  try {
    return await CachedProjectCards();
  } catch (error) {
    console.error("Home project section failed:--", error);
    return null;
  }
}

export function ProjectSection({ className }: { className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <Suspense fallback={<ProjectSectionFallback />}>
        <HomeProjects />
      </Suspense>
    </div>
  );
}

export default ProjectSection;