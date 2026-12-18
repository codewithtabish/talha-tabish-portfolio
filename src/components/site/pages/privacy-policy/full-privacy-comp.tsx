
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from "@/lib/privacy-policy";
import { PrivacyHeader } from "./privacy-header";
import { PrivacySection } from "./privacy-section";
import { PrivacyToc } from "./privacy-toc";

export function CheckedPrivacy() {
  const tocItems = PRIVACY_SECTIONS.map(({ id, title }) => ({ id, title }));

  return (
    <div className="flex flex-col gap-10 py-10 sm:gap-12 sm:py-16">
      <PrivacyHeader lastUpdated={PRIVACY_LAST_UPDATED} />

      <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-12 xl:grid-cols-[20rem_1fr]">
        <aside>
          <PrivacyToc items={tocItems} />
        </aside>

        <div>
          {PRIVACY_SECTIONS.map((section, i) => (
            <PrivacySection key={section.id} index={i} {...section} />
          ))}
        </div>
      </div>
    </div>
  );
}
