/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import { ArrowUpRightIcon, CheckIcon } from "@/components/site/general/icons/icons-file";
import { cn } from "@/lib/utils";

type Block = { id?: string; type: string; data: any; tunes?: any };

const html = (value?: string) => ({ __html: value ?? "" });

/** Styles for the inline markup the editor saves (links, bold, code, highlight). */
const inline =
  "[&_a]:font-medium [&_a]:text-burgundy-700 [&_a]:underline [&_a]:underline-offset-4 [&_b]:font-semibold [&_b]:text-neutral-900 [&_code]:rounded [&_code]:bg-burgundy-50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-burgundy-800 [&_mark]:rounded-sm [&_mark]:bg-burgundy-100 [&_mark]:px-1";

const bodyText = "text-base leading-[1.8] text-neutral-700 sm:text-[17px]";
const card = "rounded-2xl border border-burgundy-100 bg-white/70 shadow-sm";
const captionClass = cn("mt-2 text-center text-sm italic text-neutral-600", inline);

/** Blocks non-web protocols such as `javascript:` in links and embeds. */
function safeUrl(url: unknown): string | undefined {
  return typeof url === "string" && /^(https?:\/\/|\/)/i.test(url.trim()) ? url.trim() : undefined;
}

/**
 * Accepts editor JSON ({ blocks: [...] }, as an object or a string) and also the
 * older flat array format, so existing projects keep rendering.
 */
function toBlocks(raw: unknown): Block[] {
  let value: any = raw;

  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return [];
    }
  }

  const list: any[] = Array.isArray(value) ? value : Array.isArray(value?.blocks) ? value.blocks : [];

  return list.flatMap((item): Block[] => {
    if (!item || typeof item.type !== "string") return [];
    if (item.data) return [item as Block];

    switch (item.type) {
      case "heading":
        return [{ type: "header", data: { text: item.text, level: 2 } }];
      case "paragraph":
        return [{ type: "paragraph", data: { text: item.text } }];
      case "list":
        return [
          ...(item.title ? [{ type: "header", data: { text: item.title, level: 2 } }] : []),
          { type: "list", data: { items: item.items ?? [] } },
        ];
      case "image":
        return [{ type: "image", data: { file: { url: item.url }, alt: item.alt, caption: item.caption } }];
      default:
        return [];
    }
  });
}

function Heading({ text, level = 2 }: { text?: string; level?: number }) {
  const safeLevel = Math.min(Math.max(level, 2), 6); // the page title is the only h1
  const Tag = `h${safeLevel}` as "h2";

  return (
    <Tag
      className={cn(
        "font-serif font-bold tracking-tight",
        safeLevel === 2 &&
          "mt-4 text-2xl text-burgundy-800 before:mr-3 before:inline-block before:h-0.5 before:w-8 before:bg-burgundy-700 before:align-middle sm:text-3xl",
        safeLevel === 3 && "mt-2 text-xl text-burgundy-800 sm:text-2xl",
        safeLevel >= 4 && "text-lg text-neutral-900",
        inline,
      )}
      dangerouslySetInnerHTML={html(text)}
    />
  );
}

