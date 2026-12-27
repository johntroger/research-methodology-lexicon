import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { LanguageProvider } from "@/lib/i18n";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://vnresearch-dictionary.vercel.app"),
  title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học | Research Methodology Ecosystem",
  description: "Nền tảng học thuật mở về phương pháp nghiên cứu khoa học: Tra cứu từ điển thuật ngữ chuẩn Q1, thẩm định tạp chí Scopus/WoS/HĐGSNN, kho dữ liệu mở và trích dẫn APA 7th / BibTeX.",
  keywords: [
    "Phương pháp nghiên cứu khoa học",
    "Hệ sinh thái Phương pháp Nghiên cứu",
    "Research Methodology Ecosystem",
    "Từ điển phương pháp nghiên cứu",
    "Thẩm định tạp chí Scopus WoS",
    "Kho dữ liệu mở nghiên cứu",
    "APA 7th",
    "BibTeX",
    "Luận án tiến sĩ"
  ],
  authors: [{ name: "Research Methodology Ecosystem Editorial Board" }],
  openGraph: {
    title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học",
    description: "Nền tảng phương pháp nghiên cứu khoa học chuẩn mực quốc tế: Tra cứu từ điển thuật ngữ Q1, thẩm định tạp chí và kho dữ liệu mở.",
    type: "website",
    locale: "vi_VN",
    siteName: "Hệ sinh thái Phương pháp Nghiên cứu"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học",
    description: "Tra cứu thuật ngữ phương pháp nghiên cứu Q1, thẩm định tạp chí khoa học và kho dữ liệu mở."
  },
  alternates: {
    canonical: "/",
    languages: {
      vi: "/",
      en: "/en",
      "zh-Hans": "/zh",
      "x-default": "/",
    },
  },
  verification: {
    google: "EWkHVVv_sCFv6T_iAX4S3VSWh7NT9LVN2CI10p5SGls",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Hệ sinh thái Phương pháp Nghiên cứu Khoa học (Research Methodology Ecosystem)",
    "url": "https://vnresearch-dictionary.vercel.app",
    "description": "Nền tảng học thuật mở về phương pháp nghiên cứu khoa học song ngữ Anh - Việt chuẩn mực quốc tế, tích hợp từ điển thuật ngữ Q1, thẩm định tạp chí và kho dữ liệu mở.",
    "inLanguage": ["vi", "en", "zh-CN"],
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "researcher"
    }
  };

  return (
    <html
      lang="vi"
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
        <GoogleAnalytics />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
