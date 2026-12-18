
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";

import { cn } from "@/lib/utils";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  XSocialIcon,
  YoutubeIcon,
} from "@/components/site/general/icons/icons-file";

/**
 * Footer — Talha Tabish
 *
 * Layout contract:
 *   - No horizontal padding or page background at the top level.
 *   - Container already provides both.
 *   - Only vertical spacing on the footer itself.
 *   - Server component; no client-side JavaScript required.
 *
 * Sections:
 *   1. CTA
 *   2. Brand, Explore, Selected Projects, Let's Connect
 *   3. Follow My Journey
 *   4. Legal Links
 *   5. Copyright / Bottom Bar
 */

const EMAIL = "contact@eneena.com";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Keep only the two selected projects.
 * ENEENA uses its official publication tagline.
 */
const PROJECT_LINKS = [
  {
    label: "PDFBerri",
    description: "Online PDF Tools & Productivity",
    href: "/projects/pdfberri",
  },
  {
    label: "ENEENA",
    description: "Independent Journalism, Global Perspectives",
    href: "/projects/eneena",
  },
] as const;

/**
 * Replace placeholder social URLs with your actual profiles
 * before publishing the website.
 */
const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: LinkedinIcon },
  { label: "GitHub", href: "https://github.com/", Icon: GithubIcon },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "X", href: "https://x.com/", Icon: XSocialIcon },
  { label: "YouTube", href: "https://www.youtube.com/", Icon: YoutubeIcon },
] as const;

const CONNECT_LINKS = SOCIAL_LINKS.slice(0, 4);

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

async function CopyrightYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-sans text-xl font-semibold leading-tight tracking-tight text-foreground">
      {children}
    </h3>
  );
}

function ChevronLinkList({
  links,
  label,
}: {
  links: ReadonlyArray<{ label: string; href: string }>;
  label: string;
}) {
  return (
    <nav aria-label={label} className="mt-5">
      <ul className="flex flex-col gap-3">
        {links.map(({ label: text, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="group inline-flex items-center gap-2.5 text-base text-foreground transition-colors duration-200 hover:text-brand"
            >
              {text}
              <ChevronRightIcon className="size-4 text-brand transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ProjectLinkList() {
  return (
    <nav aria-label="Selected projects" className="mt-5">
      <ul className="flex flex-col gap-5">
        {PROJECT_LINKS.map(({ label, description, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="group inline-flex flex-col gap-1"
            >
              <span className="inline-flex items-center gap-2 text-base font-medium text-foreground transition-colors duration-200 group-hover:text-brand">
                {label}
                <ChevronRightIcon className="size-4 text-brand transition-transform duration-200 group-hover:translate-x-1" />
              </span>

              <span className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      id="footer"
      className={cn("relative w-full pb-6 pt-14 sm:pt-16", className)}
    >
      {/* ============================================================
          1. CTA BLOCK
          ============================================================ */}

      <section aria-labelledby="footer-cta-title" className="text-center">
        <div className="mx-auto flex max-w-5xl items-center gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-border"
          />

          <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-brand sm:text-sm">
            Let&rsquo;s build something meaningful
          </p>

          <span
            aria-hidden="true"
            className="h-px flex-1 bg-border"
          />
        </div>

        <h2
          id="footer-cta-title"
          className="mx-auto mt-6 max-w-5xl font-sans text-[clamp(2rem,1.2rem+3.6vw,3.6rem)] font-extrabold leading-[1.1] tracking-tight text-foreground"
        >
          Have an Idea? Let&rsquo;s Make It Happen
          <span className="text-brand">.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I&apos;m always open to meaningful conversations, ambitious ideas,
          and opportunities to create something valuable through technology.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-2xl bg-brand px-8 py-4 text-base font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Start a Conversation

            <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/projects"
            className="border-b-2 border-brand pb-0.5 text-base font-medium text-brand transition-opacity duration-200 hover:opacity-70"
          >
            Explore My Work
          </Link>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="mt-12 h-px w-full bg-border sm:mt-14"
      />

      {/* ============================================================
          2. FOUR COLUMNS
          ============================================================ */}

      <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">

        {/* ---------- Brand ---------- */}

        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/"
            aria-label="Talha Tabish — Home"
            className="group -ml-7 inline-block rounded-lg sm:-ml-8"
          >
            <Image
              src="/images/logo-1500x300.webp"
              alt="Talha Tabish"
              width={1500}
              height={300}
              sizes="(min-width: 640px) 320px, 280px"
              className="h-14 w-auto transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:h-16"
            />
          </Link>

          <p className="mt-2 font-sans text-lg font-semibold tracking-tight text-foreground">
            Engineer. Entrepreneur. Creator.
          </p>

          <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground">
            Exploring technology, building digital products, and sharing ideas
            that inspire progress.
          </p>

          <p className="mt-6 flex items-center gap-2.5 text-sm text-foreground/80">
            <MapPinIcon className="size-5 shrink-0 text-brand" />
            Based in Pakistan · Working Worldwide
          </p>
        </div>

        {/* ---------- Explore ---------- */}

        <div>
          <ColumnHeading>Explore</ColumnHeading>

          <ChevronLinkList
            links={EXPLORE_LINKS}
            label="Explore"
          />
        </div>

        {/* ---------- Selected Projects ---------- */}

        <div>
          <ColumnHeading>Selected Projects</ColumnHeading>

          <ProjectLinkList />
        </div>

        {/* ---------- Let's Connect ---------- */}

        <div className="sm:col-span-2 lg:col-span-1">
          <ColumnHeading>Let&rsquo;s Connect</ColumnHeading>

          <a
            href={`mailto:${EMAIL}`}
            className="group mt-5 inline-flex items-center gap-3 text-base font-semibold text-brand transition-opacity duration-200 hover:opacity-75"
          >
            <MailIcon className="size-6 shrink-0" />
            {EMAIL}
          </a>

          <ul className="mt-6 flex flex-col gap-4">
            {CONNECT_LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3.5 text-base text-foreground transition-colors duration-200 hover:text-brand"
                >
                  <Icon className="size-6 shrink-0 text-brand" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ============================================================
          3. FOLLOW MY JOURNEY
          ============================================================ */}

      <div className="flex flex-col gap-5 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-lg font-semibold tracking-tight text-foreground">
          Follow my journey<span className="text-brand">.</span>
        </p>

        <ul className="flex items-center gap-6 sm:gap-7">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex text-brand transition-all duration-200 hover:-translate-y-0.5 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <Icon className="size-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* ============================================================
          4. LEGAL LINKS
          ============================================================ */}

      <nav
        aria-label="Legal information"
        className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border py-5"
      >
        <span className="text-sm font-semibold text-foreground">
          Legal
        </span>

        {LEGAL_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="text-sm text-muted-foreground underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* ============================================================
          5. BOTTOM BAR
          ============================================================ */}

      <div className="grid gap-3 border-t border-border pt-6 text-sm text-foreground/80 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <p>
          &copy; <CopyrightYear /> TALHA TABISH. All rights reserved.
        </p>

        <p className="sm:text-center">
          Designed with purpose. Built with passion.
        </p>

        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-medium text-brand transition-opacity duration-200 hover:opacity-75 sm:justify-self-end"
        >
          Back to top

          <ArrowUpIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
