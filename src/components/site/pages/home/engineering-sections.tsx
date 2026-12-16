import type { ComponentType } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/general/motion/reveal";
import {
  BoltIcon,
  BranchIcon,
  BriefcaseIcon,
  BrowserWindowIcon,
  ChipSparkIcon,
  CommentIcon,
  DataExtractorIcon,
  GlobeIcon,
  LayersIcon,
  PhoneMobileIcon,
  RefreshIcon,
  ServerIcon,
  TargetIcon,
} from "@/components/site/general/icons/icons-file";

/* =====================================================
   TYPES
===================================================== */

type UIIcon = ComponentType<{ className?: string }>;

type Principle = {
  title: string;
  text: string;
  Icon: UIIcon;
};

type Interest = {
  name: string;
  Icon: UIIcon;
};

type IntegrationGlyph =
  | "shield"
  | "realtime"
  | "payment"
  | "subscription";

type Technology = {
  name: string;
  description: string;
  iconPath?: string;
  glyph?: IntegrationGlyph;
};

type TechnologyGroup = {
  id: string;
  number: string;
  title: string;
  description: string;
  Icon: UIIcon;
  span: string;
  technologies: Technology[];
  capabilities?: string[];
};

/* =====================================================
   DEVICON CDN

   Pinned version for consistent SVG assets.
===================================================== */

const DEVICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons";

/* =====================================================
   ENGINEERING PRINCIPLES
===================================================== */

const PRINCIPLES: Principle[] = [
  {
    title: "Problem First",
    text: "Solve real problems.",
    Icon: BoltIcon,
  },
  {
    title: "Product Thinking",
    text: "Build for people.",
    Icon: TargetIcon,
  },
  {
    title: "End-to-End Ownership",
    text: "From idea to launch.",
    Icon: LayersIcon,
  },
  {
    title: "Continuous Improvement",
    text: "Always keep learning.",
    Icon: RefreshIcon,
  },
];

/* =====================================================
   TECHNOLOGY STACK

   LangChain and LangGraph are intentionally omitted.
   Their logo positions are replaced with integrations
   used across the user's projects.

   Integrations use custom inline SVG symbols rather
   than incorrect or invented brand logos.
===================================================== */

