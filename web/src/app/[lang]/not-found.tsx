"use client";

import React from "react";
import Link from "next/link";
import { Compass, Home, BookOpen, ShieldCheck, Database } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function NotFoundPage() {
  const { tx, localizePath } = useLanguage();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-sm space-y-6">
        <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
          <Compass size={24} />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            404
          </p>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {tx({
              vi: "Không tìm thấy trang bạn yêu cầu",
              en: "Page not found",
              zh: "未找到您访问的页面",
            })}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {tx({
              vi: "Đường dẫn có thể đã thay đổi hoặc nội dung không còn tồn tại. Chọn một chuyên mục bên dưới để tiếp tục tra cứu.",
              en: "The requested URL may have moved or no longer exists. Choose a module below to continue.",
              zh: "该链接可能已更改或不存在。请选择下方模块继续浏览。",
            })}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs font-semibold">
          <Link
            href={localizePath("/")}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
          >
            <Home size={14} />
            <span>{tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <Link
            href={localizePath("/tra-cuu-tu-dien")}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            <BookOpen size={14} />
            <span>{tx({ vi: "Từ điển thuật ngữ", en: "Lexicon", zh: "术语词典" })}</span>
          </Link>
          <Link
            href={localizePath("/tap-chi")}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            <ShieldCheck size={14} />
            <span>{tx({ vi: "Thẩm định tạp chí", en: "Journals", zh: "期刊核验" })}</span>
          </Link>
          <Link
            href={localizePath("/data")}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            <Database size={14} />
            <span>{tx({ vi: "Kho dữ liệu mở", en: "Open Data", zh: "开放数据" })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
