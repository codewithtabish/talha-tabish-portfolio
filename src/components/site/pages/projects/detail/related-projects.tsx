import { getRelatedProjects } from "@/actions/projects/get-project";
import { ArrowUpRightIcon } from "@/components/site/general/icons/icons-file";
import Image from "next/image";
import Link from "next/link";

function SectionHeading() {
  return (
    <div className="text-center">
      <h2 className="flex items-center justify-center gap-4 font-serif text-2xl font-bold tracking-tight text-burgundy-800 sm:text-3xl">
        <span aria-hidden="true" className="h-0.5 w-8 bg-burgundy-700" />
        More Projects
        <span aria-hidden="true" className="h-0.5 w-8 bg-burgundy-700" />
      </h2>
      <p className="mt-2 text-sm text-neutral-600">
        Explore more of my work and discover other exciting projects.
      </p>
    </div>
  );
}

export async function RelatedProjects({ slug }: { slug: string }) {
  const projects = await getRelatedProjects(slug, 3);
  if (projects.length === 0) return null;

  return (
    <section aria-label="More projects" className="flex flex-col gap-8">
      <SectionHeading />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.id}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-burgundy-100 bg-white/70 shadow-sm transition-shadow hover:shadow-md">
              <div className="relative aspect-16/10 w-full overflow-hidden bg-burgundy-50">
                {project.coverImage ? (
                  <Image
                    src={project.coverImage}
                    alt={`${project.title} project preview`}
                    fill
                    quality={80}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-linear-to-br from-burgundy-700 to-burgundy-900">
                    <span className="font-serif text-4xl font-bold text-white/90">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-5">
                {project.label ? (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy-800">
                    {project.label}
                  </p>
                ) : null}
                <h3 className="font-serif text-2xl font-bold text-neutral-900">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
                  >
                    {project.title}
                  </Link>
                </h3>
                {project.tagline ?? project.shortDescription ? (
                  <p className="line-clamp-2 text-sm text-neutral-600">
                    {project.tagline ?? project.shortDescription}
                  </p>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-burgundy-700">
                  View Project
                  <ArrowUpRightIcon className="size-3.5" />
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RelatedProjectsSkeleton() {
  const pulse = "animate-pulse motion-reduce:animate-none bg-burgundy-100";
  return (
    <section aria-busy="true" aria-label="Loading more projects" className="flex flex-col gap-8">
      <SectionHeading />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-burgundy-100 bg-white/70"
          >
            <div className={`aspect-16/10 ${pulse}`} />
            <div className="flex flex-col gap-2 p-5">
              <div className={`h-3 w-28 rounded ${pulse}`} />
              <div className={`h-7 w-40 rounded ${pulse}`} />
              <div className={`h-3 w-full rounded ${pulse}`} />
              <div className={`mt-2 h-4 w-24 rounded ${pulse}`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}