import { MetadataRoute } from "next";
import { getAllTerms, getAllAcronyms } from "@/lib/data-loader";
import { RESEARCH_METHODS } from "@/lib/research-methods-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vnresearch-dictionary.vercel.app";
  const now = new Date();

  // 1. Các trang tĩnh cố định
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tra-cuu-tu-dien`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/founder`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/home`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gioi-thieu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hall-of-fame`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tap-chi`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/journals`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/data`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/marketing-lab`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/database-lab`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu/hoach-dinh`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu/cong-cu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu/prompt`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu/khai-bao`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-nghien-cuu/cam-nang`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-research`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      url: `${baseUrl}/phuong-phap-nghien-cuu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.94,
    },
    {
      url: `${baseUrl}/research-methods`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.89,
    },
    ...RESEARCH_METHODS.map((m) => ({
      url: `${baseUrl}/phuong-phap-nghien-cuu/${m.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/my-contributions`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  // 1b. Phiên bản Tiếng Anh (/en/...) và Tiếng Trung (/zh/...) cho các trang tĩnh chính
  // Ghi chú: Không đưa /zh/tra-cuu-tu-dien vào sitemap vì kho từ điển ZH sẽ triển khai ở giai đoạn sau.
  const enPaths = [
    "",
    "/tra-cuu-tu-dien",
    "/founder",
    "/tap-chi",
    "/data",
    "/marketing-lab",
    "/ai-nghien-cuu",
    "/ai-nghien-cuu/hoach-dinh",
    "/ai-nghien-cuu/cong-cu",
    "/ai-nghien-cuu/prompt",
    "/ai-nghien-cuu/khai-bao",
    "/ai-nghien-cuu/cam-nang",
    "/phuong-phap-nghien-cuu",
  ];
  const zhPaths = enPaths.filter((p) => p !== "/tra-cuu-tu-dien");

  const localeRoutes: MetadataRoute.Sitemap = [
    ...enPaths.map((p) => ({
      url: `${baseUrl}/en${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 0.95 : 0.85,
    })),
    ...zhPaths.map((p) => ({
      url: `${baseUrl}/zh${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 0.95 : 0.85,
    })),
  ];

  // 2. Toàn bộ 1,874 mục từ học thuật (Deep link tra cứu chuẩn SEO)
  const terms = getAllTerms();
  const termRoutes: MetadataRoute.Sitemap = terms.map((term) => ({
    url: `${baseUrl}/tra-cuu-tu-dien?term=${encodeURIComponent(term.id)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: term.is_flagship || term.tier === "flagship" ? 0.9 : 0.7,
  }));

  // 3. Toàn bộ từ viết tắt học thuật (Acronyms)
  const acronyms = getAllAcronyms();
  const acronymRoutes: MetadataRoute.Sitemap = Object.keys(acronyms).map((key) => {
    const slug = `acronym-${key.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
    return {
      url: `${baseUrl}/tra-cuu-tu-dien?term=${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...localeRoutes, ...termRoutes, ...acronymRoutes];
}
