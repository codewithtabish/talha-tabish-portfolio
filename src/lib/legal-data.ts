// lib/legal.ts
export type LegalSectionData = {
  id: string;
  title: string;
  content: string;
  link?: { label: string; href: string };
};