import type { ComponentType } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/general/motion/reveal";
import {
  BrowserWindowIcon,
  ChartDashboardIcon,
  ChipSparkIcon,
  CloudSaasIcon,
  DocumentTextIcon,
  GlobeWebIcon,
  PhoneMobileIcon,
  ShoppingCartIcon,
  StackIcon,
} from "@/components/site/general/icons/icons-file";

/**
 * ServicesSection — Home
 *
 * Layout contract:
 *   - NO horizontal padding and NO page background at the top level.
 *     <Container> already provides both.
 *   - Vertical spacing between sections comes from <HomePage>, so this
 *     section adds no outer margin or padding.
 *   - Server component. The only client code is <Reveal>, used for the
 *     scroll-in animation.
 *   - Padding inside each card is the card's own inner spacing.
 *
 * Motion: the heading block fades up first, then the cards follow one
 * by one (a short stagger). Users who turn animations off in their
 * system settings see a soft fade instead.
 */

type IconComponent = ComponentType<{ className?: string }>;

const SERVICES: ReadonlyArray<{
  title: string;
  description: string;
  Icon: IconComponent;
}> = [
  {
    title: "Custom Website Development",
    description: "Modern, fast and scalable websites.",
    Icon: GlobeWebIcon,
  },
  {
    title: "Full-Stack Web Applications",
    description: "Powerful web applications.",
    Icon: StackIcon,
  },
  {
    title: "Mobile App Development",
    description: "iOS and Android applications.",
    Icon: PhoneMobileIcon,
  },
  {
    title: "SaaS & MVP Development",
    description: "Launch and scale your idea.",
    Icon: CloudSaasIcon,
  },
  {
    title: "AI Integration & Automation",
    description: "Smart solutions with AI.",
    Icon: ChipSparkIcon,
  },
  {
    title: "E-commerce & Marketplaces",
    description: "Build and grow your marketplace.",
    Icon: ShoppingCartIcon,
  },
  {
    title: "Business Software & Dashboards",
    description: "Streamline your business.",
    Icon: ChartDashboardIcon,
  },
  {
    title: "PDF & Document Solutions",
    description: "Work with documents smarter.",
    Icon: DocumentTextIcon,
  },
];

export function ServicesSection({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="services-title"
      className={cn("w-full", className)}
    >
      {/* ============================================================
          HEADING BLOCK
          ============================================================ */}
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow flex items-center justify-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-brand/40 sm:w-14" />
          Our Services
          <span aria-hidden="true" className="h-px w-10 bg-brand/40 sm:w-14" />
        </p>

        <h2
          id="services-title"
          className="section-title mt-4 text-foreground"
        >
          Digital Solutions, Built Around Your Vision.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          From websites to mobile apps, AI tools to business software — I build
          solutions that help you achieve more.
        </p>
      </Reveal>

      {/* ============================================================
          SERVICE CARDS (4 × 2 on desktop)
          ============================================================ */}
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:mt-12">
        {SERVICES.map(({ title, description, Icon }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={120 + i * 70}
            className="group flex items-start gap-3.5 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift sm:p-5"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-primary-foreground">
              <Icon className="size-6" />
            </span>

            <div className="min-w-0">
              <h3 className="font-sans text-sm font-semibold leading-snug tracking-normal text-foreground">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}