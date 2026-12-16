/* eslint-disable @next/next/no-img-element */
import { Suspense } from "react";
import { getAdminBlogs } from "@/actions/blogs/get-blogs";
import { DeleteBlogButton } from "./delete-blog-button";

async function BlogsTable() {
  const blogs = await getAdminBlogs();

  if (!blogs.length) {
    return <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">No blogs yet. Create your first one.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full min-w-160 text-left text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            {["Title", "Status", "Views", "Date"].map((name) => (
              <th key={name} className="px-4 py-3 font-medium">{name}</th>
            ))}
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((blog) => (
            <tr key={blog.id} className="border-t border-border">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <img src={blog.bannerImage} alt="" className="aspect-video w-20 rounded-lg object-cover" />
                  <span className="font-medium text-foreground">{blog.title}</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium capitalize text-brand">
                  {blog.status.toLowerCase()}
                </span>
              </td>
              <td className="px-4 py-3">{blog.viewCount}</td>
              <td className="px-4 py-3">
                {(blog.publishedAt ?? blog.createdAt).toLocaleDateString("en-US", { dateStyle: "medium" })}
              </td>
              <td className="px-4 py-3 text-right">
                <DeleteBlogButton id={blog.id} title={blog.title} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminBlogs() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" aria-label="Loading blogs" />}>
      <BlogsTable />
    </Suspense>
  );
}