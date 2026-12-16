import Image from "next/image";
import Link from "next/link";
import { ArticlePreviewer } from "@/components/site/general/editor/article-previewer";
import type { getPublishedBlogBySlug, getRelatedBlogs } from "@/actions/blogs/get-blog";
import { LatestArticles } from "./latest-articles";
import { ShareButtons } from "./share-buttons";
import { ReadingProgress } from "./reading-progress";

type Blog = NonNullable<Awaited<ReturnType<typeof getPublishedBlogBySlug>>>;
type Related = Awaited<ReturnType<typeof getRelatedBlogs>>;

type Props = {
  blog: Blog;
  related: Related;
  url: string;
};

const AUTHOR = "Talha Tabish";

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function BlogPost({ blog, related, url }: Props) {
  const date = blog.publishedAt ?? blog.createdAt;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": blog.seo?.schemaType || "Article",
    headline: blog.title,
    description: blog.seo?.metaDescription || blog.shortDescription || undefined,
    image: blog.seo?.ogImage || blog.bannerImage,
    datePublished: date.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    author: { "@type": "Person", name: AUTHOR },
    mainEntityOfPage: url || undefined,
  };

  return (
    <div className="w-full">
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Header: same reading width as the article so everything lines up */}
      <div className="mx-auto w-full max-w-3xl">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-sm">
            <li>
              <Link href="/" className="font-medium text-brand hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="font-medium text-brand hover:underline">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="line-clamp-1 max-w-[55vw] text-foreground sm:max-w-sm">
              {blog.title}
            </li>
          </ol>
        </nav>

        <header className="mt-6 sm:mt-8">
          <h1 className="text-balance text-[clamp(1.875rem,1.4rem+2.2vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-foreground">
            {blog.title}
          </h1>
          {blog.shortDescription && (
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg sm:leading-8">
              {blog.shortDescription}
            </p>
          )}
        </header>

        <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand"
            >
              TT
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{AUTHOR}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <time dateTime={date.toISOString()}>
                  {date.toLocaleDateString("en-US", { dateStyle: "medium" })}
                </time>
                {blog.readingTime ? (
                  <span className="inline-flex items-center gap-1.5 border-l border-border pl-3">
                    <ClockIcon className="size-3.5" />
                    {blog.readingTime} min read
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {url && <ShareButtons url={url} title={blog.title} />}
        </div>
      </div>

      {/* Banner is wider than the text column for a clear visual entry */}
      <div className="mx-auto mt-8 w-full max-w-5xl sm:mt-10">
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-muted shadow-sm sm:rounded-3xl">
          <Image
            src={blog.bannerImage}
            alt={blog.bannerImageAlt || blog.title}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <article className="mx-auto mt-8 w-full min-w-0 max-w-3xl sm:mt-12">
        <ArticlePreviewer content={blog.content as { blocks: unknown[] }} />

        <footer className="mt-12 sm:mt-16">
          {url && (
            <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-base font-semibold text-foreground">Found this useful? Share it.</p>
              <ShareButtons url={url} title={blog.title} showLabel={false} />
            </div>
          )}

          <section
            aria-labelledby="blog-cta-title"
            className="mt-8 flex flex-col gap-5 rounded-2xl bg-brand-soft p-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8"
          >
            <div className="min-w-0">
              <h2 id="blog-cta-title" className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                Have a project in mind?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75 sm:text-base">
                Tell me what you are building and I will get back to you.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Let&apos;s work together
            </Link>
          </section>
        </footer>
      </article>

      <LatestArticles blogs={related} />
    </div>
  );
}