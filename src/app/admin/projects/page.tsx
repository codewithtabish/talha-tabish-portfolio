import { AdminProjects } from "@/components/site/admin/projects/admin-projects";
import { NewProjectButton } from "@/components/site/admin/projects/new-project-button";

export default function AdminProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-foreground">Projects</h1>
        <NewProjectButton />
      </div>
      <AdminProjects />
    </div>
  );
}