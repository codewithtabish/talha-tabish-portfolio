"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createBlogAction } from "@/actions/blogs/create-blog-action";
import { uploadBannerAction } from "@/actions/images/upload-cover-image-action";
import { uploadOgAction } from "@/actions/images/upload-og-image-action";
import ArticleEditor from "@/components/site/general/editor/article-editor";
import { ArticlePreviewer } from "@/components/site/general/editor/article-previewer";

const input = "mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:border-brand focus:outline-none";
const card = "space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm";
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function NewBlogPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [form, setForm] = useState({
    title: "", slug: "", bannerImage: "", bannerImageAlt: "", ogImage: "",
    metaTitle: "", metaDescription: "", featured: false,
  });
  const [content, setContent] = useState<{ blocks: unknown[] }>({ blocks: [] });
  const [slugEdited, setSlugEdited] = useState(false);
  const [busy, start] = useTransition();

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((old) => ({ ...old, [key]: value }));
  const slug = slugEdited ? form.slug : slugify(form.title);

  const upload = (key: "bannerImage" | "ogImage", file?: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return void toast.error("Image must be under 10 MB.");
    start(async () => {
      const data = new FormData();
      data.append("file", file);
      const result = await (key === "bannerImage" ? uploadBannerAction : uploadOgAction)(data);
      if (result.success) set(key, result.data.url);
      else toast.error(result.error);
    });
  };

  const save = (status: "DRAFT" | "PUBLISHED") =>
    start(async () => {
      const result = await createBlogAction({ ...form, slug, content, status });
      if (!result.success) return void toast.error(result.error);
      toast.success(status === "PUBLISHED" ? "Blog published" : "Draft saved");
      router.push("/admin/blogs");
    });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-foreground">New Blog</h1>
        <div className="flex rounded-xl border border-border p-1">
          {(["write", "preview"] as const).map((name) => (
            <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${tab === name ? "bg-brand text-primary-foreground" : "text-muted-foreground"}`}>
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden, not removed, so the editor keeps your writing */}
      <div className={tab === "write" ? "space-y-6" : "hidden"}>
        <section className={card}>
          <label className="block text-sm font-medium">Title
            <input className={input} value={form.title} onChange={(e) => set("title", e.target.value)} />
          </label>
          <label className="block text-sm font-medium">Slug
            <input className={input} value={slug} onChange={(e) => { setSlugEdited(true); set("slug", e.target.value); }} />
          </label>
        </section>

        <section className={card}>
          <h2 className="font-semibold">Content</h2>
          <ArticleEditor onChange={setContent} />
        </section>

        <section className={card}>
          <div className="grid gap-4 sm:grid-cols-2">
            {([["bannerImage", "Cover image (16:9)"], ["ogImage", "OG and Twitter image (1200×630)"]] as const).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium">{label}
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className={input}
                    disabled={busy} onChange={(e) => upload(key, e.target.files?.[0])} />
                </label>
                {form[key] && <img src={form[key]} alt="" className="mt-3 w-full rounded-lg border border-border" />}
              </div>
            ))}
          </div>
          <label className="block text-sm font-medium">Cover image description
            <input className={input} value={form.bannerImageAlt} onChange={(e) => set("bannerImageAlt", e.target.value)} />
          </label>
        </section>

        <section className={card}>
          <h2 className="font-semibold">SEO (leave empty to generate)</h2>
          <input className={input} maxLength={70} placeholder="Meta title" value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} />
          <textarea className={input} maxLength={170} rows={3} placeholder="Meta description" value={form.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} />
            Editor’s Pick
          </label>
        </section>
      </div>

      {tab === "preview" && (
        <div className={card}>
          {form.bannerImage && <img src={form.bannerImage} alt={form.bannerImageAlt} className="aspect-video w-full rounded-xl object-cover" />}
          <h1 className="text-4xl font-bold tracking-tight">{form.title || "Untitled blog"}</h1>
          <ArticlePreviewer content={content} />
        </div>
      )}

      <div className="flex justify-end gap-3">
        <button type="button" disabled={busy} onClick={() => save("DRAFT")} className="rounded-xl border border-border px-5 py-3 text-sm font-semibold disabled:opacity-50">
          Save draft
        </button>
        <button type="button" disabled={busy} onClick={() => save("PUBLISHED")} className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50">
          {busy ? "Please wait..." : "Publish"}
        </button>
      </div>
    </div>
  );
}