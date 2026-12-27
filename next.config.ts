import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Hostinger's build server blocks the local connection that the CSS step uses by default.
    turbopackPluginRuntimeStrategy: "workerThreads",
    // The site has two root layouts, English and Hindi, so the 404 page is `src/app/global-not-found.tsx`.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // One address for every page, whichever way the domain is typed.
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "www.codecrewlabs.online" }], destination: "https://codecrewlabs.online/:path*", permanent: true }];
  },
  // AI tools that ask for Markdown get the homepage as Markdown. Browsers never ask for it.
  async rewrites() {
    return { beforeFiles: [{ source: "/", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }], destination: "/index.md" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      // Hostinger's temporary test address stays out of Google. The real domain never matches this.
      { source: "/:path*", has: [{ type: "host", value: ".*\\.hostingersite\\.com" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/",
        headers: [{ key: "Link", value: '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"' }],
      },
      {
        source: "/:folder(market|bhaktinagari|clipgenius|brand)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;
