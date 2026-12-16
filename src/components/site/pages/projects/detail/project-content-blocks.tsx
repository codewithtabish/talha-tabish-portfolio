import Image from "next/image";
import type { ProjectBlock } from "@/lib/projects/project-content";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-4 flex items-center gap-3 font-serif text-2xl font-bold tracking-tight text-burgundy-800 sm:text-3xl">
      <span aria-hidden="true" className="h-0.5 w-8 bg-burgundy-700" />
      {children}
    </h2>
  );
}

type Props = {
  blocks: ProjectBlock[];
  /** Used when the project has no content blocks yet. */
  fallbackText?: string | null;
};

export function ProjectContentBlocks({ blocks, fallbackText }: Props) {
  const startsWithHeading = blocks[0]?.type === "heading";

  return (
    <div className="flex min-w-0 flex-col gap-6">
      {!startsWithHeading ? <SectionTitle>About the Project</SectionTitle> : null}

      {blocks.length === 0 ? (
        <p className="text-base leading-[1.8] text-neutral-700 sm:text-[17px]">
          {fallbackText ?? "More details about this project are coming soon."}
        </p>
      ) : null}

      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return <SectionTitle key={index}>{block.text}</SectionTitle>;

          case "paragraph":
            return (
              <p
                key={index}
                className="max-w-[72ch] text-base leading-[1.8] text-neutral-700 sm:text-[17px]"
              >
                {block.text}
              </p>
            );

          case "list":
            return (
              <div key={index} className="flex flex-col gap-3">
                {block.title ? <SectionTitle>{block.title}</SectionTitle> : null}
                <ul className="flex flex-col gap-2.5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base leading-relaxed text-neutral-700 sm:text-[17px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-burgundy-700"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );

          case "image":
            return (
              <figure key={index} className="flex flex-col gap-2">
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-burgundy-100 bg-burgundy-50 shadow-sm">
                  <Image
                    src={block.url}
                    alt={block.alt}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                {block.caption ? (
                  <figcaption className="text-center text-sm italic text-neutral-600">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
        }
      })}
    </div>
  );
}