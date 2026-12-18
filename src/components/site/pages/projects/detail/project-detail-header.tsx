import Link from "next/link";

import { getHostname, PROJECT_CATEGORY_LABELS } from "@/lib/projects/project-meta";
import type { ProjectDetailData } from "@/types/project-detail";
import { ArrowUpRightIcon, ChevronLeftIcon } from "@/components/site/general/icons/icons-file";

export function ProjectDetailHeader({ project }: { project: ProjectDetailData }) {
  const isLive = Boolean(project.liveUrl);

  return (
    <header className="mx-auto flex w-full max-w-3xl flex-col">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-burgundy-700 underline-offset-4 hover:underline"
      >
        <ChevronLeftIcon className="size-4" />
        Back to Projects
      </Link>

      <p className="mt-8 text-sm font-semibold text-burgundy-700">
        {project.label ?? PROJECT_CATEGORY_LABELS[project.category]}
      </p>

      <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-burgundy-800 sm:text-5xl lg:text-6xl">
        {project.title}
      </h1>

      {project.tagline ? (
        <p className="mt-4 font-serif text-xl italic text-neutral-900 sm:text-2xl">
          {project.tagline}
        </p>
      ) : null}

      {project.shortDescription ? (
        <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">
          {project.shortDescription}
        </p>
      ) : null}

      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-burgundy-100 py-4 text-sm">
        <div>
          <dt className="text-neutral-500">Category</dt>
          <dd className="mt-1 font-medium text-neutral-900">
            {PROJECT_CATEGORY_LABELS[project.category]}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-500">Status</dt>
          <dd className="mt-1 flex items-center gap-2 font-medium text-neutral-900">
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${isLive ? "bg-emerald-600" : "bg-amber-500"}`}
            />
            {isLive ? "Live" : "In Progress"}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-500">Year</dt>
          <dd className="mt-1 font-medium text-neutral-900">
            {project.createdAt.getUTCFullYear()}
          </dd>
        </div>
        {project.liveUrl ? (
          <div>
            <dt className="text-neutral-500">Website</dt>
            <dd className="mt-1 font-medium text-neutral-900">{getHostname(project.liveUrl)}</dd>
          </div>
        ) : null}
      </dl>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-burgundy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
        >
          {project.liveLabel ?? "Visit Live Site"}
          <ArrowUpRightIcon className="size-4" />
        </a>
      ) : null}
    </header>
  );
}
