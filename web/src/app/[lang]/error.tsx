"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { tx, localizePath } = useLanguage();

  useEffect(() => {
    console.error("[AppErrorBoundary]", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <AlertTriangle size={24} />
        </div>
        <div className="space-y-2">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            {tx({
              vi: "Đã xảy ra lỗi ngoài ý muốn",
              en: "Something went wrong",
              zh: "页面加载时发生意外错误",
            })}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {tx({
              vi: "Hệ thống gặp sự cố tạm thời khi hiển thị trang này. Bạn có thể thử tải lại hoặc quay về trang chủ.",
              en: "A temporary error occurred while rendering this page. Please try again or return to the homepage.",
              zh: "渲染当前页面时遇到临时问题。您可以点击重试或返回首页。",
            })}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
          >
            <RotateCcw size={15} />
            <span>{tx({ vi: "Thử lại", en: "Try again", zh: "重试" })}</span>
          </button>
          <Link
            href={localizePath("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold transition"
          >
            <Home size={15} />
            <span>{tx({ vi: "Trang chủ", en: "Home", zh: "返回首页" })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
