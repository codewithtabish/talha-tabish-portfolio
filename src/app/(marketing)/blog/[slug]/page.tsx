import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublishedBlogBySlug,
  getRelatedBlogs,
} from "@/actions/blogs/get-blog";
import { BlogPost } from "@/components/site/pages/blogs/blog-post";
import { BlogPostSkeleton } from "@/components/site/pages/blogs/blog-post-skeleton";

type Props = {
  params: Promise<{ slug: string }>;
};

function blogUrl(slug: string, canonical?: string | null) {
  if (canonical) return canonical;

  const site = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");

  return site ? `${site}/blog/${slug}` : "";
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const seo = blog.seo;
  const title = seo?.metaTitle || blog.title;
  const description =
    seo?.metaDescription || blog.shortDescription || undefined;
  const url = blogUrl(blog.slug, seo?.canonicalUrl) || undefined;
  const ogImage = seo?.ogImage || blog.bannerImage;

  return {
    title,
    description,
    authors: [{ name: "Talha Tabish" }],
    alternates: url ? { canonical: url } : undefined,
    robots: {
      index: !seo?.noIndex,
      follow: !seo?.noFollow,
    },
    openGraph: {
      type: "article",
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url,
      images: [
        {
          url: ogImage,
          alt: blog.bannerImageAlt || blog.title,
        },
      ],
      publishedTime: blog.publishedAt?.toISOString(),
      modifiedTime: blog.updatedAt.toISOString(),
      authors: ["Talha Tabish"],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.twitterTitle || title,
      description: seo?.twitterDescription || description,
      images: [seo?.twitterImage || ogImage],
    },
  };
}

async function BlogPostContent({ params }: Props) {
  const { slug } = await params;

  const [blog, related] = await Promise.all([
    getPublishedBlogBySlug(slug),
    getRelatedBlogs(slug).catch(() => []),
  ]);

  if (!blog) notFound();

  const url = blogUrl(blog.slug, blog.seo?.canonicalUrl);

  // Article structured data helps Google understand the post
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.shortDescription || undefined,
    image: blog.seo?.ogImage || blog.bannerImage,
    datePublished: blog.publishedAt?.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    author: { "@type": "Person", name: "Talha Tabish" },
    mainEntityOfPage: url || undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <BlogPost blog={blog} related={related} url={url} />
    </>
  );
}

export default function BlogPostPage({ params }: Props) {
  return (
    <main className="w-full min-w-0 overflow-x-clip pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-8 lg:pb-16">
      <Suspense fallback={<BlogPostSkeleton />}>
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}