import type { NextConfig } from "next";
import path from "path";
import mergedTerms from "./src/data/merged-terms.json";

// Dictionary terms that were merged or renamed: old address -> current page.
// encodeURI: requests for non-ASCII ids arrive percent-encoded, so the rule must match that form.
const mergedTermRedirects = Object.entries(mergedTerms).flatMap(([from, to]) =>
  ["", "/en", "/zh"].map((prefix) => ({
    source: encodeURI(`${prefix}/tra-cuu-tu-dien/${from}`),
    destination: `${prefix}/tra-cuu-tu-dien/${to}`,
    permanent: true,
  }))
);

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/gioi-thieu", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/journals", destination: "/tap-chi", permanent: true },
      { source: "/tra-cuu-tap-chi", destination: "/tap-chi", permanent: true },
      { source: "/ai-research", destination: "/ai-nghien-cuu", permanent: true },
      { source: "/research-methods", destination: "/phuong-phap-nghien-cuu", permanent: true },
      { source: "/marketing-lab", destination: "/research-lab", permanent: true },
      { source: "/marketing-lab/pcc", destination: "/research-lab/frameworks", permanent: true },
      { source: "/marketing-lab/:path*", destination: "/research-lab/:path*", permanent: true },
      { source: "/database-lab", destination: "/research-lab/data-prisma", permanent: true },
      { source: "/en/marketing-lab", destination: "/en/research-lab", permanent: true },
      { source: "/en/marketing-lab/pcc", destination: "/en/research-lab/frameworks", permanent: true },
      { source: "/en/marketing-lab/:path*", destination: "/en/research-lab/:path*", permanent: true },
      { source: "/en/database-lab", destination: "/en/research-lab/data-prisma", permanent: true },
      { source: "/zh/marketing-lab", destination: "/zh/research-lab", permanent: true },
      { source: "/zh/marketing-lab/pcc", destination: "/zh/research-lab/frameworks", permanent: true },
      { source: "/zh/marketing-lab/:path*", destination: "/zh/research-lab/:path*", permanent: true },
      { source: "/zh/database-lab", destination: "/zh/research-lab/data-prisma", permanent: true },
      ...mergedTermRedirects,
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // ":path+" so this covers the JSON files but not the /data page itself.
        source: "/data/:path+",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
