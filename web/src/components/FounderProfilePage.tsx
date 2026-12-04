"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  Moon,
  Sparkles,
  Sun,
  UserCheck,
  FileText,
  Compass
} from "lucide-react";

const RESEARCH_KEYWORDS = [
  "Digital Marketing",
  "Digital Economy",
  "E-Commerce",
  "Consumer Behavior",
  "Social Media Marketing",
  "Search Engine Optimization (SEO)",
  "Blockchain & Digital Assets",
  "AI & Marketing Automation",
  "Higher Education Accreditation"
];

const CAREER_TIMELINE = [
  {
    period: "2025 – Hiện tại",
    periodEn: "2025 – Present",
    roleVi: "Phó Trưởng bộ môn Kinh tế số",
    roleEn: "Deputy Head of Digital Economics Department",
    org: "Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành (NTTU)",
    orgEn: "Faculty of Business Administration, Nguyen Tat Thanh University (NTTU)",
    type: "academic"
  },
  {
    period: "2022 – Hiện tại",
    periodEn: "2022 – Present",
    roleVi: "Giảng viên cơ hữu ngành Digital Marketing",
    roleEn: "Full-time Lecturer in Digital Marketing",
    org: "Khoa Quản trị Kinh doanh, Trường Đại học Nguyễn Tất Thành (NTTU)",
    orgEn: "Faculty of Business Administration, Nguyen Tat Thanh University (NTTU)",
    type: "academic"
  },
  {
    period: "2021 – Hiện tại",
    periodEn: "2021 – Present",
    roleVi: "Nhà sáng lập & Biên tập viên",
    roleEn: "Founder & Editor",
    org: "VNEconomics — Nền tảng Nghiên cứu & Giáo dục Kinh tế số",
    orgEn: "VNEconomics — Research & Educational Platform",
    type: "founder"
  },
  {
    period: "2021 – 2022",
    periodEn: "2021 – 2022",
    roleVi: "Senior Digital Marketing Specialist",
    roleEn: "Senior Digital Marketing Specialist",
    org: "KPMG Vietnam (Marketing & Communications)",
    orgEn: "KPMG Vietnam (Marketing & Communications)",
    type: "industry"
  },
  {
    period: "2020 – 2021",
    periodEn: "2020 – 2021",
    roleVi: "Digital Marketing & Association Specialist",
    roleEn: "Digital Marketing & Association Specialist",
    org: "VeXeRe Joint Stock Company (SaaS & Platform)",
    orgEn: "VeXeRe Joint Stock Company (SaaS & Platform)",
    type: "industry"
  },
  {
    period: "2017 – 2020",
    periodEn: "2017 – 2020",
    roleVi: "Senior Digital Planning Officer",
    roleEn: "Senior Digital Planning Officer",
    org: "Chailease International Leasing Co., Ltd.",
    orgEn: "Chailease International Leasing Co., Ltd.",
    type: "industry"
  },
  {
    period: "2016 – 2017",
    periodEn: "2016 – 2017",
    roleVi: "Marketing Executive",
    roleEn: "Marketing Executive",
    org: "Prime Group",
    orgEn: "Prime Group",
    type: "industry"
  }
];

const EDUCATION_LIST = [
  {
    period: "2014 – 2017",
    degreeVi: "Thạc sĩ Quản trị Kinh doanh (MBA)",
    degreeEn: "Master of Business Administration (MBA)",
    schoolVi: "Trường Đại học Kinh tế TP. Hồ Chí Minh (UEH)",
    schoolEn: "University of Economics Ho Chi Minh City (UEH)",
    deptVi: "Khoa Quản trị Kinh doanh",
    deptEn: "School of Business Administration"
  },
  {
    period: "2010 – 2014",
    degreeVi: "Cử nhân Quản trị Kinh doanh",
    degreeEn: "Bachelor of Business Administration & Management",
    schoolVi: "Trường Đại học Kinh tế TP. Hồ Chí Minh (UEH)",
    schoolEn: "University of Economics Ho Chi Minh City (UEH)",
    deptVi: "Khoa Quản trị Kinh doanh",
    deptEn: "School of Business Administration"
  }
];

