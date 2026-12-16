/* eslint-disable @typescript-eslint/no-explicit-any */

export type EditorBlock = { id?: string; type: string; data: any; tunes?: any };
export type TocItem = { id: string; text: string; level: number };
export type PreparedArticle = { blocks: EditorBlock[]; toc: TocItem[] };

const ENTITIES: Record<string, string> = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
};

export function stripHtml(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&(nbsp|amp|quot|#39|apos|lt|gt);/g, (m) => ENTITIES[m] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text: string) {
  return (
    text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "section"
  );
}

const RAW_HEADING = /<(h[2-4])(\s[^>]*)?>([\s\S]*?)<\/\1>/gi;

/**
 * Gives every heading a unique id and collects the table of contents.
 * Works for Editor.js "header" blocks AND <h2>–<h4> inside "raw" HTML blocks.
 * The TOC lists only the top heading level used in the article.
 */
export function prepareArticle(content: unknown): PreparedArticle {
  const source = (content as { blocks?: unknown } | null)?.blocks;
  const input: EditorBlock[] = Array.isArray(source)
    ? source.filter(
        (b): b is EditorBlock => !!b && typeof b === "object" && typeof (b as EditorBlock).type === "string",
      )
    : [];

  const used = new Map<string, number>();
  const found: TocItem[] = [];

  const unique = (base: string) => {
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };

  const blocks = input.map((block) => {
    if (block.type === "header") {
      const text = stripHtml(String(block.data?.text ?? ""));
      if (!text) return block;
      const level = Math.min(Math.max(Number(block.data?.level) || 2, 2), 6);
      const id = unique(slugify(text));
      found.push({ id, text, level });
      return { ...block, data: { ...block.data, anchor: id } };
    }

    if (block.type === "raw" && typeof block.data?.html === "string") {
      const html = (block.data.html as string).replace(
        RAW_HEADING,
        (match: string, tag: string, attrs: string | undefined, inner: string) => {
          const text = stripHtml(inner);
          if (!text) return match;

          const existing = /\sid\s*=\s*["']([^"']+)["']/i.exec(attrs ?? "")?.[1];
          const id = existing ?? unique(slugify(text));
          if (existing) used.set(existing, (used.get(existing) ?? 0) + 1);

          found.push({ id, text, level: Number(tag[1]) });
          return existing ? match : `<${tag} id="${id}"${attrs ?? ""}>${inner}</${tag}>`;
        },
      );
      return { ...block, data: { ...block.data, html } };
    }

    return block;
  });

  const top = found.length ? Math.min(...found.map((item) => item.level)) : 0;
  return { blocks, toc: found.filter((item) => item.level === top) };
}