/* eslint-disable @next/next/no-img-element */
import { Suspense } from "react";
import { getAdminProjects } from "@/actions/projects/get-projects";
import { DeleteProjectButton } from "./delete-project-button";

const CATEGORY_LABELS: Record<string, string> = {
  WEB_APP: "Web app",
  MOBILE_APP: "Mobile app",
  ANDROID_APP: "Android app",
  SAAS: "SaaS",
  AI: "AI",
  ECOMMERCE: "E-commerce",
  PDF_TOOLS: "PDF tools",
  OTHER: "Other",
};

async function ProjectsTable() {
  const projects = await getAdminProjects();

  if (!projects.length) {
    return <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">No projects yet. Create your first one.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full min-w-200 text-left text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            {["Project", "Category", "Status", "Order", "Flags", "Date"].map((name) => (
              <th key={name} className="px-4 py-3 font-medium">{name}</th>
            ))}
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-t border-border">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  {project.coverImage ? (
                    <img src={project.coverImage} alt="" className="aspect-video w-20 rounded-lg object-cover" />
                  ) : (
                    <div className="aspect-video w-20 rounded-lg bg-muted" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{project.title}</p>
                    {project.tagline && <p className="line-clamp-1 text-xs text-muted-foreground">{project.tagline}</p>}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{CATEGORY_LABELS[project.category] ?? project.category}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium capitalize text-brand">
                  {project.status.toLowerCase()}
                </span>
              </td>
              <td className="px-4 py-3">{project.sortOrder}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.featured && <span className="rounded-full border border-border px-2 py-0.5 text-xs">Featured</span>}
                  {project.showOnHome && <span className="rounded-full border border-border px-2 py-0.5 text-xs">Home</span>}
                  {project.isAdditional && <span className="rounded-full border border-border px-2 py-0.5 text-xs">Additional</span>}
                </div>
              </td>
              <td className="px-4 py-3">
                {project.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}
              </td>
              <td className="px-4 py-3 text-right">
                <DeleteProjectButton id={project.id} title={project.title} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminProjects() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" aria-label="Loading projects" />}>
      <ProjectsTable />
    </Suspense>
  );
}