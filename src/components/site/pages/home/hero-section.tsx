import type { ComponentType, CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/general/motion/reveal";
import {
  ArrowRightIcon,
  BrowserWindowIcon,
  ChipSparkIcon,
  CodeBracketsIcon,
  DocumentTextIcon,
  LightbulbIcon,
  MonitorPhoneIcon,
  PhoneMobileIcon,
  RocketIcon,
  StackIcon,
} from "@/components/site/general/icons/icons-file";

/**
 * HeroSection — Home
 *
 * Layout contract:
 *   - NO horizontal padding and NO page background at the top level.
 *     <Container> already provides both.
 *   - One shared 2-column grid, so the top row and the bottom row line up:
 *       row 1: intro text        | portrait + name card
 *       row 2: "Who I am"        | expertise card
 *   - Server component. The only client code is <Reveal>, a tiny
 *     scroll-reveal helper used for the lower row.
 *   - Padding inside the expertise card is the card's own inner spacing.
 *
 * Motion (keyframes live in globals.css as anim-* classes):
 *   - On load, staggered: eyebrow → headline → paragraph → buttons →
 *     features. The portrait slides in from the right, the name card
 *     pops in last, and the glow slowly breathes.
 *   - Lower row plays when scrolled into view (<Reveal>).
 *   - If the system has animations turned off, a soft fade plays instead.
 *
 * Images:
 *   /public/images/home/hero-portrait-1200x1500.webp  (transparent, 4:5)
 *   /public/images/home/editor.webp                   (photo with background)
 */

type IconComponent = ComponentType<{ className?: string }>;

const FEATURES: ReadonlyArray<{ label: string; Icon: IconComponent }> = [
  { label: "Digital Product Development", Icon: CodeBracketsIcon },
  { label: "Web & Mobile Engineering", Icon: MonitorPhoneIcon },
  { label: "Technology & Innovation", Icon: LightbulbIcon },
];

const EXPERTISE: ReadonlyArray<{ title: string; Icon: IconComponent }> = [
  { title: "Full-Stack Development", Icon: StackIcon },
  { title: "Web Development", Icon: BrowserWindowIcon },
  { title: "Mobile Applications", Icon: PhoneMobileIcon },
  { title: "AI Integration & Automation", Icon: ChipSparkIcon },
  { title: "SaaS & Product Engineering", Icon: RocketIcon },
  { title: "PDF & Document Technology", Icon: DocumentTextIcon },
];

/** Per-element animation delay, read by the anim-* classes */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function HeroSection({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="hero-title"
      className={cn("w-full pb-12 pt-1 sm:pb-16 sm:pt-2 lg:pt-3", className)}
    >
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[1.15fr_1fr] lg:gap-y-0">
        {/* ============================================================
            ROW 1 · LEFT — INTRO (staggered entrance)
            ============================================================ */}
        <div className="lg:self-center lg:pb-10">
          <p
            style={delay(100)}
            className="anim-rise flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand sm:text-xs"
          >
            <span aria-hidden="true" className="h-px w-8 bg-brand/60" />
            Software Engineer · Entrepreneur · Creator
          </p>

          <h1
            id="hero-title"
            style={delay(220)}
            className="anim-rise mt-5 text-[clamp(2.25rem,8.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-foreground lg:text-[clamp(2.1rem,3.3vw,2.7rem)]"
          >
            <span className="block">Building Ideas.</span>
            <span className="block">
              Engineering <span className="text-brand">Possibilities.</span>
            </span>
          </h1>

          <p
            style={delay(360)}
            className="anim-rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I&apos;m{" "}
            <strong className="font-semibold text-foreground">
              Talha Tabish
            </strong>{" "}
            — a software engineer and technology entrepreneur passionate about
            building meaningful digital products, developing modern software
            solutions, and exploring ideas that create real-world value.
          </p>

          <div
            style={delay(500)}
            className="anim-rise mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Explore My Work
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-brand/70 px-6 py-3 text-sm font-semibold text-brand transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Discover My Story
            </Link>
          </div>

          {/* Feature row (dividers are separate elements, so no padding) */}
          <ul
            style={delay(640)}
            className="anim-rise mt-10 flex max-w-xl flex-col gap-5 sm:flex-row sm:items-center"
          >
            {FEATURES.map(({ label, Icon }, i) => (
              <li key={label} className="contents">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-9 w-px shrink-0 bg-border sm:block"
                  />
                )}
                <div className="group flex items-center gap-3">
                  <Icon className="size-7 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
                  <span className="max-w-34 text-sm font-medium leading-snug text-foreground/90">
                    {label}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ============================================================
            ROW 1 · RIGHT — PORTRAIT + NAME CARD
            ============================================================ */}
        <div className="relative isolate mx-auto w-full max-w-sm self-end sm:max-w-md lg:ml-auto lg:mr-0 lg:max-w-136">
          {/* Soft brand glow behind the head (slow "breathing") */}
          <div
            aria-hidden="true"
            className="anim-breathe absolute inset-x-[10%] bottom-0 top-[10%] -z-10 rounded-[50%] bg-brand/10 blur-3xl"
          />

          {/* Portrait: fades and slides in from the right */}
          <div style={delay(250)} className="anim-slide-right">
            <Image
              src="/images/home/hero-portrait-1200x1500.webp"
              alt="Portrait of Talha Tabish"
              width={1200}
              height={1500}
              priority
              sizes="(min-width: 1024px) 544px, (min-width: 640px) 448px, 384px"
              className="h-auto w-full mask-[linear-gradient(to_bottom,black_86%,transparent)] lg:mask-none"
            />
          </div>

          {/* Name card: pops in last, after the portrait has settled */}
          <div
            style={delay(1000)}
            className="anim-pop absolute bottom-6 right-2 w-44 rounded-xl border border-border/70 bg-background/90 p-3.5 shadow-lg backdrop-blur-sm sm:right-0 lg:-right-4 lg:bottom-auto lg:top-[38%]"
          >
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-foreground">
              Talha Tabish
            </p>
            <span
              aria-hidden="true"
              className="mt-2 block h-0.5 w-6 rounded-full bg-brand"
            />
            <p className="mt-2 text-xs leading-snug text-muted-foreground">
              Creating across technology and ideas.
            </p>
          </div>
        </div>

        {/* ============================================================
            ROW 2 · LEFT — WHO I AM (reveals on scroll)
            ============================================================ */}
        <Reveal
          direction="left"
          className="flex items-start gap-5 sm:gap-6 lg:pt-10"
        >
          <div className="group relative aspect-4/5 w-28 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-border sm:w-36">
            <Image
              src="/images/home/editor.webp"
              alt="Talha Tabish working"
              fill
              sizes="(min-width: 640px) 144px, 112px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="min-w-0">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand sm:text-xs">
              Who I am
            </p>

            <h2 className="mt-2 text-[clamp(1.35rem,1rem+1.2vw,1.85rem)] font-bold leading-tight tracking-tight text-foreground">
              Technology Is My Craft.{" "}
              <span className="text-brand">Building Is My Passion.</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m passionate about creating technology that solves real
              problems. My work spans software development, product
              engineering, entrepreneurship, and more.
            </p>

            <Link
              href="/about"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-opacity duration-200 hover:opacity-75"
            >
              More About Me
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* ============================================================
            ROW 2 · RIGHT — EXPERTISE CARD (reveals on scroll, a beat later)
            ============================================================ */}
        <Reveal
          direction="right"
          delay={150}
          className="rounded-2xl border border-border bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:p-6"
        >
          <h2 className="font-sans text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl">
            Expertise That Turns Ideas Into Products.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            From the first concept to a working digital product, I focus on
            building practical, scalable, and thoughtful engineering solutions.
          </p>

          {/* gap-px + bg-border draws the grid lines between the cells */}
          <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {EXPERTISE.map(({ title, Icon }, i) => (
              <li
                key={title}
                className="group flex min-h-28 flex-col items-start gap-3 bg-card p-4 transition-colors duration-200 hover:bg-brand-soft"
              >
                <Icon className="size-6 text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
                <p className="text-[0.8rem] font-medium leading-snug text-foreground">
                  <span className="font-semibold text-brand">
                    {String(i + 1).padStart(2, "0")}.
                  </span>{" "}
                  {title}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}