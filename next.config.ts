import type { NextConfig } from "next";

// Same rule as DEFAULT_LOCALE in lib/i18n.ts.
const defaultLocale = process.env.NEXT_PUBLIC_SITE_LOCALE === "fr" ? "fr" : "en";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Inline the (small, Tailwind) stylesheet into <head> so it isn't a render-blocking request.
    inlineCss: true,
  },
  cacheComponents: true,
  // API routes are not pages: keep them out of search results (robots.txt also disallows them).
  async headers() {
    return [{ source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // An unknown "file" such as /nope.png would otherwise match app/[lang] and serve a copy of the home
  // page with status 200. afterFiles runs once real files are ruled out, before dynamic routes.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [{ source: "/:file([^/]+\\.[^/]+)/:path*", destination: `/${defaultLocale}/not-found` }],
      fallback: [],
    };
  },
  images: {
    // Sanity images are served by Sanity's CDN directly; see lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Object form without `search`: Sanity image URLs always carry query params (?w=…&auto=format).
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    // Drop Next's legacy polyfills for modern browsers (Lighthouse "Legacy JavaScript"); see lib/polyfills.js.
    resolveAlias: {
      "../build/polyfills/polyfill-module": { browser: "./lib/polyfills.js" },
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