const STACK: TechnologyGroup[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Engineering",
    description:
      "Designing and building modern, responsive interfaces and polished digital experiences.",
    Icon: BrowserWindowIcon,
    span: "lg:col-span-7",
    technologies: [
      {
        name: "Next.js",
        description: "React framework",
        iconPath: "nextjs/nextjs-original.svg",
      },
      {
        name: "React",
        description: "User interfaces",
        iconPath: "react/react-original.svg",
      },
      {
        name: "TypeScript",
        description: "Typed JavaScript",
        iconPath: "typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        description: "Programming language",
        iconPath: "javascript/javascript-original.svg",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first CSS",
        iconPath: "tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "HTML5",
        description: "Web markup",
        iconPath: "html5/html5-original.svg",
      },
      {
        name: "CSS3",
        description: "Web styling",
        iconPath: "css3/css3-original.svg",
      },
      {
        name: "shadcn/ui",
        description: "UI components",
        iconPath: "shadcn/shadcn-original.svg",
      },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend Engineering",
    description:
      "Building server-side applications, APIs, application logic, and reliable services.",
    Icon: ServerIcon,
    span: "lg:col-span-5",
    technologies: [
      {
        name: "Node.js",
        description: "JavaScript runtime",
        iconPath: "nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        description: "Backend framework",
        iconPath: "express/express-original.svg",
      },
      {
        name: "Python",
        description: "Programming language",
        iconPath: "python/python-original.svg",
      },
      {
        name: "FastAPI",
        description: "Python API framework",
        iconPath: "fastapi/fastapi-original.svg",
      },
    ],
    capabilities: ["REST APIs", "Authentication", "API Integrations"],
  },
  {
    id: "data",
    number: "03",
    title: "Databases & Data",
    description:
      "Designing data models and working with relational databases and application data layers.",
    Icon: DataExtractorIcon,
    span: "lg:col-span-5",
    technologies: [
      {
        name: "PostgreSQL",
        description: "Relational database",
        iconPath: "postgresql/postgresql-original.svg",
      },
      {
        name: "Prisma",
        description: "ORM & data access",
        iconPath: "prisma/prisma-original.svg",
      },
    ],
    capabilities: ["Database Design", "Data Modeling", "Query Optimization"],
  },
  {
    id: "mobile",
    number: "04",
    title: "Mobile Development",
    description:
      "Creating cross-platform mobile applications and connected digital experiences.",
    Icon: PhoneMobileIcon,
    span: "lg:col-span-7",
    technologies: [
      {
        name: "React Native",
        description: "Cross-platform mobile",
        iconPath: "reactnative/reactnative-original.svg",
      },
      {
        name: "Expo",
        description: "Mobile development platform",
        iconPath: "expo/expo-original.svg",
      },
      {
        name: "Android",
        description: "Mobile platform",
        iconPath: "android/android-original.svg",
      },
    ],
    capabilities: ["Mobile UI", "Cross-Platform Apps"],
  },
  {
    id: "cloud-devops",
    number: "05",
    title: "Cloud & DevOps",
    description:
      "Deploying, managing, and supporting applications with cloud infrastructure and development tools.",
    Icon: BranchIcon,
    span: "lg:col-span-6",
    technologies: [
      {
        name: "AWS",
        description: "Cloud platform",
        iconPath: "amazonwebservices/amazonwebservices-original.svg",
      },
      {
        name: "Google Cloud",
        description: "Cloud platform",
        iconPath: "googlecloud/googlecloud-original.svg",
      },
      {
        name: "Docker",
        description: "Containerization",
        iconPath: "docker/docker-original.svg",
      },
      {
        name: "Git",
        description: "Version control",
        iconPath: "git/git-original.svg",
      },
      {
        name: "GitHub",
        description: "Code collaboration",
        iconPath: "github/github-original.svg",
      },
    ],
    capabilities: ["Deployment", "Cloud Services", "CI/CD Workflows"],
  },
  {
    id: "integrations",
    number: "06",
    title: "Product Integrations",
    description:
      "Connecting applications with identity, real-time communication, payments, and subscription services.",
    Icon: ChipSparkIcon,
    span: "lg:col-span-6",
    technologies: [
      {
        name: "Amazon Cognito",
        description: "Identity & authentication",
        glyph: "shield",
      },
      {
        name: "LiveKit",
        description: "Real-time communication",
        glyph: "realtime",
      },
      {
        name: "Safepay",
        description: "Payment integration",
        glyph: "payment",
      },
      {
        name: "RevenueCat",
        description: "Subscriptions & billing",
        glyph: "subscription",
      },
    ],
    capabilities: [
      "AI API Integrations",
      "Agent Workflows",
      "Third-Party Services",
    ],
  },
];

/* =====================================================
   DEVELOPMENT PROCESS
===================================================== */

const STEPS = [
  {
    title: "Discover",
    text: "Understand the problem, explore ideas, and define objectives.",
  },
  {
    title: "Plan",
    text: "Shape the architecture, requirements, and technical direction.",
  },
  {
    title: "Develop",
    text: "Build reliable, maintainable, and useful digital products.",
  },
  {
    title: "Refine",
    text: "Test, improve, and pay attention to the details.",
  },
];

/* =====================================================
   INTERESTS
===================================================== */

const INTERESTS: Interest[] = [
  {
    name: "Technology & AI",
    Icon: ChipSparkIcon,
  },
  {
    name: "Entrepreneurship & Business",
    Icon: BriefcaseIcon,
  },
  {
    name: "Journalism & Global Perspectives",
    Icon: GlobeIcon,
  },
  {
    name: "Communication & Content Creation",
    Icon: CommentIcon,
  },
];

/* =====================================================
   SHARED STYLES
===================================================== */

const card =
  "rounded-2xl border border-border bg-card shadow-sm";

const subHeading =
  "text-xl font-bold tracking-tight text-foreground sm:text-2xl";

/* =====================================================
   INLINE SVG FALLBACKS FOR PRODUCT INTEGRATIONS

   These are illustrative interface symbols, not vendor
   logos. This avoids broken third-party logo requests for
   services that are not in the Devicon catalogue.
===================================================== */

