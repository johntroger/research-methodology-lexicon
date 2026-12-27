import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://vnresearch-dictionary.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/moderation"],
      },
      {
        userAgent: [
          "Bytespider",
          "CCBot",
          "GPTBot",
          "ClaudeBot",
          "Amazonbot",
          "PetalBot",
          "Meta-ExternalAgent",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
