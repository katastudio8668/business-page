import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Never ship browser source maps: the production bundle stays
  // minified and cannot be mapped back to readable source in DevTools.
  productionBrowserSourceMaps: false,
  compiler: {
    // Strip console.* from production (the clone-guard copyright
    // banner uses console.warn, which is kept on purpose).
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            // Framing / embedding / form hijack hardening. A full
            // script-src CSP is intentionally not set here: Next.js
            // inline bootstrap would need nonces, and a
            // weak 'unsafe-inline' policy would only pretend to help.
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self' mailto:",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), display-capture=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
      {
        // Visual assets are not meant to be indexed or hotlinked as
        // standalone images; the page and its text stay indexable.
        source: "/images/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, noimageindex" },
          // Filenames are stable rather than content-hashed, so use a
          // bounded 30-day cache (the Lighthouse efficient-cache
          // threshold) with stale revalidation instead of immutable.
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" },
        ],
      },
      {
        // The sanctioned machine-readable channels for AI/search:
        // structured JSON content first, plain text second.
        source: "/content.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
      {
        source: "/ai.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
    ];
  },
};
export default nextConfig;
