import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Hostinger's build server blocks the local connection that the CSS step uses by default.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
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
        source: "/:folder(hero|bhaktinagari|clipgenius|brand)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;
