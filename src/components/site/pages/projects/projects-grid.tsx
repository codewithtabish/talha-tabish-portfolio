"use client";

import { useMemo, useState } from "react";
import {
  PROJECT_FILTERS,
  type ProjectFilterKey,
} from "@/lib/projects/project-filters";
import type { ProjectCardData } from "@/types/project-card";
import { SelectedWorkHeading } from "./selected-work-heading";
import { ProjectCard } from "./project-card";

export function ProjectsGrid({ projects }: { projects: ProjectCardData[] }) {
  const [active, setActive] = useState<ProjectFilterKey>("all");

  // Only show filter chips that actually have projects behind them.
  const filters = useMemo(
    () =>
      PROJECT_FILTERS.filter((filter) => {
        const categories = filter.categories;
        if (!categories) return true;
        return projects.some((project) => categories.includes(project.category));
      }),
    [projects],
  );

  const visible = useMemo(() => {
    const categories = PROJECT_FILTERS.find((f) => f.key === active)?.categories;
    if (!categories) return projects;
    return projects.filter((project) => categories.includes(project.category));
  }, [active, projects]);

  if (projects.length === 0) {
    return (
      <section aria-label="Selected projects">
        <SelectedWorkHeading />
        <p className="mt-8 rounded-2xl border border-burgundy-100 bg-white/70 p-8 text-center text-neutral-600">
          New projects are on the way. Check back soon.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Selected projects">
      <SelectedWorkHeading>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const isActive = filter.key === active;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(filter.key)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700 sm:text-sm ${
                  isActive
                    ? "border-burgundy-700 bg-burgundy-700 text-white"
                    : "border-burgundy-100 bg-white text-neutral-800 hover:border-burgundy-200 hover:bg-burgundy-50"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </SelectedWorkHeading>

      <div className="mt-8 flex flex-col gap-4 lg:gap-5">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}