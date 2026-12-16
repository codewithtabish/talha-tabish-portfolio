import Link from "next/link";
import { AdminBlogs } from "@/components/site/admin/blogs/admin-blogs";

export default function AdminBlogsPage() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-foreground">Blogs</h1>
        <Link href="/admin/blogs/new" className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground">
          New Blog
        </Link>
      </div>
      <AdminBlogs />
    </>
  );
}