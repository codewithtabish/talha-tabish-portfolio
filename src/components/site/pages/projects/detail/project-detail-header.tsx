import Link from "next/link";

import {
  getHostname,
  PROJECT_CATEGORY_LABELS,
} from "@/lib/projects/project-meta";
import type { ProjectDetailData } from "@/types/project-detail";
import { ArrowUpRightIcon, ChevronLeftIcon } from "@/components/site/general/icons/icons-file";

export function ProjectDetailHeader({ project }: { project: ProjectDetailData }) {
  const description = project.shortDescription;
  const isLive = Boolean(project.liveUrl);

  const infoRows: { label: string; value: React.ReactNode }[] = [
    { label: "Category", value: PROJECT_CATEGORY_LABELS[project.category] },
    {
      label: "Status",
      value: (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${isLive ? "bg-emerald-600" : "bg-amber-500"}`}
          />
          {isLive ? "Live" : "In Progress"}
        </span>
      ),
    },
    ...(project.techStack.length > 0
      ? [{ label: "Stack", value: project.techStack.join(", ") }]
      : []),
    { label: "Year", value: String(project.createdAt.getUTCFullYear()) },
    ...(project.liveUrl
      ? [
          {
            label: "Website",
            value: (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-burgundy-700 underline-offset-4 hover:underline"
              >
                {getHostname(project.liveUrl)}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <header className="flex flex-col gap-8">
      {/* Breadcrumb + back link */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-neutral-600">
            <li>
              <Link href="/" className="hover:text-burgundy-700">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/projects" className="hover:text-burgundy-700">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-neutral-900">
              {project.title}
            </li>
          </ol>
        </nav>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-medium text-burgundy-700 underline-offset-4 hover:underline"
        >
          <ChevronLeftIcon className="size-4" />
          Back to Projects
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-12">
        {/* Title block */}
        <div>
          {project.label ? (
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy-800">
              <span aria-hidden="true" className="h-px w-8 bg-burgundy-700" />
              {project.label}
            </p>
          ) : null}

          <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.02] tracking-tight text-burgundy-800 sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          {project.tagline ? (
            <p className="mt-4 font-serif text-xl italic text-neutral-900 sm:text-2xl">
              {project.tagline}
            </p>
          ) : null}

          {description ? (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg">
              {description}
            </p>
          ) : null}

          {project.techStack.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-burgundy-100 px-3 py-1 text-xs font-medium text-burgundy-800"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-burgundy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
              >
                {project.liveLabel ?? "Visit Live Site"}
                <ArrowUpRightIcon className="size-4" />
              </a>
            ) : null}
            <Link
              href="/projects"
              className="inline-flex items-center rounded-full border border-burgundy-200 bg-white px-5 py-2.5 text-sm font-semibold text-burgundy-800 transition-colors hover:bg-burgundy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
            >
              View All Projects
            </Link>
          </div>
        </div>

        {/* Project info card */}
        <aside
          aria-labelledby="project-info-title"
          className="rounded-2xl border border-burgundy-100 bg-white/70 p-6 shadow-sm"
        >
          <h2
            id="project-info-title"
            className="border-b border-burgundy-100 pb-3 font-serif text-2xl font-bold text-burgundy-800"
          >
            Project Info
          </h2>
          <dl className="mt-2 divide-y divide-burgundy-100/70 text-sm">
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 py-3"
              >
                <dt className="font-medium text-neutral-900">{row.label}</dt>
                <dd className="text-neutral-700">{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </header>
  );
}