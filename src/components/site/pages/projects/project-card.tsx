import Image from "next/image";
import Link from "next/link";
import type { ProjectCardData } from "@/types/project-card";
import { ArrowUpRightIcon } from "../../general/icons/icons-file";

type ProjectCardProps = {
  project: ProjectCardData;
  /** Position in the currently visible list; drives left/right alternation. */
  index: number;
};

const MAX_VISIBLE_TECH = 4;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const flipped = index % 2 === 1;
  const href = `/projects/${project.slug}`;
  const visibleTech = project.techStack.slice(0, MAX_VISIBLE_TECH);
  const hiddenTechCount = project.techStack.length - visibleTech.length;

  return (
    <article className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
      {/* Text panel */}
      <div
        className={`flex flex-col justify-center rounded-2xl border border-burgundy-100 bg-white/70 p-6 shadow-sm sm:p-8 ${
          flipped ? "lg:order-2" : ""
        }`}
      >
        {project.label ? (
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy-800">
            <span aria-hidden="true" className="h-px w-6 bg-burgundy-700" />
            {project.label}
          </p>
        ) : null}

        <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
          {project.title}
        </h3>

        {project.shortDescription ?? project.tagline ? (
          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
            {project.shortDescription ?? project.tagline}
          </p>
        ) : null}

        {visibleTech.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {visibleTech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-burgundy-100 bg-white px-3 py-1 text-xs font-medium text-neutral-700"
              >
                {tech}
              </li>
            ))}
            {hiddenTechCount > 0 ? (
              <li className="rounded-full border border-burgundy-100 bg-white px-3 py-1 text-xs font-medium text-neutral-500">
                +{hiddenTechCount}
              </li>
            ) : null}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full bg-burgundy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
          >
            Explore Project
            <ArrowUpRightIcon className="size-4" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-burgundy-700 underline-offset-4 hover:underline"
            >
              {project.liveLabel ?? "Visit live site"}
            </a>
          ) : null}
        </div>
      </div>

      {/* Cover image panel */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`group relative block aspect-16/10 overflow-hidden rounded-2xl border border-burgundy-100 bg-burgundy-50 shadow-sm lg:aspect-auto lg:min-h-72 ${
          flipped ? "lg:order-1" : ""
        }`}
      >
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={`${project.title} project preview`}
            fill
            quality={85}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-burgundy-700 to-burgundy-900">
            <span className="font-serif text-5xl font-bold text-white/90">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </Link>
    </article>
  );
}