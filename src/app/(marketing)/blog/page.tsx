import type { Metadata } from "next";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/general/motion/reveal";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  BrainIcon,
  CalendarIcon,
  ChevronRightIcon,
  ChipSparkIcon,
  ClockIcon,
  CodeBracketsIcon,
  GlobeIcon,
  RocketIcon,
  UserIcon,
} from "@/components/site/general/icons/icons-file";
import { getPublishedBlogs } from "@/actions/blogs/get-blogs";

/**
 * Blog page
 *
 * Layout contract:
 *   - NO horizontal padding and NO page background at the top level.
 *     <Container> already provides both.
 *   - Server component. The only client code is <Reveal>.
 *   - Theme tokens only (brand, foreground, muted-foreground, border, card).
 *   - Newsletter box is UI only for now: no redirect, no API call.
 *
 * Images:
 *   /public/images/home/hero-portrait-1200x1500.webp  (hero, transparent 4:5)
 *   /public/images/home/editor.webp                   (author block)
 *
 * Optional field: `category`. Add `category: true` to BLOG_PREVIEW_SELECT
 * (use your real field name) to show a category pill on each card.
 */

export const metadata: Metadata = {
  title: "Blog | Talha Tabish",
  description:
    "Thoughts, ideas, and perspectives on technology, entrepreneurship, artificial intelligence, and creativity.",
};

type IconComponent = ComponentType<{ className?: string }>;

type BlogItem = Awaited<ReturnType<typeof getPublishedBlogs>>[number] & {
  category?: string | null;
};

const BASE_PATH = "/blog";

const SUBJECTS: ReadonlyArray<{ title: string; Icon: IconComponent }> = [
  { title: "Technology & Innovation", Icon: ChipSparkIcon },
  { title: "Software Engineering", Icon: CodeBracketsIcon },
  { title: "Artificial Intelligence", Icon: BrainIcon },
  { title: "Entrepreneurship & Business", Icon: RocketIcon },
  { title: "Personal Perspectives", Icon: UserIcon },
  { title: "Media & Global Affairs", Icon: GlobeIcon },
];

/** Per-element animation delay, read by the anim-* classes */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatDate(date: Date | string | null | undefined) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

const getDate = (blog: BlogItem) => blog.publishedAt ?? blog.createdAt;

const readTime = (blog: BlogItem) =>
  blog.readingTime ? `${blog.readingTime} min read` : null;

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function Eyebrow({
  children,
  withLine = false,
  className,
  style,
}: {
  children: ReactNode;
  withLine?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      style={style}
      className={cn(
        "flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand sm:text-xs",
        className,
      )}
    >
      {children}
      {withLine && (
        <span aria-hidden="true" className="h-px w-8 bg-brand/50 sm:w-12" />
      )}
    </p>
  );
}

