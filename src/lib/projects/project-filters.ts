export type ProjectCategoryValue =
  | "WEB_APP"
  | "MOBILE_APP"
  | "ANDROID_APP"
  | "SAAS"
  | "AI"
  | "ECOMMERCE"
  | "PDF_TOOLS"
  | "OTHER";

export type ProjectFilterKey = "all" | "web" | "saas" | "ai" | "other";

export type ProjectFilter = {
  key: ProjectFilterKey;
  label: string;
  /** null = matches every project */
  categories: readonly ProjectCategoryValue[] | null;
};

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  { key: "all", label: "All Projects", categories: null },
  {
    key: "web",
    label: "Web Applications",
    categories: ["WEB_APP", "ECOMMERCE", "PDF_TOOLS"],
  },
  { key: "saas", label: "SaaS & Platforms", categories: ["SAAS"] },
  { key: "ai", label: "AI & Tools", categories: ["AI"] },
  {
    key: "other",
    label: "Other",
    categories: ["MOBILE_APP", "ANDROID_APP", "OTHER"],
  },
];