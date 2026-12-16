import Image from "next/image";
import { CodeBracketsIcon, SettingsIcon, StackIcon } from "../../general/icons/icons-file";


const FOCUS_AREAS = [
  { label: "Product Development", Icon: CodeBracketsIcon },
  { label: "Software Engineering", Icon: SettingsIcon },
  { label: "Independent Projects", Icon: StackIcon },
] as const;

export function ProjectsHero() {
  return (
    <section
      aria-labelledby="projects-hero-title"
      className="relative isolate overflow-hidden"
    >
      <div className="relative z-10 py-10 sm:py-14 lg:max-w-[56%] lg:py-24">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy-800">
          <span aria-hidden="true" className="h-px w-10 bg-burgundy-700" />
          My Work · Selected Projects
        </p>

        <h1
          id="projects-hero-title"
          className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl"
        >
          Building{" "}
          <span className="text-burgundy-700">Digital Products</span> That
          Solve <span className="text-burgundy-700">Real Problems.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg">
          A collection of ideas I&apos;ve transformed into digital experiences
          — from software applications and intelligent tools to platforms
          designed to solve meaningful problems.
        </p>

        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {FOCUS_AREAS.map(({ label, Icon }, i) => (
            <li
              key={label}
              className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-800 ${
                i > 0 ? "sm:border-l sm:border-burgundy-200 sm:pl-6" : ""
              }`}
            >
              <Icon className="size-4 text-burgundy-700" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* Hero visual: stacked below text on mobile, bleeds in from the right on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative aspect-5/4 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%] lg:mask-[linear-gradient(to_right,transparent_0%,#000_32%)]"
      >
        <Image
          src="/images/projects/project_hero.webp"
          alt=""
          fill
          priority
          quality={85}
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="object-cover object-center lg:object-right"
        />
      </div>
    </section>
  );
}