import Image from "next/image";
import Link from "next/link";
import type { getRelatedBlogs } from "@/actions/blogs/get-blog";

type Blog = Awaited<ReturnType<typeof getRelatedBlogs>>[number];

export function LatestArticles({ blogs }: { blogs: Blog[] }) {
  const items = blogs.slice(0, 3);

  if (!items.length) return null;

  return (
    <section
      aria-labelledby="latest-articles-title"
      className="mx-auto mt-14 w-full max-w-5xl border-t border-border pt-10 sm:mt-20 sm:pt-12"
    >
      <div className="flex items-end justify-between gap-4">
        <h2
          id="latest-articles-title"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Latest Articles
        </h2>

        <Link
          href="/blog"
          className="shrink-0 text-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          View all articles
        </Link>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {items.map((blog) => {
          const date = blog.publishedAt ?? blog.createdAt;

          return (
            <li key={blog.id} className="min-w-0">
              <Link
                href={`/blog/${blog.slug}`}
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <div className="relative aspect-3/2 overflow-hidden rounded-xl bg-muted ring-1 ring-border">
                  <Image
                    src={blog.bannerImage}
                    alt={blog.bannerImageAlt || blog.title}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>

                <time
                  dateTime={date.toISOString()}
                  className="mt-4 block text-sm text-muted-foreground"
                >
                  {date.toLocaleDateString("en-US", { dateStyle: "medium" })}
                </time>

                <h3 className="mt-1.5 line-clamp-3 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-brand sm:line-clamp-2">
                  {blog.title}
                </h3>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}