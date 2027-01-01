import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "../globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { LanguageProvider } from "@/lib/i18n";
import { AiConfigProvider } from "@/lib/ai-config";
import {
  getHtmlLang,
  getOgLocale,
  getRequestLang,
  SITE_URL,
} from "@/lib/seo-metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "vietnamese"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
});

// Every locale is prerendered. src/proxy.ts maps public URLs onto this segment.
export function generateStaticParams() {
  return [{ lang: "vi" }, { lang: "en" }, { lang: "zh" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLang();

  const metaByLocale = {
    vi: {
      title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học | Research Methodology Ecosystem",
      description:
        "Nền tảng học thuật mở về phương pháp nghiên cứu khoa học: Tra cứu từ điển thuật ngữ chuẩn Q1, thẩm định tạp chí Scopus/WoS/HĐGSNN, kho dữ liệu mở và trích dẫn APA 7th / BibTeX.",
      siteName: "Hệ sinh thái Phương pháp Nghiên cứu",
    },
    en: {
      title: "Research Methodology Ecosystem | Open Academic Platform",
      description:
        "Open academic platform for scientific research methodology: Q1 methodology lexicon, Scopus/WoS/ABDC/HDGSNN journal verification, open research datasets, AI research hub, and APA 7th / BibTeX citations.",
      siteName: "Research Methodology Ecosystem",
    },
    zh: {
      title: "科研方法生态系统 | 开放学术研究平台",
      description:
        "开放式科学研究方法平台：涵盖 Scopus/WoS/ABDC 期刊核验、1,000+ 开放科研数据集、32 种主流研究方法、AI 科研工具与合规声明，以及 APA 7th / BibTeX 引用规范。",
      siteName: "科研方法生态系统",
    },
  }[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: metaByLocale.title,
    description: metaByLocale.description,
    keywords: [
      "Research Methodology Ecosystem",
      "Scopus",
      "WoS",
      "ABDC",
      "APA 7th",
      "BibTeX",
      "Open Research Datasets",
      "Journal Verification",
    ],
    authors: [{ name: "Research Methodology Ecosystem Editorial Board" }],
    openGraph: {
      title: metaByLocale.title,
      description: metaByLocale.description,
      type: "website",
      locale: getOgLocale(locale),
      siteName: metaByLocale.siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: metaByLocale.title,
      description: metaByLocale.description,
    },
    alternates: {
      canonical: locale === "vi" ? "/" : `/${locale}`,
      languages: {
        vi: "/",
        en: "/en",
        "zh-Hans": "/zh",
        "x-default": "/",
      },
    },
    verification: {
      google: "EWkHVVv_sCFv6T_iAX4S3VSWh7NT9LVN2CI10p5SGls",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  // Only paths the proxy skips (missing files, unknown /api routes) can reach another value.
  const { lang } = await params;
  if (lang !== "vi" && lang !== "en" && lang !== "zh") notFound();

  const locale = await getRequestLang();
  const htmlLang = getHtmlLang(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Research Methodology Ecosystem",
    url: SITE_URL,
    description:
      locale === "zh"
        ? "开放式科学研究方法平台，集成期刊核验、开放数据集、研究方法与 AI 科研工具。"
        : locale === "en"
          ? "Open academic platform for research methodology, journal verification, open datasets, and AI research workflows."
          : "Nền tảng học thuật mở về phương pháp nghiên cứu khoa học chuẩn mực quốc tế, tích hợp từ điển thuật ngữ Q1, thẩm định tạp chí và kho dữ liệu mở.",
    inLanguage: ["vi", "en", "zh-CN"],
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "researcher",
    },
  };

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname||"/";document.documentElement.lang=/^\\/zh(\\/|$)/i.test(p)?"zh-CN":/^\\/en(\\/|$)/i.test(p)?"en":"vi";var t=localStorage.getItem("rv_theme");var m=document.querySelector('meta[name="color-scheme"]');if(t==="dark"||t==="light"){if(m)m.content=t;}else if(m){m.content="light dark";}var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {locale !== "zh" && <GoogleAnalytics />}
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <LanguageProvider initialLanguage={locale}>
          <AiConfigProvider>{children}</AiConfigProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
