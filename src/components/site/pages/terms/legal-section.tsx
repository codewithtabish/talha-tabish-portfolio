import { LegalSectionData } from "@/lib/legal-data";

type Props = LegalSectionData & { index: number };

export function LegalSection({ id, title, content, link, index }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-24 grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-b border-border py-6 first:pt-0 last:border-b-0 sm:gap-x-4 sm:py-8"
    >
      <span className="text-xl font-semibold text-primary tabular-nums sm:text-2xl">
        {String(index + 1).padStart(2, "0")}
      </span>

      <h2
        id={`${id}-title`}
        className="text-xl font-semibold text-foreground sm:text-2xl"
      >
        {title}
      </h2>

      <p className="col-start-2 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
        {content}{" "}
        {link && (
          <a
            href={link.href}
            className="break-all text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {link.label}
          </a>
        )}
      </p>
    </section>
  );
}