const PUBLICATIONS = [
  {
    year: "2026",
    typeVi: "Sách chuyên khảo",
    typeEn: "Book",
    title: "Thập kỷ Tài sản số Việt Nam: Pháp lý, Quản trị, Giáo dục, Marketing",
    venueVi: "Xuất bản phẩm học thuật & chính sách",
    venueEn: "Academic & Policy Publication",
    doi: ""
  },
  {
    year: "2023",
    typeVi: "Chương sách",
    typeEn: "Book Chapter",
    title: "Chapter 9: Digital Marketing",
    venueVi: "Principles of Marketing (Giáo trình Nguyên lý Marketing)",
    venueEn: "Principles of Marketing (Giáo trình Nguyên lý Marketing)",
    doi: ""
  },
  {
    year: "2022",
    typeVi: "Bài báo khoa học",
    typeEn: "Journal Article",
    title: "Ứng dụng mạng xã hội trong việc định hướng dư luận sinh viên tại các trường đại học ở Việt Nam",
    venueVi: "Tạp chí Khoa học và Công nghệ - Trường Đại học Nguyễn Tất Thành",
    venueEn: "Journal of Science and Technology - Nguyen Tat Thanh University",
    doi: "10.55401/75z0j675"
  }
];

export default function FounderProfilePage() {
  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("rv_lexicon_mode");
      if (savedLang === "en" || savedLang === "vi") {
        setLanguageMode(savedLang);
      }
      const savedTheme = localStorage.getItem("rv_theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initialDark = savedTheme === "dark" || (!savedTheme && prefersDark);
      setIsDarkMode(initialDark);
      if (initialDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, []);

  const handleToggleLanguage = (mode: "vi" | "en") => {
    setLanguageMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("rv_lexicon_mode", mode);
    }
  };

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (typeof window !== "undefined") {
      localStorage.setItem("rv_theme", nextDark ? "dark" : "light");
      if (nextDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  const isEn = languageMode === "en";

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="w-full min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#070B14]/90 backdrop-blur-md px-4 sm:px-6 xl:px-10 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/home"
              className="flex items-center gap-2.5 group"
              title={isEn ? "Back to Home (/home)" : "Quay lại Trang chủ (/home)"}
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-sm overflow-hidden p-0.5 shrink-0">
                <img
                  src="/images/logo.png"
                  alt="VNEconomics Research Methodology Lexicon"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="whitespace-nowrap">
                <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-blue-400 block uppercase leading-none mb-0.5">
                  Founder &amp; Lead Editor
                </span>
                <span className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight block leading-tight">
                  {isEn ? "Tran Thanh Tung, MBA" : "ThS. Trần Thanh Tùng"}
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/home"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition whitespace-nowrap"
            >
              <ArrowLeft size={14} />
              <span>{isEn ? "Home" : "Trang chủ"}</span>
            </Link>

            <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-900/80 text-xs font-semibold whitespace-nowrap">
              <button
                onClick={() => handleToggleLanguage("vi")}
                className={`px-2.5 py-1 rounded-md transition flex items-center gap-1.5 cursor-pointer ${
                  !isEn ? "bg-white dark:bg-blue-600 text-blue-700 dark:text-white shadow-xs font-bold" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <span>🇻🇳</span>
                <span className="hidden sm:inline">Tiếng Việt</span>
              </button>
              <button
                onClick={() => handleToggleLanguage("en")}
                className={`px-2.5 py-1 rounded-md transition flex items-center gap-1.5 cursor-pointer ${
                  isEn ? "bg-blue-600 text-white shadow-xs font-bold" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Globe size={13} />
                <span className="hidden sm:inline">English</span>
              </button>
            </div>

            <button
              onClick={handleToggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shadow-2xs shrink-0"
              title={isDarkMode ? (isEn ? "Switch to Light Mode" : "Chuyển sang Chế độ Sáng") : (isEn ? "Switch to Dark Mode" : "Chuyển sang Chế độ Tối")}
              aria-label="Toggle theme mode"
            >
              {isDarkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-slate-600" />}
            </button>

            <Link
              href={`/?lang=${languageMode}`}
              className="px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 shadow-md shadow-blue-900/20 shrink-0 whitespace-nowrap"
            >
              <span>{isEn ? "Dictionary (/)" : "Vào Từ điển (/)"}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1 px-4 sm:px-8 xl:px-12 py-10 sm:py-14">
          <div className="max-w-5xl mx-auto space-y-10">
            {/* HERO PROFILE CARD */}
            <section className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/60 dark:shadow-2xl overflow-hidden">
              <div className="h-28 sm:h-36 bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_60%)]" />
                <div className="absolute top-4 right-5 flex items-center gap-2">
                  <a
                    href="https://orcid.org/0009-0003-9206-916X"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-mono font-semibold shadow-sm hover:bg-white transition"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A6CE39] inline-block" />
                    <span>ORCID: 0009-0003-9206-916X</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="px-6 sm:px-10 pb-8">
                <div className="flex flex-col md:flex-row gap-6 md:items-end -mt-14 sm:-mt-16 mb-6 relative z-10">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-4 border-white dark:border-slate-900 shadow-lg overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src="/images/founder.jpg"
                      alt="ThS. Trần Thanh Tùng - Admin & Founder"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 pt-2 md:pb-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        <UserCheck size={12} />
                        <span>{isEn ? "Founder & Website Administrator" : "Nhà sáng lập & Quản trị Hệ thống"}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        <Building2 size={12} />
                        <span>NTTU · VNEconomics</span>
                      </span>
                    </div>

                    <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {isEn ? "Tran Thanh Tung, MBA" : "ThS. Trần Thanh Tùng (Tung Tran)"}
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1 font-medium">
                      {isEn
                        ? "Deputy Head of Digital Economics Department & Lecturer in Digital Marketing, Nguyen Tat Thanh University"
                        : "Phó Trưởng bộ môn Kinh tế số · Giảng viên Digital Marketing, Trường Đại học Nguyễn Tất Thành (NTTU)"}
                    </p>
                  </div>
                </div>

                {/* Quick Contact & Academic Profiles */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href="mailto:tran.tung@ntt.edu.vn"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-700 dark:hover:text-blue-300 border border-slate-200 dark:border-slate-700 transition"
                  >
                    <Mail size={13} />
                    <span>tran.tung@ntt.edu.vn</span>
                  </a>
                  <a
                    href="https://orcid.org/0009-0003-9206-916X"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-lime-50 dark:bg-lime-950/40 text-lime-800 dark:text-lime-300 hover:bg-lime-100 dark:hover:bg-lime-900/50 border border-lime-200 dark:border-lime-800 transition"
                  >
                    <span>ORCID</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href="https://scholar.google.com/citations?user=e-69HSYAAAAJ&hl=en"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 transition"
                  >
                    <GraduationCap size={13} />
                    <span>Google Scholar</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/tranthanhtung37/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 transition"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href="https://vneconomics.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 transition"
                  >
                    <Globe size={13} />
                    <span>VNEconomics.com</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href="https://fba.ntt.edu.vn/kinh-te-so/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 transition"
                  >
                    <Building2 size={13} />
                    <span>{isEn ? "NTTU Digital Economics" : "Bộ môn Kinh tế số NTTU"}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </section>

            {/* BIOGRAPHY & RESEARCH INTERESTS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                  <BookOpen size={15} />
                  <span>{isEn ? "Academic & Professional Biography" : "Tiểu sử Học thuật & Chuyên môn"}</span>
                </div>

                {isEn ? (
                  <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <p>
                      <strong>Tran Thanh Tung, MBA</strong>, is the Deputy Head of the Digital Economics Department and a full-time Lecturer in the Faculty of Business Administration at <strong>Nguyen Tat Thanh University (NTTU)</strong>, Ho Chi Minh City, Vietnam. He holds a Master of Business Administration (MBA) and a Bachelor of Business Administration from the <strong>University of Economics Ho Chi Minh City (UEH)</strong>.
                    </p>
                    <p>
                      Prior to his academic career, he accumulated over a decade of industry leadership experience in digital marketing, marketing strategy, and CRM/analytics at leading multinational and technology enterprises, including <strong>KPMG Vietnam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong>, and <strong>Prime Group</strong>.
                    </p>
                    <p>
                      At NTTU, he leads curriculum design for the Digital Economy program and actively contributes to higher education quality assurance and program accreditations (MOET Circulars 04 &amp; 17, and UPM standards). He is also the Founder of <strong>VNEconomics</strong> (vneconomics.com) and the <strong>Research Methodology Lexicon</strong>, open educational platforms dedicated to digital economics, emerging technologies, and rigorous empirical research.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <p>
                      <strong>ThS. Trần Thanh Tùng</strong> hiện là Phó Trưởng bộ môn Kinh tế số và Giảng viên cơ hữu tại Khoa Quản trị Kinh doanh, <strong>Trường Đại học Nguyễn Tất Thành (NTTU)</strong>, TP. Hồ Chí Minh. Ông tốt nghiệp Thạc sĩ Quản trị Kinh doanh (MBA) và Cử nhân Quản trị Kinh doanh tại <strong>Trường Đại học Kinh tế TP. Hồ Chí Minh (UEH)</strong>.
                    </p>
                    <p>
                      Trước khi chuyển sang giảng dạy và nghiên cứu toàn thời gian, ông có hơn 10 năm kinh nghiệm thực tiễn ở các vị trí chuyên môn và quản lý về Digital Marketing, chiến lược tiếp thị và phân tích dữ liệu/CRM tại các tập đoàn đa quốc gia và doanh nghiệp công nghệ hàng đầu như <strong>KPMG Vietnam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong> và <strong>Prime Group</strong>.
                    </p>
                    <p>
                      Tại NTTU, ông phụ trách thiết kế chương trình đào tạo ngành Kinh tế số và tham gia tích cực vào công tác đảm bảo chất lượng, kiểm định chương trình đào tạo (theo Thông tư 04, Thông tư 17 của Bộ GD&amp;ĐT và chuẩn đối sánh UPM). Ông đồng thời là Nhà sáng lập nền tảng giáo dục mở <strong>VNEconomics</strong> (vneconomics.com) và hệ thống <strong>Từ điển Thuật ngữ Phương pháp Nghiên cứu Khoa học</strong> phục vụ cộng đồng nghiên cứu sinh, học viên cao học và giảng viên.
                    </p>
                  </div>
                )}
              </section>

              <section className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                  <Sparkles size={15} />
                  <span>{isEn ? "Research Interests" : "Hướng Nghiên cứu Chính"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {RESEARCH_KEYWORDS.map((kw) => (
                    <span
                      key={kw}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? "Verified metadata synchronized from ORCID record 0009-0003-9206-916X."
                    : "Thông tin học thuật được đối chiếu trực tiếp từ hồ sơ ORCID 0009-0003-9206-916X."}
                </div>
              </section>
            </div>

            {/* CAREER TIMELINE & EDUCATION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Career */}
              <section className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-6">
                  <Briefcase size={15} />
                  <span>{isEn ? "Academic & Industry Appointments" : "Quá trình Công tác & Giảng dạy"}</span>
                </div>
                <div className="space-y-5 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
                  {CAREER_TIMELINE.map((item, idx) => (
                    <div key={idx} className="pl-7 relative">
                      <span
                        className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 absolute left-0 top-1 ${
                          item.type === "academic"
                            ? "bg-blue-600"
                            : item.type === "founder"
                            ? "bg-emerald-500"
                            : "bg-slate-400 dark:bg-slate-600"
                        }`}
                      />
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {isEn ? item.periodEn : item.period}
                      </div>
                      <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5">
                        {isEn ? item.roleEn : item.roleVi}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        {isEn ? item.orgEn : item.org}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education + Publications */}
              <div className="lg:col-span-5 space-y-6">
                <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold mb-5">
                    <GraduationCap size={15} />
                    <span>{isEn ? "Education" : "Quá trình Đào tạo"}</span>
                  </div>
                  <div className="space-y-4">
                    {EDUCATION_LIST.map((edu, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800"
                      >
                        <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-semibold">
                          {edu.period}
                        </div>
                        <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
                          {isEn ? edu.degreeEn : edu.degreeVi}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {isEn ? edu.schoolEn : edu.schoolVi}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isEn ? edu.deptEn : edu.deptVi}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 font-semibold mb-5">
                    <FileText size={15} />
                    <span>{isEn ? "Selected Publications" : "Công bố Khoa học & Giáo trình"}</span>
                  </div>
                  <div className="space-y-3.5">
                    {PUBLICATIONS.map((pub, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800">
                            {pub.year} · {isEn ? pub.typeEn : pub.typeVi}
                          </span>
                          {pub.doi && (
                            <a
                              href={`https://doi.org/${pub.doi}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                            >
                              <span>DOI</span>
                              <ExternalLink size={10} />
                            </a>
                          )}
                        </div>
                        <h4 className="font-medium text-xs sm:text-sm text-slate-900 dark:text-white leading-snug pt-0.5">
                          {pub.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                          {isEn ? pub.venueEn : pub.venueVi}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>

        {/* FOOTER */}
        <footer className="px-4 sm:px-8 xl:px-12 py-8 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="VNEconomics Logo" className="w-7 h-7 object-contain rounded bg-white p-0.5 border border-slate-200" />
              <span>© {new Date().getFullYear()} Research Methodology Lexicon · VNEconomics</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition">Từ điển (/)</Link>
              <Link href="/home" className="hover:text-slate-900 dark:hover:text-white transition">Trang chủ (/home)</Link>
              <Link href="/tap-chi" className="hover:text-slate-900 dark:hover:text-white transition">Tra cứu Tạp chí</Link>
              <Link href="/data" className="hover:text-slate-900 dark:hover:text-white transition">Kho Dữ liệu Mở</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
