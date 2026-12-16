/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import { cn } from "@/lib/utils";
import type { EditorBlock } from "@/lib/blogs/prepare-article";

const html = (value?: string) => ({ __html: value ?? "" });

const DROP_CAP =
  "first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-serif first-letter:text-[4.5rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-brand";

function List({ items, style }: { items: any[]; style?: string }) {
  const Tag = style === "ordered" ? "ol" : "ul";
  const check = style === "checklist";

  return (
    <Tag
      className={cn(
        "space-y-2.5 pl-6 marker:text-brand",
        check ? "list-none pl-1" : style === "ordered" ? "list-decimal" : "list-disc",
      )}
    >
      {items.map((item, i) => {
        const text = typeof item === "string" ? item : (item.content ?? item.text);
        const checked = item.checked ?? item.meta?.checked;
        return (
          <li key={i} className="pl-1">
            {check && <input type="checkbox" checked={!!checked} readOnly className="mr-2 accent-brand" />}
            <span dangerouslySetInnerHTML={html(text)} />
            {item.items?.length > 0 && (
              <div className="mt-2.5">
                <List items={item.items} style={style} />
              </div>
            )}
          </li>
        );
      })}
    </Tag>
  );
}

function Block({ type, data, dropCap }: { type: string; data: any; dropCap?: boolean }) {
  switch (type) {
    case "paragraph":
      return <p className={cn(dropCap && DROP_CAP)} dangerouslySetInnerHTML={html(data.text)} />;

    case "header": {
      // The page already has the <h1>, so content headings start at h2.
      const level = Math.min(Math.max(Number(data.level) || 2, 2), 6);
      const Tag = `h${level}` as "h2";
      const size = {
        2: "text-[1.625rem] sm:text-3xl",
        3: "text-xl sm:text-2xl",
        4: "text-lg sm:text-xl",
        5: "text-base sm:text-lg",
        6: "text-base",
      }[level as 2 | 3 | 4 | 5 | 6];
      return (
        <Tag
          id={data.anchor}
          className={cn("scroll-mt-28 text-balance font-serif font-bold leading-tight tracking-tight", size)}
          dangerouslySetInnerHTML={html(data.text)}
        />
      );
    }

    case "list":
    case "nestedlist":
      return <List items={data.items ?? []} style={data.style} />;

    case "checklist":
      return <List items={data.items ?? []} style="checklist" />;

    case "image":
      return data.file?.url ? (
        <figure>
          <img
            src={data.file.url}
            alt={data.caption ? data.caption.replace(/<[^>]*>/g, "") : "Article image"}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-2xl border border-border shadow-sm"
          />
          {data.caption && (
            <figcaption
              className="mt-3 text-center font-serif text-sm italic text-muted-foreground"
              dangerouslySetInnerHTML={html(data.caption)}
            />
          )}
        </figure>
      ) : null;

    case "quote":
      return (
        <blockquote className="rounded-r-2xl border-l-4 border-brand bg-brand-soft/50 px-5 py-4 font-serif text-xl italic leading-relaxed text-foreground/90 sm:px-7 sm:py-5">
          <p dangerouslySetInnerHTML={html(data.text)} />
          {data.caption && (
            <footer
              className="mt-3 font-sans text-sm not-italic text-muted-foreground"
              dangerouslySetInnerHTML={html(data.caption)}
            />
          )}
        </blockquote>
      );

    case "warning":
      return (
        <div className="rounded-xl border border-border bg-muted p-5">
          <strong className="block" dangerouslySetInnerHTML={html(data.title || "Warning")} />
          <span dangerouslySetInnerHTML={html(data.message)} />
        </div>
      );

    case "code":
      return (
        <pre className="overflow-x-auto rounded-xl border border-border bg-muted/50 p-4 text-sm leading-7 sm:p-5">
          <code>{data.code}</code>
        </pre>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-120 text-left text-sm sm:text-base">
            <tbody>
              {data.content?.map((row: string[], r: number) => (
                <tr
                  key={r}
                  className={cn(
                    "border-b border-border last:border-0",
                    r === 0 && data.withHeadings && "bg-muted font-semibold",
                  )}
                >
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top" dangerouslySetInnerHTML={html(cell)} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "delimiter":
      return data.style === "line" ? (
        <hr className="border-border" />
      ) : (
        <p className="text-center tracking-[0.5em] text-muted-foreground">{data.style === "dash" ? "———" : "***"}</p>
      );

    case "embed":
      return (
        <figure>
          <iframe
            src={data.embed}
            title={data.caption || data.service || "Embedded content"}
            loading="lazy"
            allowFullScreen
            className="aspect-video w-full rounded-2xl border border-border"
          />
          {data.caption && (
            <figcaption
              className="mt-3 text-center text-sm text-muted-foreground"
              dangerouslySetInnerHTML={html(data.caption)}
            />
          )}
        </figure>
      );

    case "linkTool":
      return (
        <a
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-border bg-card p-4 no-underline! transition-colors hover:border-brand"
        >
          <span className="block font-semibold text-brand">{data.meta?.title || data.link}</span>
          {data.meta?.description && (
            <span className="mt-1 block text-sm text-muted-foreground">{data.meta.description}</span>
          )}
        </a>
      );

    case "attaches":
      return (
        <a
          href={data.file?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-border p-4 font-medium text-brand"
        >
          {data.title || data.file?.name || "Download file"}
        </a>
      );

    case "raw":
      return <div className="overflow-x-auto" dangerouslySetInnerHTML={html(data.html)} />;

    default:
      return null;
  }
}

export function ArticleContent({ blocks, className }: { blocks: EditorBlock[]; className?: string }) {
  if (!blocks.length) return null;

  const dropCapIndex = blocks[0]?.type === "paragraph" ? 0 : -1;

  return (
    <div
      className={cn(
        // flex + gap (instead of space-y) so heading spacing can be tuned per block
        "flex flex-col gap-5 wrap-break-word text-base leading-[1.85] text-foreground/90 sm:gap-6 sm:text-lg sm:leading-8",
        "[&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_mark]:bg-brand-soft",
        "[&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28 [&_h4]:scroll-mt-28",
        className,
      )}
    >
      {blocks.map((block, i) => (
        <div
          key={block.id ?? i}
          style={{ textAlign: block.tunes?.alignmentTune?.alignment }}
          className={cn(
            // Headings get room above and sit closer to the text they introduce
            block.type === "header" && i > 0 && "mt-4 -mb-1 sm:mt-6 sm:-mb-1.5",
            block.tunes?.textVariant === "call-out" && "rounded-xl bg-brand-soft p-4 sm:p-5",
            block.tunes?.textVariant === "citation" && "text-sm italic text-muted-foreground",
            block.tunes?.textVariant === "details" && "text-sm text-muted-foreground",
          )}
        >
          <Block type={block.type} data={block.data} dropCap={i === dropCapIndex} />
        </div>
      ))}
    </div>
  );
}