function Meta({ blog }: { blog: BlogItem }) {
  const time = readTime(blog);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <CalendarIcon className="size-3.5 shrink-0 text-brand" />
        {formatDate(getDate(blog))}
      </span>
      {time && (
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="size-3.5 shrink-0 text-brand" />
          {time}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Blog card — large image on top, whole card is clickable             */
/* ------------------------------------------------------------------ */

function BlogCard({ blog }: { blog: BlogItem }) {
  const href = `${BASE_PATH}/${blog.slug}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-16/10 w-full overflow-hidden">
        {blog.bannerImage && (
          <Image
            src={blog.bannerImage}
            alt={blog.bannerImageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}

        {blog.category && (
          <span className="absolute left-3 top-3 rounded-md border border-border/70 bg-background/90 px-2.5 py-1 text-[0.68rem] font-semibold text-brand shadow-sm backdrop-blur-sm">
            {blog.category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:gap-3 sm:p-5">
        <h3 className="wrap-break-word font-serif text-lg font-bold leading-snug tracking-tight text-foreground">
          <Link
            href={href}
            className="transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {blog.title}
          </Link>
        </h3>

        {blog.shortDescription && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {blog.shortDescription}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-3.5 sm:pt-4">
          <Meta blog={blog} />
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            Read Article
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function BlogPage() {
  const blogs = (await getPublishedBlogs()) as BlogItem[];

  const featured = blogs.find((b) => b.featured) ?? blogs[0];
  const latest = blogs.slice(0, 6);

  const selectedReading = [...blogs]
    .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
    .slice(0, 3);

  return (
    <div className="flex w-full min-w-0 flex-col gap-14 pb-14 sm:gap-20 sm:pb-20">
      {/* ============================================================
          HERO
          ============================================================ */}
      <section
        aria-labelledby="blog-title"
        className="grid items-end gap-x-8 gap-y-10 pt-1 sm:pt-2 lg:grid-cols-[1.15fr_1fr] lg:pt-3"
      >
        <div className="min-w-0 lg:pb-10">
          <Eyebrow withLine style={delay(100)} className="anim-rise">
            Ideas · Knowledge · Perspectives
          </Eyebrow>

          <h1
            id="blog-title"
            style={delay(220)}
            className="anim-rise mt-5 wrap-break-word font-serif text-[clamp(2rem,8vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-foreground"
          >
            Thoughts, ideas, and{" "}
            <span className="text-brand">perspectives</span> worth exploring.
          </h1>

          <p
            style={delay(360)}
            className="anim-rise mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg"
          >
            A collection of my thoughts, experiences, technical explorations,
            and observations about technology, entrepreneurship, artificial
            intelligence, creativity, and the world around us.
          </p>

          <p
            style={delay(460)}
            className="anim-rise mt-5 border-l-2 border-brand pl-3 font-serif text-base italic text-foreground/80 sm:mt-6"
          >
            Written by Talha Tabish. Shared with curiosity.
          </p>

          <div
            style={delay(560)}
            className="anim-rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-8"
          >
            <Link
              href="#latest"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Explore the Blog
              <ArrowDownIcon className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </Link>

            <Link
              href={BASE_PATH}
              className="group inline-flex items-center gap-2 border-b border-brand pb-0.5 text-sm font-semibold text-brand transition-opacity hover:opacity-75"
            >
              Browse All Articles
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-72 self-end sm:max-w-sm lg:ml-auto lg:mr-0 lg:max-w-md">
          <div
            aria-hidden="true"
            className="anim-breathe absolute inset-x-[10%] bottom-0 top-[10%] -z-10 rounded-[50%] bg-brand/10 blur-3xl"
          />
          <div style={delay(250)} className="anim-slide-right">
            <Image
              src="/images/home/hero-portrait-1200x1500.webp"
              alt="Portrait of Talha Tabish"
              width={1200}
              height={1500}
              priority
              sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 288px"
              className="h-auto w-full mask-[linear-gradient(to_bottom,black_86%,transparent)] lg:mask-none"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          EDITOR'S PICK
          ============================================================ */}
      {featured && (
        <Reveal direction="up">
          <article className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
            <Link
              href={`${BASE_PATH}/${featured.slug}`}
              className="group relative block aspect-16/10 overflow-hidden rounded-2xl shadow-md ring-1 ring-border"
            >
              {featured.bannerImage && (
                <Image
                  src={featured.bannerImage}
                  alt={featured.bannerImageAlt ?? featured.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
            </Link>

            <div className="flex min-w-0 flex-col items-start gap-3.5 sm:gap-4">
              <span className="rounded-md bg-brand px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                Editor&apos;s Pick
              </span>
              <h2 className="wrap-break-word font-serif text-[clamp(1.5rem,1.1rem+1.8vw,2.5rem)] font-bold leading-tight tracking-tight text-foreground">
                {featured.title}
              </h2>
              {featured.shortDescription && (
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  {featured.shortDescription}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarIcon className="size-3.5 shrink-0 text-brand" />
                  {formatDate(getDate(featured))}
                </span>
                {readTime(featured) && (
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon className="size-3.5 shrink-0 text-brand" />
                    {readTime(featured)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <UserIcon className="size-3.5 shrink-0 text-brand" />
                  Talha Tabish
                </span>
              </div>
              <Link
                href={`${BASE_PATH}/${featured.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                Read Article
                <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </Reveal>
      )}

      {/* ============================================================
          LATEST WRITING
          ============================================================ */}
      <section
        id="latest"
        aria-labelledby="latest-title"
        className="scroll-mt-24"
      >
        <Eyebrow withLine>The Latest Writing</Eyebrow>
        <h2
          id="latest-title"
          className="mt-2 font-serif text-[clamp(1.4rem,1.1rem+1.2vw,1.875rem)] font-bold leading-tight tracking-tight text-foreground"
        >
          Ideas in progress. Perspectives in writing.
        </h2>

        {latest.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {latest.map((blog, i) => (
              <Reveal
                key={blog.id}
                direction="up"
                delay={(i % 3) * 100}
                className="h-full"
              >
                <BlogCard blog={blog} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center sm:mt-8 sm:p-10">
            <p className="font-serif text-lg font-semibold text-foreground">
              No articles yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              New writing is on the way. Please check back soon.
            </p>
          </div>
        )}
      </section>

      {/* ============================================================
          AREAS I WRITE ABOUT
          ============================================================ */}
      <section aria-labelledby="areas-title">
        <Eyebrow>Areas I Write About</Eyebrow>
        <h2
          id="areas-title"
          className="mt-2 font-serif text-[clamp(1.4rem,1.1rem+1.2vw,1.875rem)] font-bold leading-tight tracking-tight text-foreground"
        >
          Different subjects. One curious mind.
        </h2>

        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0">
          {SUBJECTS.map(({ title, Icon }, i) => (
            <li
              key={title}
              className={cn(
                "group flex flex-col items-center gap-3 px-2 text-center",
                i > 0 && "lg:border-l lg:border-border",
              )}
            >
              <Icon className="size-7 text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
              <span className="font-serif text-sm font-semibold leading-snug text-foreground">
                {title}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ============================================================
          ABOUT + SELECTED READING
          ============================================================ */}
      <section
        aria-label="About the author and selected reading"
        className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12"
      >
        <Reveal
          direction="left"
          className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-6"
        >
          <div className="relative mx-auto aspect-4/5 w-full max-w-60 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-border sm:mx-0 sm:w-52 md:w-56">
            <Image
              src="/images/home/editor.webp"
              alt="Talha Tabish"
              fill
              sizes="(min-width: 640px) 224px, 240px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <Eyebrow>Behind the Words</Eyebrow>
            <h2 className="mt-2 font-serif text-[clamp(1.4rem,1.1rem+1.2vw,1.875rem)] font-bold leading-tight tracking-tight text-foreground">
              A little about the person writing here.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m a software engineer and technology entrepreneur
              interested in the ideas shaping our digital future. Through this
              blog, I share what I learn, what I build, what I question, and
              the perspectives I develop along the way.
            </p>
            <Link
              href="/about"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              More About Me
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal
          direction="right"
          delay={150}
          className="min-w-0 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          <Eyebrow>Worth Your Time</Eyebrow>
          <h2 className="mt-2 font-serif text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Selected Reading
          </h2>

          <ul className="mt-4 divide-y divide-border">
            {selectedReading.map((blog) => (
              <li key={blog.id}>
                <Link
                  href={`${BASE_PATH}/${blog.slug}`}
                  className="group flex items-center gap-3 py-3"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md ring-1 ring-border">
                    {blog.bannerImage && (
                      <Image
                        src={blog.bannerImage}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-brand">
                      {blog.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatDate(getDate(blog))}
                      {readTime(blog) ? ` · ${readTime(blog)}` : ""}
                    </p>
                  </div>
                  <ChevronRightIcon className="size-4 shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ============================================================
          NEWSLETTER (UI only: no redirect, no API call)
          ============================================================ */}
      <Reveal direction="up">
        <section
          aria-labelledby="newsletter-title"
          className="grid items-center gap-6 border-t border-border pt-8 sm:pt-10 lg:grid-cols-2 lg:gap-12"
        >
          <div className="min-w-0">
            <Eyebrow>Occasional Notes</Eyebrow>
            <h2
              id="newsletter-title"
              className="mt-2 font-serif text-[clamp(1.4rem,1.1rem+1.2vw,1.875rem)] font-bold leading-tight tracking-tight text-foreground"
            >
              Good ideas deserve to be shared.
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Stay connected with new articles, useful insights, and occasional
              thoughts.
            </p>
          </div>

          <div className="min-w-0">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address..."
                className="h-11 min-w-0 flex-1 rounded-full border border-border bg-card px-5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              />
              <button
                type="button"
                className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-brand-dark hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Subscribe
                <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              No spam. Just meaningful content.
            </p>
          </div>
        </section>
      </Reveal>

    </div>
  );
}