function IntegrationGlyphIcon({
  kind,
}: {
  kind: IntegrationGlyph;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="30"
      height="30"
      aria-hidden="true"
      focusable="false"
      {...common}
    >
      {kind === "shield" && (
        <>
          <path d="M12 3 19 6v5c0 4.7-2.8 8-7 10-4.2-2-7-5.3-7-10V6l7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}

      {kind === "realtime" && (
        <>
          <path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 10v4M23 11v2" />
        </>
      )}

      {kind === "payment" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3 10h18M7 15h4" />
        </>
      )}

      {kind === "subscription" && (
        <>
          <path d="M7 3h10v4H7zM5 7h14v14H5z" />
          <path d="M9 12h6M9 16h6" />
          <path d="m8 3 2-2m6 2 2-2" />
        </>
      )}
    </svg>
  );
}

/* =====================================================
   TECHNOLOGY LOGO

   Devicon logos are plain SVG <img> assets from CDN.
   No next/image configuration or external package needed.
===================================================== */

function TechnologyLogo({
  technology,
}: {
  technology: Technology;
}) {
  if (technology.glyph) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "flex size-12 shrink-0 items-center justify-center",
          "rounded-xl border border-brand/15 bg-brand-soft",
          "text-brand shadow-sm transition-all duration-300",
          "group-hover/technology:-translate-y-0.5",
          "group-hover/technology:scale-105",
        )}
      >
        <IntegrationGlyphIcon kind={technology.glyph} />
      </span>
    );
  }

  if (!technology.iconPath) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center",
        "rounded-xl border border-slate-200 bg-white p-2",
        "shadow-sm transition-all duration-300",
        "group-hover/technology:-translate-y-0.5",
        "group-hover/technology:scale-105",
        "group-hover/technology:shadow-md",
      )}
    >
      {/* Direct CDN SVG: intentionally not next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${DEVICON_BASE}/${technology.iconPath}`}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="size-8 object-contain"
      />
    </span>
  );
}

/* =====================================================
   TECHNOLOGY CARD
===================================================== */

function TechnologyCard({
  technology,
}: {
  technology: Technology;
}) {
  return (
    <li
      className={cn(
        "group/technology flex min-w-0 items-center gap-3",
        "rounded-xl border border-border/70 bg-background p-3",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:border-brand/35",
        "hover:bg-card hover:shadow-md",
      )}
    >
      <TechnologyLogo technology={technology} />

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">
          {technology.name}
        </span>

        <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
          {technology.description}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "shrink-0 text-sm text-brand opacity-0",
          "transition-all duration-300",
          "group-hover/technology:translate-x-0.5",
          "group-hover/technology:opacity-100",
        )}
      >
        ↗
      </span>
    </li>
  );
}

/* =====================================================
   TECHNOLOGY GROUP CARD
===================================================== */

