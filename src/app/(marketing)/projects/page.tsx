import { ProjectsCta } from "@/components/site/pages/projects/projects-cta";
import { ProjectsHero } from "@/components/site/pages/projects/projects-hero";
import { ProjectsSection } from "@/components/site/pages/projects/projects-section";
import { ProjectsSectionSkeleton } from "@/components/site/pages/projects/projects-skeleton";
import { TechStrip } from "@/components/site/pages/projects/tech-strip";
import type { Metadata } from "next";
import { Suspense } from "react";


export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Talha Tabish — web applications, SaaS platforms and intelligent tools built to solve real problems.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Talha Tabish",
    description:
      "A collection of ideas transformed into digital products, platforms and tools.",
    images: [{ url: "/images/projects/project_hero.webp" }],
  },
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <ProjectsHero />

      <Suspense fallback={<ProjectsSectionSkeleton />}>
        <ProjectsSection />
      </Suspense>

      <TechStrip />
      {/* <ProjectsCta /> */}
    </div>
  );
}