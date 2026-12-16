/**
 * Animated shimmer placeholder for next/image.
 *
 * Usage: <Image placeholder={shimmer(400, 300)} ... />
 *
 * It uses semi-transparent colours, so it sits on top of the wrapper's
 * own background (bg-muted) and works in both light and dark mode.
 */
export function shimmer(width: number, height: number): `data:image/${string}` {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stop-color="#ffffff" stop-opacity="0"/><stop offset="50%" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><rect width="${width}" height="${height}" fill="#808080" fill-opacity="0.12"/><rect y="0" width="${width}" height="${height}" fill="url(#s)"><animate attributeName="x" from="-${width}" to="${width}" dur="1.3s" repeatCount="indefinite"/></rect></svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Ready-made placeholders for the common shapes on the site */
export const SHIMMER_16_9 = shimmer(160, 90);
export const SHIMMER_4_3 = shimmer(160, 120);
export const SHIMMER_4_5 = shimmer(160, 200);