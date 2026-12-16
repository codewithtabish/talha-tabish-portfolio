/* eslint-disable @next/next/no-img-element */
import {
  BracesIcon,
  CardIcon,
  LockIcon,
  SparklesIcon,
} from "./about-icons";

type Tool = {
  name: string;
  /** File name inside /public/icons/tech (Devicon SVG) */
  icon?: string;
  /** Used when Devicon has no icon for the tool */
  Fallback?: (props: { className?: string }) => React.ReactElement;
  /** Near-black icons that need inverting in dark mode */
  mono?: boolean;
};

const GROUPS: { title: string; wide?: boolean; tools: Tool[] }[] = [
  {
    title: "Frontend",
    wide: true,
    tools: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", mono: true },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Backend",
    tools: [
      { name: "Node.js", icon: "nodejs" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Prisma", icon: "prisma", mono: true },
      { name: "REST APIs", Fallback: BracesIcon },
    ],
  },
  {
    title: "Mobile",
    tools: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo", mono: true },
    ],
  },
  {
    title: "Integrations",
    tools: [
      { name: "Authentication", Fallback: LockIcon },
      { name: "Payments", Fallback: CardIcon },
      { name: "AI APIs", Fallback: SparklesIcon },
      { name: "GitHub", icon: "github", mono: true },
    ],
  },
];

export function AboutToolkit() {
  return (
    <section aria-labelledby="toolkit-title">
      <h2
        id="toolkit-title"
        className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
      >
        Technology Is My Creative Toolkit.
      </h2>

      <div className="mt-8 flex flex-wrap gap-4">
        {GROUPS.map((group) => (
          <div
            key={group.title}
            className={`min-w-64 flex-1 rounded-xl border border-border bg-card p-4 shadow-sm ${
              group.wide ? "lg:grow-[1.4]" : ""
            }`}
          >
            <h3 className="text-center text-sm font-semibold text-foreground">{group.title}</h3>

            <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-4">
              {group.tools.map(({ name, icon, Fallback, mono }) => (
                <li key={name} className="flex w-16 flex-col items-center gap-2 text-center">
                  {icon ? (
                    <img
                      src={`/icons/tech/${icon}.svg`}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className={`size-7 ${mono ? "dark:invert" : ""}`}
                    />
                  ) : Fallback ? (
                    <Fallback className="size-7 text-brand" />
                  ) : null}
                  <span className="text-[11px] leading-tight text-muted-foreground">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}