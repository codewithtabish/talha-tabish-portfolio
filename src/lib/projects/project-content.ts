export type ProjectBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; title?: string; items: string[] }
  | { type: "image"; url: string; alt: string; caption?: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function isSafeImageUrl(url: string) {
  return url.startsWith("/") || /^https?:\/\//i.test(url);
}

/** Safely turns the untyped Project.content JSON into typed blocks. Invalid blocks are skipped. */
export function parseProjectContent(raw: unknown): ProjectBlock[] {
  if (!Array.isArray(raw)) return [];

  const blocks: ProjectBlock[] = [];

  for (const item of raw) {
    if (!isRecord(item)) continue;

    switch (item.type) {
      case "heading": {
        const text = str(item.text);
        if (text) blocks.push({ type: "heading", text });
        break;
      }
      case "paragraph": {
        const text = str(item.text);
        if (text) blocks.push({ type: "paragraph", text });
        break;
      }
      case "list": {
        const items = Array.isArray(item.items)
          ? item.items.map(str).filter((v): v is string => Boolean(v))
          : [];
        if (items.length > 0) {
          blocks.push({ type: "list", title: str(item.title), items });
        }
        break;
      }
      case "image": {
        const url = str(item.url);
        if (url && isSafeImageUrl(url)) {
          blocks.push({
            type: "image",
            url,
            alt: str(item.alt) ?? "",
            caption: str(item.caption),
          });
        }
        break;
      }
    }
  }

  return blocks;
}