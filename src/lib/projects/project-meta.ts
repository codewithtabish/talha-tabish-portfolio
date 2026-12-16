import type { ProjectCategoryValue } from "@/lib/projects/project-filters";

export const SITE_URL = "https://talhatabish.com";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategoryValue, string> = {
  WEB_APP: "Web Application",
  MOBILE_APP: "Mobile App",
  ANDROID_APP: "Android App",
  SAAS: "SaaS Platform",
  AI: "AI & Tools",
  ECOMMERCE: "E-Commerce",
  PDF_TOOLS: "PDF Tools",
  OTHER: "Other",
};

export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}