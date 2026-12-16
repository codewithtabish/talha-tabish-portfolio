import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";

import { cn } from "@/lib/utils";
import { getLatestBlogs } from "@/actions/blogs/get-blogs";
import { CACHE_TAGS } from "@/lib/cache-keys";
import { ArrowRightIcon } from "@/components/site/general/icons/icons-file";

/**
 * BlogSection — Home
 *
 *   - Shows the latest 3 published blogs (only 3 rows are queried).
 *   - Cards are cached with the `blogs` tag, so revalidateBlog()
 *     refreshes them automatically.
 *   - If there are no published blogs, or the query fails, the section
 *     is hidden instead of breaking the page.
 *   - NO horizontal padding at the top level. <Container> provides it.
 */

const LIMIT = 3;

type BlogPreview = Awaited<ReturnType<typeof getLatestBlogs>>[number];

function SectionShell({ children, busy = false }: { children: ReactNode; busy?: boolean }) {
  return (
    <section aria-labelledby="home-blog-title" aria-busy={busy || undefined} className="w-full">
      <div className="text-center">
        <p className="text-xs font-semibold text-brand sm:text-sm">From the Blog</p>
        <h2
          id="home-blog-title"
          className="mt-2 text-[clamp(1.6rem,1.1rem+1.6vw,2.25rem)] font-bold leading-tight tracking-tight text-foreground"
        >
          Insights, Ideas and Perspectives.
        </h2>
      </div>

      <ul className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3 lg:gap-6">{children}</ul>
    </section>
  );
}

function BlogCard({ blog }: { blog: BlogPreview }) {
  return (
    <li>
      <Link
        href={`/blog/${blog.slug}`}
        className="group flex h-full overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <div className="relative min-h-28 w-[42%] shrink-0 overflow-hidden bg-muted">
          <Image
            src={blog.bannerImage}
            alt={blog.bannerImageAlt || blog.title}
            fill
            sizes="(min-width: 1024px) 200px, (min-width: 768px) 30vw, 42vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center p-4">
          <h3 className="line-clamp-3 text-[0.95rem] font-bold leading-snug text-foreground transition-colors duration-200 group-hover:text-brand">
            {blog.title}
          </h3>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
            Read Article
            <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </li>
  );
}

function BlogCardSkeleton() {
  return (
    <li aria-hidden="true" className="flex overflow-hidden rounded-xl border border-border bg-card">
      <div className="min-h-28 w-[42%] shrink-0 animate-pulse bg-muted" />
      <div className="flex flex-1 flex-col justify-center gap-2.5 p-4">
        <div className="h-3.5 w-11/12 animate-pulse rounded bg-muted" />
        <div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-muted" />
      </div>
    </li>
  );
}

function BlogSectionFallback() {
  return (
    <SectionShell busy>
      {Array.from({ length: LIMIT }, (_, i) => (
        <BlogCardSkeleton key={i} />
      ))}
    </SectionShell>
  );
}

async function CachedBlogCards() {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.blogs);

  const blogs = await getLatestBlogs(LIMIT);
  if (!blogs.length) return null;

  return (
    <SectionShell>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </SectionShell>
  );
}

// try/catch stays outside the cache, so an error is never cached
async function LatestBlogs() {
  try {
    return await CachedBlogCards();
  } catch (error) {
    console.error("Home blog section failed:", error);
    return null;
  }
}

export function BlogSection({ className }: { className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <Suspense fallback={<BlogSectionFallback />}>
        <LatestBlogs />
      </Suspense>
    </div>
  );
}