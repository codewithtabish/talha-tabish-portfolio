import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { prepareArticle, type TocItem } from "@/lib/blogs/prepare-article";
import type { getPublishedBlogBySlug, getRelatedBlogs } from "@/actions/blogs/get-blog";
import { ArrowRightIcon, CalendarIcon, ClockIcon } from "@/components/site/general/icons/icons-file";
import { ShareButtons } from "./share-buttons";
import { ArticleContent } from "../../pages/blogs/article-content";
import { SHIMMER_16_9, SHIMMER_4_3 } from "@/lib/image-shimmer";

/**
 * BlogPost — /blog/[slug]
 *
 *   - Editorial layout: breadcrumb, serif title, meta row with share,
 *     banner, article with drop cap, sticky sidebar (TOC + related),
 *     author box. BlogPosting JSON-LD for Google.
 *   - Server component. Only <ShareButtons> runs on the client.
 *   - NO horizontal padding at the top level. <Container> provides it.
 */

type Blog = NonNullable<Awaited<ReturnType<typeof getPublishedBlogBySlug>>>;
type RelatedBlog = Awaited<ReturnType<typeof getRelatedBlogs>>[number];

const AUTHOR = {
  name: "Talha Tabish",
  image: "/images/home/editor.webp",
  bio: "Software engineer and technology entrepreneur writing about building products, engineering and ideas that create real-world value.",
  href: "/about",
};

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });

/* ------------------------------------------------------------------ */

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className="space-y-3.5">
      {items.map((item, i) => (
        <li key={item.id} className="flex gap-3">
          <span className="w-5 shrink-0 font-serif text-brand">{i + 1}.</span>
          <a
            href={`#${item.id}`}
            className="font-serif leading-snug text-foreground/85 transition-colors duration-200 hover:text-brand"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function SidebarTitle({ children, brand = false }: { children: string; brand?: boolean }) {
  return (
    <div>
      <h2 className={cn("font-serif text-xl font-bold leading-tight", brand ? "text-brand" : "text-foreground")}>
        {children}
      </h2>
      <span aria-hidden="true" className="mt-3 block h-px w-full bg-brand/40" />
    </div>
  );
}

function RelatedArticles({ blogs }: { blogs: RelatedBlog[] }) {
  if (!blogs.length) return null;

  return (
    <section aria-label="Related articles" className="rounded-2xl border border-border bg-card p-6">
      <SidebarTitle>Related Articles</SidebarTitle>
      <ul className="mt-2 divide-y divide-border">
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blog/${blog.slug}`} className="group flex gap-4 py-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={blog.bannerImage}
                  alt={blog.bannerImageAlt || blog.title}
                  fill
                  quality={70}
                  placeholder={SHIMMER_4_3}
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand">
                  {blog.readingTime} min read
                </p>
                <h3 className="mt-1 line-clamp-2 font-serif text-[0.95rem] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand">
                  {blog.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{formatDate(blog.publishedAt ?? blog.createdAt)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AuthorCard() {
  return (
    <aside
      aria-label="About the author"
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center"
    >
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-border">
        <Image src={AUTHOR.image} alt={AUTHOR.name} fill sizes="80px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="font-serif text-lg font-bold text-foreground">{AUTHOR.name}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{AUTHOR.bio}</p>
        <Link
          href={AUTHOR.href}
          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
        >
          More about me
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */

export function BlogPost({ blog, related, url }: { blog: Blog; related: RelatedBlog[]; url: string }) {
  const article = prepareArticle(blog.content);
  const date = blog.publishedAt ?? blog.createdAt;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.shortDescription ?? undefined,
    image: [blog.bannerImage],
    datePublished: date.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    author: { "@type": "Person", name: AUTHOR.name },
    mainEntityOfPage: url || undefined,
  };

  return (
    <article className="w-full pt-2 sm:pt-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm">
        <ol className="flex min-w-0 items-center gap-2 text-muted-foreground">
          <li>
            <Link href="/" className="text-brand hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="text-brand hover:underline">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="min-w-0 truncate text-foreground/80">
            {blog.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mx-auto mt-8 max-w-4xl sm:mt-10 lg:mt-12">
        <span className="inline-block rounded-sm bg-brand-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
          Blog
        </span>

        <h1 className="mt-4 text-balance font-serif text-[clamp(2rem,1.2rem+3.2vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-foreground">
          {blog.title}
        </h1>

        {blog.shortDescription && (
          <p className="mt-5 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {blog.shortDescription}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <Link href={AUTHOR.href} className="group flex items-center gap-3">
              <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-border">
                <Image src={AUTHOR.image} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="font-semibold text-foreground group-hover:text-brand">By {AUTHOR.name}</span>
            </Link>
            <span aria-hidden="true" className="hidden h-5 w-px bg-border sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="size-4" />
              <time dateTime={date.toISOString()}>{formatDate(date)}</time>
            </span>
            <span aria-hidden="true" className="hidden h-5 w-px bg-border sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="size-4" />
              {blog.readingTime} min read
            </span>
          </div>

          <ShareButtons url={url} title={blog.title} />
        </div>
      </header>

      <hr className="mt-8 border-border" />

      {/* Body + sidebar */}
      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_18.5rem] xl:gap-14">
        <div className="min-w-0">
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
              <Image
                src={blog.bannerImage}
                alt={blog.bannerImageAlt || blog.title}
                fill
                preload
                quality={75}
                placeholder={SHIMMER_16_9}
                sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            {blog.bannerImageAlt && (
              <figcaption className="mt-3 font-serif text-sm italic text-muted-foreground">
                {blog.bannerImageAlt}
              </figcaption>
            )}
          </figure>

          {article.toc.length > 1 && (
            <details className="group mt-8 rounded-2xl border border-border bg-brand-soft/40 p-5 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg font-bold text-brand [&::-webkit-details-marker]:hidden">
                Table of Contents
                <ArrowRightIcon className="size-4 rotate-90 transition-transform duration-200 group-open:-rotate-90" />
              </summary>
              <div className="mt-4">
                <TocList items={article.toc} />
              </div>
            </details>
          )}

          <ArticleContent blocks={article.blocks} className="mt-10" />

          <div className="mt-14">
            <AuthorCard />
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {article.toc.length > 1 && (
            <nav aria-label="Table of contents" className="hidden rounded-2xl border border-border bg-brand-soft/40 p-6 lg:block">
              <SidebarTitle brand>Table of Contents</SidebarTitle>
              <div className="mt-5">
                <TocList items={article.toc} />
              </div>
            </nav>
          )}

          <RelatedArticles blogs={related} />
        </aside>
      </div>
    </article>
  );
}