function List({ items, style }: { items: any[]; style?: string }) {
  const ordered = style === "ordered";
  const checklist = style === "checklist";
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const text = typeof item === "string" ? item : (item.content ?? item.text);
        const checked = Boolean(item.checked ?? item.meta?.checked);

        return (
          <li key={i} className={cn("flex items-start gap-3", bodyText)}>
            {checklist ? (
              <span
                role="img"
                aria-label={checked ? "Done" : "Not done"}
                className={cn(
                  "mt-1.5 flex size-4.5 shrink-0 items-center justify-center rounded-md border",
                  checked ? "border-burgundy-700 bg-burgundy-700 text-white" : "border-burgundy-200 bg-white",
                )}
              >
                {checked ? <CheckIcon className="size-3" /> : null}
              </span>
            ) : ordered ? (
              <span
                aria-hidden="true"
                className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-burgundy-100 text-xs font-semibold text-burgundy-800"
              >
                {i + 1}
              </span>
            ) : (
              <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-burgundy-700" />
            )}

            <div className="min-w-0 flex-1">
              <span className={inline} dangerouslySetInnerHTML={html(text)} />
              {item.items?.length > 0 ? (
                <div className="mt-2.5">
                  <List items={item.items} style={style} />
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </Tag>
  );
}

function ContentBlock({ type, data }: Block) {
  switch (type) {
    case "paragraph":
      return <p className={cn("max-w-[72ch]", bodyText, inline)} dangerouslySetInnerHTML={html(data.text)} />;

    case "header":
      return <Heading text={data.text} level={data.level} />;

    case "list":
    case "nestedlist":
      return <List items={data.items ?? []} style={data.style} />;

    case "checklist":
      return <List items={data.items ?? []} style="checklist" />;

    case "image": {
      const src = safeUrl(data.file?.url ?? data.url);
      if (!src) return null;

      return (
        <figure>
          <img
            src={src}
            alt={data.alt ?? data.caption?.replace(/<[^>]*>/g, "") ?? ""}
            loading="lazy"
            className="w-full rounded-2xl border border-burgundy-100 bg-burgundy-50 shadow-sm"
          />
          {data.caption ? <figcaption className={captionClass} dangerouslySetInnerHTML={html(data.caption)} /> : null}
        </figure>
      );
    }

    case "quote":
      return (
        <blockquote className="rounded-r-2xl border-l-4 border-burgundy-700 bg-burgundy-50 px-6 py-5">
          <p
            className={cn("font-serif text-xl italic leading-relaxed text-neutral-900", inline)}
            dangerouslySetInnerHTML={html(data.text)}
          />
          {data.caption ? (
            <footer className="mt-3 text-sm font-medium text-burgundy-800" dangerouslySetInnerHTML={html(data.caption)} />
          ) : null}
        </blockquote>
      );

    case "warning":
      return (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <strong className="block font-serif text-lg text-amber-900" dangerouslySetInnerHTML={html(data.title || "Note")} />
          <p className={cn("mt-1 text-sm leading-relaxed text-amber-900", inline)} dangerouslySetInnerHTML={html(data.message)} />
        </div>
      );

    case "code":
      return (
        <pre className="overflow-x-auto rounded-2xl bg-neutral-900 p-5 text-sm leading-7 text-neutral-100 shadow-sm">
          <code className="font-mono">{data.code}</code>
        </pre>
      );

    case "table":
      return (
        <div className={cn("overflow-x-auto", card)}>
          <table className="w-full text-left text-sm text-neutral-700">
            <tbody>
              {data.content?.map((row: string[], r: number) => {
                const isHead = r === 0 && data.withHeadings;
                const Cell = isHead ? "th" : "td";

                return (
                  <tr
                    key={r}
                    className={cn(
                      "border-b border-burgundy-100 last:border-0",
                      isHead && "bg-burgundy-100 text-burgundy-800",
                    )}
                  >
                    {row.map((cell, c) => (
                      <Cell key={c} className={cn("px-4 py-3 align-top", inline)} dangerouslySetInnerHTML={html(cell)} />
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );

    case "delimiter":
      return data.style === "line" ? (
        <hr className="border-burgundy-100" />
      ) : (
        <p aria-hidden="true" className="text-center tracking-[0.5em] text-burgundy-700">
          {data.style === "dash" ? "———" : "***"}
        </p>
      );

    case "embed": {
      const src = safeUrl(data.embed);
      if (!src) return null;

      return (
        <figure>
          <iframe
            src={src}
            title={data.service || "Embedded content"}
            loading="lazy"
            allowFullScreen
            className="aspect-video w-full rounded-2xl border border-burgundy-100 shadow-sm"
          />
          {data.caption ? <figcaption className={captionClass} dangerouslySetInnerHTML={html(data.caption)} /> : null}
        </figure>
      );
    }

    case "linkTool":
    case "attaches": {
      const isFile = type === "attaches";
      const href = safeUrl(isFile ? data.file?.url : data.link);
      if (!href) return null;

      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex items-center justify-between gap-4 p-5 transition-colors hover:bg-burgundy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700",
            card,
          )}
        >
          <span className="min-w-0">
            <span className="block wrap-break-word font-semibold text-burgundy-800">
              {isFile ? data.title || data.file?.name || "Download file" : data.meta?.title || href}
            </span>
            {!isFile && data.meta?.description ? (
              <span className="mt-1 line-clamp-2 block text-sm text-neutral-600">{data.meta.description}</span>
            ) : null}
          </span>
          <ArrowUpRightIcon className="size-4 shrink-0 text-burgundy-700" />
        </a>
      );
    }

    case "raw":
      return <div className="overflow-x-auto" dangerouslySetInnerHTML={html(data.html)} />;

    default:
      return null;
  }
}

type Props = {
  /** Project.content exactly as stored in the database. */
  content: unknown;
  /** Used when the project has no content blocks yet. */
  fallbackText?: string | null;
};

export function ProjectContentBlocks({ content, fallbackText }: Props) {
  const blocks = toBlocks(content);

  return (
    <div className="flex min-w-0 flex-col gap-6 wrap-break-word">
      {blocks[0]?.type !== "header" ? <Heading text="About the Project" /> : null}

      {blocks.length === 0 ? (
        <p className={bodyText}>{fallbackText ?? "More details about this project are coming soon."}</p>
      ) : null}

      {blocks.map((block, index) => (
        <div
          key={block.id ?? index}
          style={{ textAlign: block.tunes?.alignmentTune?.alignment }}
          className={cn(
            block.tunes?.textVariant === "call-out" && "rounded-2xl bg-burgundy-50 p-5",
            block.tunes?.textVariant === "citation" && "italic [&_p]:text-sm",
            block.tunes?.textVariant === "details" && "[&_p]:text-sm [&_p]:text-neutral-600",
          )}
        >
          <ContentBlock {...block} />
        </div>
      ))}
    </div>
  );
}