function TechnologyGroupCard({
  group,
  index,
}: {
  group: TechnologyGroup;
  index: number;
}) {
  const Icon = group.Icon;

  return (
    <Reveal
      delay={index * 65}
      className={cn(
        "group relative overflow-hidden",
        "rounded-2xl border border-border/80 bg-card",
        "p-5 shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:border-brand/30",
        "hover:shadow-lift sm:p-6",
        group.span,
      )}
    >
      {/* Subtle burgundy ambient accent */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-brand/5.5 blur-3xl transition-opacity duration-500 group-hover:bg-brand/10"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-brand">
              {group.number} / TECH CATEGORY
            </p>

            <h3 className="mt-2 font-sans text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {group.title}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              {group.description}
            </p>
          </div>

          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center",
              "rounded-2xl border border-brand/15 bg-brand-soft text-brand",
              "transition-all duration-300",
              "group-hover:rotate-[-5deg] group-hover:bg-brand",
              "group-hover:text-primary-foreground",
            )}
          >
            <Icon className="size-6" />
          </span>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {group.technologies.map((technology) => (
            <TechnologyCard
              key={technology.name}
              technology={technology}
            />
          ))}
        </ul>

        {group.capabilities && group.capabilities.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4">
            {group.capabilities.map((capability) => (
              <span
                key={capability}
                className={cn(
                  "rounded-full border border-border bg-background",
                  "px-3 py-1.5 text-[11px] font-medium",
                  "text-muted-foreground transition-colors",
                  "hover:border-brand/30 hover:text-brand",
                )}
              >
                {capability}
              </span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

/* =====================================================
   MAIN ENGINEERING SECTIONS
===================================================== */

export function EngineeringSections({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-20",
        "sm:gap-24 lg:gap-32",
        className,
      )}
    >
      {/* =========================================
          ENGINEERING PRINCIPLES
      ========================================== */}

      <section aria-labelledby="principles-title">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Engineering Philosophy</p>

          <h2
            id="principles-title"
            className="section-title mt-3 text-balance text-foreground"
          >
            Good Engineering Goes Beyond{" "}
            <span className="text-brand">Writing Code.</span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ title, text, Icon }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 80}
              className={cn(
                "group rounded-2xl border border-border bg-card p-6 shadow-sm",
                "transition-all duration-300",
                "hover:-translate-y-1 hover:border-brand/40",
                "hover:shadow-lift",
              )}
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center",
                  "rounded-xl bg-brand-soft text-brand",
                  "transition-colors duration-300",
                  "group-hover:bg-brand",
                  "group-hover:text-primary-foreground",
                )}
              >
                <Icon className="size-6" />
              </span>

              <h3 className="mt-5 font-sans text-base font-semibold text-foreground">
                {title}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {text}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* =========================================
          TECHNOLOGY STACK
      ========================================== */}

      <section aria-labelledby="stack-title">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Technology & Engineering</p>

          <h2
            id="stack-title"
            className="section-title mt-3 text-balance text-foreground"
          >
            The Stack Behind{" "}
            <span className="text-brand">The Products.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            From frontend experiences and backend architecture to cloud
            infrastructure, mobile applications, and connected product
            services — the technologies I use to bring digital products to
            life.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {[
            "Frontend",
            "Backend",
            "Databases",
            "Mobile",
            "Cloud & DevOps",
            "Integrations",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {STACK.map((group, index) => (
            <TechnologyGroupCard
              key={group.id}
              group={group}
              index={index}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">
          A selection of technologies, frameworks, platforms, and services
          used across my engineering and product development work.
        </p>
      </section>

      {/* =========================================
          DEVELOPMENT PROCESS & INTERESTS
      ========================================== */}

      <section className="grid gap-4 lg:grid-cols-2">
        <Reveal
          direction="left"
          className={cn(card, "p-6 sm:p-8")}
        >
          <p className="eyebrow">My Approach</p>

          <h2 className={cn(subHeading, "mt-3")}>
            From Concept to Creation
          </h2>

          <ol className="mt-7">
            {STEPS.map(({ title, text }, index) => (
              <li
                key={title}
                className="relative flex gap-4 pb-7 last:pb-0"
              >
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-4.5 top-9 w-px bg-brand/30"
                  />
                )}

                <span
                  className={cn(
                    "relative z-10 flex size-9 shrink-0 items-center justify-center",
                    "rounded-full bg-brand text-sm font-semibold",
                    "text-primary-foreground shadow-sm",
                  )}
                >
                  {index + 1}
                </span>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal
          direction="right"
          delay={120}
          className={cn(card, "flex flex-col p-6 sm:p-8")}
        >
          <p className="eyebrow">Beyond Engineering</p>

          <h2 className={cn(subHeading, "mt-3")}>
            Curious About Technology. Interested in the World.
          </h2>

          <ul className="mt-6 grid flex-1 grid-cols-2 gap-3">
            {INTERESTS.map(({ name, Icon }) => (
              <li
                key={name}
                className={cn(
                  "group flex flex-col justify-center gap-3 rounded-xl",
                  "border border-brand/10 bg-brand-soft p-4",
                  "transition-all duration-300",
                  "hover:-translate-y-1 hover:border-brand/30",
                )}
              >
                <Icon className="size-6 text-brand transition-transform duration-300 group-hover:scale-110" />

                <p className="text-sm font-medium leading-snug text-foreground">
                  {name}
                </p>
              </li>
            ))}
          </ul>
        </Reveal> 
      </section>
    </div>
  );
}