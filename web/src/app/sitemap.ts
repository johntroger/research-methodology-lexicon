import { MetadataRoute } from "next";
import { RESEARCH_METHODS } from "@/lib/research-methods-data";
import { getAllTerms } from "@/lib/data-loader";
import { LMS_COURSE_JOIN_CODES } from "@/lib/lms";
import { ACADEMY_BOOKS, AI_RESEARCH_ARTICLES } from "@/lib/academy";
import { SITE_URL } from "@/lib/seo-metadata";
import termLastmod from "@/data/term-lastmod.json";

// Date of the last content change per term, maintained by `npm run sync:data`.
const termDate = (id: string): Date | undefined => {
  const entry = (termLastmod as Record<string, string[]>)[id];
  return entry ? new Date(entry[1]) : undefined;
};

interface RouteDef {
  path: string;
  /** Only set when a real date is known: search engines ignore dates that prove unreliable. */
  lastModified?: Date;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
  includeZh?: boolean;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: RouteDef[] = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/tra-cuu-tu-dien", changeFrequency: "daily", priority: 0.98, includeZh: false },
    { path: "/hoc-vien", changeFrequency: "weekly", priority: 0.95 },
    { path: "/hoc-vien/lo-trinh", changeFrequency: "weekly", priority: 0.92 },
    { path: "/hoc-vien/khoa-hoc", changeFrequency: "weekly", priority: 0.93 },
    ...LMS_COURSE_JOIN_CODES.map((code): RouteDef => ({
      path: `/hoc-vien/khoa-hoc/${code}`,
      changeFrequency: "weekly",
      priority: 0.9,
    })),
    { path: "/hoc-vien/sach", changeFrequency: "weekly", priority: 0.92 },
    ...ACADEMY_BOOKS.map((book): RouteDef => ({
      path: `/hoc-vien/sach/${book.id}`,
      changeFrequency: "monthly",
      priority: 0.88,
    })),
    { path: "/hoc-vien/luyen-tap", changeFrequency: "weekly", priority: 0.93 },
    {
      path: "/hoc-vien/bai-viet",
      lastModified: new Date(Math.max(...AI_RESEARCH_ARTICLES.map((art) => Date.parse(art.updatedAt)))),
      changeFrequency: "weekly",
      priority: 0.92,
    },
    ...AI_RESEARCH_ARTICLES.map((art): RouteDef => ({
      path: `/hoc-vien/bai-viet/${art.slug}`,
      lastModified: new Date(art.updatedAt),
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    { path: "/hoc-vien/giai-phau-q1", changeFrequency: "weekly", priority: 0.92 },
    { path: "/hoc-vien/mau-bieu", changeFrequency: "weekly", priority: 0.91 },
    { path: "/tap-chi", changeFrequency: "daily", priority: 0.94 },
    { path: "/data", changeFrequency: "daily", priority: 0.92 },
    { path: "/phuong-phap-nghien-cuu", changeFrequency: "weekly", priority: 0.94 },
    { path: "/phuong-phap-nghien-cuu/tinh-co-mau", changeFrequency: "weekly", priority: 0.92 },
    { path: "/phuong-phap-nghien-cuu/so-do-dag", changeFrequency: "weekly", priority: 0.9 },
    { path: "/phuong-phap-nghien-cuu/kiem-toan-csv", changeFrequency: "weekly", priority: 0.9 },
    { path: "/phuong-phap-nghien-cuu/so-sanh", changeFrequency: "weekly", priority: 0.9 },
    { path: "/phuong-phap-nghien-cuu/chon-kiem-dinh", changeFrequency: "weekly", priority: 0.91 },
    { path: "/phuong-phap-nghien-cuu/soan-phuong-phap", changeFrequency: "weekly", priority: 0.91 },
    { path: "/ai-nghien-cuu", changeFrequency: "weekly", priority: 0.93 },
    { path: "/ai-nghien-cuu/hoach-dinh", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-nghien-cuu/cong-cu", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-nghien-cuu/prompt", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-nghien-cuu/khai-bao", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-nghien-cuu/cam-nang", changeFrequency: "weekly", priority: 0.9 },
    { path: "/research-lab", changeFrequency: "weekly", priority: 0.94 },
    { path: "/research-lab/frameworks", changeFrequency: "weekly", priority: 0.91 },
    { path: "/research-lab/boolean", changeFrequency: "weekly", priority: 0.91 },
    { path: "/research-lab/data-prisma", changeFrequency: "weekly", priority: 0.91 },
    { path: "/research-lab/screening", changeFrequency: "weekly", priority: 0.91 },
    { path: "/research-lab/synthesis", changeFrequency: "weekly", priority: 0.91 },
    { path: "/research-lab/protocol", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem", changeFrequency: "weekly", priority: 0.94 },
    { path: "/thi-nghiem/khung-nhan-qua", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem/ma-tran-thiet-ke", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem/kich-thich-irb", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem/thu-thap-consort", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem/phan-tich-tuong-tac", changeFrequency: "weekly", priority: 0.91 },
    { path: "/thi-nghiem/dong-goi-q1", changeFrequency: "weekly", priority: 0.91 },
    { path: "/mo-phong", changeFrequency: "weekly", priority: 0.93 },
    { path: "/founder", changeFrequency: "monthly", priority: 0.85 },
    { path: "/hall-of-fame", changeFrequency: "weekly", priority: 0.8 },
    ...RESEARCH_METHODS.map((m): RouteDef => ({
      path: `/phuong-phap-nghien-cuu/${m.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    })),
    ...getAllTerms().map((t): RouteDef => ({
      path: `/tra-cuu-tu-dien/${t.id}`,
      lastModified: termDate(t.id),
      changeFrequency: "monthly",
      priority: 0.78,
      includeZh: Boolean(t.core_definition_zh),
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const r of coreRoutes) {
    const includeZh = r.includeZh !== false;
    const viUrl = `${SITE_URL}${r.path}`;
    const enUrl = `${SITE_URL}/en${r.path}`;
    const zhUrl = `${SITE_URL}/zh${r.path}`;

    const languages: Record<string, string> = {
      vi: viUrl,
      en: enUrl,
    };
    if (includeZh) {
      languages["zh-Hans"] = zhUrl;
    }

    entries.push({
      url: viUrl,
      lastModified: r.lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      alternates: { languages },
    });

    entries.push({
      url: enUrl,
      lastModified: r.lastModified,
      changeFrequency: r.changeFrequency,
      priority: Math.max(0.7, Number((r.priority - 0.03).toFixed(2))),
      alternates: { languages },
    });

    if (includeZh) {
      entries.push({
        url: zhUrl,
        lastModified: r.lastModified,
        changeFrequency: r.changeFrequency,
        priority: Math.max(0.7, Number((r.priority - 0.03).toFixed(2))),
        alternates: { languages },
      });
    }
  }

  return entries;
}
