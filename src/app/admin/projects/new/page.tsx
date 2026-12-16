"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createProjectAction } from "@/actions/projects/create-project-action";
import { uploadBannerAction } from "@/actions/images/upload-cover-image-action";
import ArticleEditor from "@/components/site/general/editor/article-editor";
import { ArticlePreviewer } from "@/components/site/general/editor/article-previewer";

const input = "mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:border-brand focus:outline-none";
const card = "space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm";
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const CATEGORIES = [
  ["WEB_APP", "Web app"],
  ["MOBILE_APP", "Mobile app"],
  ["ANDROID_APP", "Android app"],
  ["SAAS", "SaaS"],
  ["AI", "AI"],
  ["ECOMMERCE", "E-commerce"],
  ["PDF_TOOLS", "PDF tools"],
  ["OTHER", "Other"],
] as const;

type Category = (typeof CATEGORIES)[number][0];

export default function NewProjectPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [form, setForm] = useState({
    title: "", slug: "", tagline: "", label: "", shortDescription: "",
    coverImage: "", logoUrl: "", liveUrl: "", liveLabel: "",
    techStack: "", sortOrder: "0",
    category: "OTHER" as Category,
    featured: false, isAdditional: false, showOnHome: true,
  });
  const [content, setContent] = useState<{ blocks: unknown[] }>({ blocks: [] });
  const [slugEdited, setSlugEdited] = useState(false);
  const [busy, start] = useTransition();

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((old) => ({ ...old, [key]: value }));
  const slug = slugEdited ? form.slug : slugify(form.title);
  const techList = form.techStack.split(",").map((t) => t.trim()).filter(Boolean);

  const upload = (key: "coverImage" | "logoUrl", file?: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return void toast.error("Image must be under 10 MB.");
    start(async () => {
      const data = new FormData();
      data.append("file", file);
      const result = await uploadBannerAction(data);
      if (result.success) set(key, result.data.url);
      else toast.error(result.error);
    });
  };

  const save = (status: "DRAFT" | "PUBLISHED") =>
    start(async () => {
      const result = await createProjectAction({
        ...form,
        slug,
        content,
        status,
        techStack: techList,
        sortOrder: Number(form.sortOrder) || 0,
      });
      if (!result.success) return void toast.error(result.error);
      toast.success(status === "PUBLISHED" ? "Project published" : "Draft saved");
      router.push("/admin/projects");
    });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-foreground">New Project</h1>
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
          <label className="block text-sm font-medium">Tagline
            <input className={input} maxLength={160} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </label>
          <label className="block text-sm font-medium">Short description
            <textarea className={input} maxLength={300} rows={3} value={form.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} />
          </label>
        </section>

        <section className={card}>
          <h2 className="font-semibold">Content</h2>
          <ArticleEditor onChange={setContent} />
        </section>

        <section className={card}>
          <div className="grid gap-4 sm:grid-cols-2">
            {([["coverImage", "Cover image (16:9)"], ["logoUrl", "Logo (optional)"]] as const).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium">{label}
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className={input}
                    disabled={busy} onChange={(e) => upload(key, e.target.files?.[0])} />
                </label>
                {form[key] && <img src={form[key]} alt="" className="mt-3 w-full rounded-lg border border-border" />}
              </div>
            ))}
          </div>
        </section>

        <section className={card}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Live URL
              <input className={input} type="url" placeholder="https://" value={form.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} />
            </label>
            <label className="block text-sm font-medium">Live button label
              <input className={input} maxLength={60} placeholder="Visit website" value={form.liveLabel} onChange={(e) => set("liveLabel", e.target.value)} />
            </label>
            <label className="block text-sm font-medium">Label
              <input className={input} maxLength={60} placeholder="Featured, New, Beta..." value={form.label} onChange={(e) => set("label", e.target.value)} />
            </label>
            <label className="block text-sm font-medium">Category
              <select className={input} value={form.category} onChange={(e) => set("category", e.target.value)}>
                {CATEGORIES.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium sm:col-span-2">Tech stack (comma separated)
              <input className={input} placeholder="Next.js, Tailwind, Prisma" value={form.techStack} onChange={(e) => set("techStack", e.target.value)} />
            </label>
            <label className="block text-sm font-medium">Sort order (lower shows first)
              <input className={input} type="number" min={0} max={9999} value={form.sortOrder} onChange={(e) => set("sortOrder", e.target.value)} />
            </label>
          </div>
          <div className="flex flex-wrap gap-6 pt-2">
            {([["featured", "Featured"], ["isAdditional", "Additional project"], ["showOnHome", "Show on home"]] as const).map(([key, text]) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form[key]} onChange={(e) => set(key, e.target.checked)} />
                {text}
              </label>
            ))}
          </div>
        </section>
      </div>

      {tab === "preview" && (
        <div className={card}>
          {form.coverImage && <img src={form.coverImage} alt={form.title} className="aspect-video w-full rounded-xl object-cover" />}
          <div className="flex items-center gap-3">
            {form.logoUrl && <img src={form.logoUrl} alt="" className="size-12 rounded-lg object-contain" />}
            <h1 className="text-4xl font-bold tracking-tight">{form.title || "Untitled project"}</h1>
          </div>
          {form.tagline && <p className="text-lg text-muted-foreground">{form.tagline}</p>}
          {techList.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {techList.map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1 text-xs font-medium">{t}</span>
              ))}
            </div>
          )}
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