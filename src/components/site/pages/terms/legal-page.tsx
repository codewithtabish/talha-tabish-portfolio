import type { ReactNode } from "react";
import { LegalHeader } from "./legal-header";
import { LegalSection } from "./legal-section";
import { LegalToc } from "./legal-toc";
import { LegalSectionData } from "@/lib/legal-data";

type Props = {
  badge: string;
  title: string;
  accent: string;
  description: string;
  lastUpdated: string;
  sections: LegalSectionData[];
  footer?: ReactNode;
};

export function LegalPage({ sections, footer, ...header }: Props) {
  const tocItems = sections.map(({ id, title }) => ({ id, title }));

  return (
    <div className="flex flex-col gap-10 py-10 sm:gap-12 sm:py-16">
      <LegalHeader {...header} />

      <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-12 xl:grid-cols-[20rem_1fr]">
        <aside>
          <LegalToc items={tocItems} />
        </aside>

        <div>
          {sections.map((section, i) => (
            <LegalSection key={section.id} index={i} {...section} />
          ))}
        </div>
      </div>

      {footer}
    </div>
  );
}
