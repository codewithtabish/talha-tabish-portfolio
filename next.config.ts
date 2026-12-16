// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components: required for "use cache", cacheLife and cacheTag.
  cacheComponents: true,

  // Prefetch one reusable App Shell per route, so navigation feels instant.
  partialPrefetching: true,

  // Extra time for static generation of heavy pages.
  staticPageGenerationTimeout: 120,

  // Don't advertise the framework in response headers.
  poweredByHeader: false,

  experimental: {
    serverActions: {
      // Default is 1 MB. Large enough for rich blog content + images.
      bodySizeLimit: "10mb",
    },
  },

  images: {
    // WebP only: encodes several times faster than AVIF, so the first
    // (uncached) request for each image size is much quicker.
    formats: ["image/webp"],

    // Allowlist of quality values. Any other value is snapped to the
    // closest one, so nobody can create endless variants via the URL.
    qualities: [60, 70, 75],

    // Optimized images stay cached for 1 year. There is no way to purge
    // this cache, so always upload a changed image under a NEW URL.
    minimumCacheTTL: 60 * 60 * 24 * 365,

    // Widths the optimizer may produce. Fewer widths = more cache hits.
    // deviceSizes: full-width images. imageSizes: cards and thumbnails.
    deviceSizes: [480, 768, 1024, 1280, 1600],
    imageSizes: [32, 64, 128, 256, 400],

    // Follow at most 3 redirects when fetching a remote image.
    maximumRedirects: 3,

    // Remote images over HTTPS only. Private/local network addresses stay
    // blocked (Next.js 16 default), which protects against SSRF attacks.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;