"use client";

/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import { cn } from "@/lib/utils";

const html = (value?: string) => ({ __html: value ?? "" });

function List({ items, style }: { items: any[]; style?: string }) {
  const Tag = style === "ordered" ? "ol" : "ul";
  const check = style === "checklist";

  return (
    <Tag className={cn("space-y-2 pl-6", check ? "list-none pl-1" : style === "ordered" ? "list-decimal" : "list-disc")}>
      {items.map((item, i) => {
        const text = typeof item === "string" ? item : (item.content ?? item.text);
        const checked = item.checked ?? item.meta?.checked;
        return (
          <li key={i}>
            {check && <input type="checkbox" checked={!!checked} readOnly className="mr-2 accent-brand" />}
            <span dangerouslySetInnerHTML={html(text)} />
            {item.items?.length > 0 && <List items={item.items} style={style} />}
          </li>
        );
      })}
    </Tag>
  );
}

function Block({ type, data }: { type: string; data: any }) {
  switch (type) {
    case "paragraph":
      return <p dangerouslySetInnerHTML={html(data.text)} />;

    case "header": {
      const level = Math.min(Math.max(data.level || 2, 1), 6);
      const Tag = `h${level}` as "h2";
      const size = ["text-4xl", "text-3xl", "text-2xl", "text-xl", "text-lg", "text-base"][level - 1];
      return <Tag className={cn("pt-4 font-bold tracking-tight", size)} dangerouslySetInnerHTML={html(data.text)} />;
    }

    case "list":
    case "nestedlist":
      return <List items={data.items ?? []} style={data.style} />;

    case "checklist":
      return <List items={data.items ?? []} style="checklist" />;

    case "image":
      return data.file?.url ? (
        <figure>
          <img src={data.file.url} alt={data.caption || "Article image"} className="w-full rounded-2xl border border-border" />
          {data.caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground" dangerouslySetInnerHTML={html(data.caption)} />}
        </figure>
      ) : null;

    case "quote":
      return (
        <blockquote className="rounded-r-xl border-l-4 border-brand bg-muted/40 p-5 italic">
          <p dangerouslySetInnerHTML={html(data.text)} />
          {data.caption && <footer className="mt-2 text-sm not-italic text-muted-foreground" dangerouslySetInnerHTML={html(data.caption)} />}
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
        <pre className="overflow-x-auto rounded-xl border border-border bg-muted/50 p-5 text-sm leading-7">
          <code>{data.code}</code>
        </pre>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {data.content?.map((row: string[], r: number) => (
                <tr key={r} className={cn("border-b border-border last:border-0", r === 0 && data.withHeadings && "bg-muted font-semibold")}>
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3" dangerouslySetInnerHTML={html(cell)} />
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
          <iframe src={data.embed} title={data.caption || data.service} allowFullScreen className="aspect-video w-full rounded-2xl border border-border" />
          {data.caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground" dangerouslySetInnerHTML={html(data.caption)} />}
        </figure>
      );

    case "linkTool":
      return (
        <a href={data.link} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-border bg-card p-4 hover:border-brand">
          <span className="block font-semibold text-brand">{data.meta?.title || data.link}</span>
          {data.meta?.description && <span className="block text-sm text-muted-foreground">{data.meta.description}</span>}
        </a>
      );

    case "attaches":
      return (
        <a href={data.file?.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-border p-4 font-medium text-brand">
          {data.title || data.file?.name || "Download file"}
        </a>
      );

    case "raw":
      return <div className="overflow-x-auto" dangerouslySetInnerHTML={html(data.html)} />;

    default:
      return null;
  }
}

export function ArticlePreviewer({ content }: { content: { blocks?: any[] } }) {
  if (!content?.blocks?.length) {
    return <p className="py-16 text-center text-muted-foreground">Start writing to see the preview.</p>;
  }

  return (
    <article className="space-y-6 wrap-break-word text-lg leading-8 text-foreground [&_a]:text-brand [&_a]:underline [&_code]:font-mono [&_mark]:bg-brand-soft">
      {content.blocks.map((block, i) => (
        <div
          key={block.id ?? i}
          style={{ textAlign: block.tunes?.alignmentTune?.alignment }}
          className={cn(
            block.tunes?.textVariant === "call-out" && "rounded-xl bg-brand-soft p-4",
            block.tunes?.textVariant === "citation" && "text-sm italic text-muted-foreground",
            block.tunes?.textVariant === "details" && "text-sm text-muted-foreground",
          )}
        >
          <Block type={block.type} data={block.data} />
        </div>
      ))}
    </article>
  );
}