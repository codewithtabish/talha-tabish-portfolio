import type { ComponentType } from "react";

import { Reveal } from "@/components/site/general/motion/reveal";
import { ChartGrowthIcon, ChipIcon, CodeBracketsIcon, UsersIcon } from "./contact-icons";


type Item = {
  number: string;
  title: string;
  text: string;
  Icon: ComponentType<{ className?: string }>;
};

const ITEMS: Item[] = [
  {
    number: "01.",
    title: "Build",
    text: "Turning ideas into thoughtfully engineered web and mobile applications.",
    Icon: CodeBracketsIcon,
  },
  {
    number: "02.",
    title: "Innovate",
    text: "Exploring practical AI solutions and intelligent digital experiences.",
    Icon: ChipIcon,
  },
  {
    number: "03.",
    title: "Improve",
    text: "Improving existing products, systems, and user experiences.",
    Icon: ChartGrowthIcon,
  },
  {
    number: "04.",
    title: "Connect",
    text: "Sharing ideas, discussing technology, and exploring opportunities to collaborate.",
    Icon: UsersIcon,
  },
];

export function ContactExplore() {
  return (
    <section
      aria-labelledby="contact-explore-title"
      className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:items-center lg:gap-10"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          What we can explore
        </span>
        <h2
          id="contact-explore-title"
          className="mt-4 text-balance font-serif text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl"
        >
          Good projects begin with the right{" "}
          <em className="italic text-brand">conversation.</em>
        </h2>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ITEMS.map(({ number, title, text, Icon }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={i * 80}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                {number}
              </span>
              <Icon className="size-6 text-brand" />
            </div>
            <h3 className="mt-4 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {text}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}