/* eslint-disable @next/next/no-img-element */
import { Suspense } from "react";
import Link from "next/link";
import { getPublishedProjects } from "@/actions/projects/get-project";
import { ArrowRightIcon } from "./about-icons";

const MAX_PROJECTS = 6;

type ProjectCard = {
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
};

type Loose = Record<string, unknown>;

// Reads the first non-empty string from the listed field names.
function pick(source: Loose, keys: string[]) {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

// Maps a Prisma project row to what the card needs.
// If your field names differ, add them to these lists.
function toCard(project: object): ProjectCard | null {
  const row = project as Loose;
  const slug = pick(row, ["slug"]);
  const title = pick(row, ["title", "name"]);
  if (!slug || !title) return null;

  return {
    slug,
    title,
    description: pick(row, ["shortDescription", "description", "excerpt", "summary", "tagline"]),
    image: pick(row, [
      "thumbnail",
      "thumbnailImage",
      "cardImage",
      "coverImage",
      "bannerImage",
      "image",
      "logo",
      "icon",
    ]),
  };
}

const gridClass =
  "mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6";

function ProjectsSkeleton() {
  return (
    <div className={gridClass} aria-hidden="true">
      {Array.from({ length: MAX_PROJECTS }).map((_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-xl bg-muted" />
      ))}
    </div>
  );
}

async function ProjectsGrid() {
  const projects = await getPublishedProjects().catch(() => []);

  const cards = projects
    .map(toCard)
    .filter((card): card is ProjectCard => card !== null)
    .slice(0, MAX_PROJECTS);

  if (!cards.length) return null;

  return (
    <ul className={gridClass}>
      {cards.map((card) => (
        <li key={card.slug} className="min-w-0">
          <Link
            href={`/projects/${card.slug}`}
            className="group flex h-full flex-col items-center rounded-xl border border-border bg-card p-4 text-center shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <div className="flex aspect-4/3 w-full items-center justify-center">
              {card.image ? (
                <img
                  src={card.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-2xl bg-brand-soft text-2xl font-bold text-brand"
                >
                  {card.title.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-sm font-bold uppercase tracking-wide text-foreground">
              {card.title}
            </h3>

            {card.description && (
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            )}

            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-brand">
              Learn More
              <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AboutProjects() {
  return (
    <section aria-labelledby="projects-title">
      <h2
        id="projects-title"
        className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
      >
        Turning Ambition Into Digital Products.
      </h2>

      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsGrid />
      </Suspense>
    </section>
  );
}