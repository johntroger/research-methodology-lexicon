import type { SupportedLanguage } from "@/lib/i18n";

/**
 * Generates a safe ASCII filename slug with today's date stamp.
 */
export function makeReportFilename(
  prefix: string,
  subject?: string,
  ext: "md" | "txt" | "csv" | "json" = "md"
): string {
  const dateStr = new Date().toISOString().slice(0, 10);
  const cleanSubject = (subject || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 42);

  return cleanSubject
    ? `${prefix}-${cleanSubject}-${dateStr}.${ext}`
    : `${prefix}-${dateStr}.${ext}`;
}

/**
 * Standard footer reminding users that analyses are exported locally and not stored on hosting.
 */
export function buildLocalExportFooter(lang: SupportedLanguage): string {
  const iso = new Date().toISOString();
  if (lang === "zh") {
    return `\n---\n*导出时间：${iso} · 由科研方法生态系统在本地浏览器直接生成并下载（不在服务器/托管端存储任何分析记录）。*\n`;
  }
  if (lang === "en") {
    return `\n---\n*Exported at: ${iso} · Generated and downloaded locally in your browser via Research Methodology Ecosystem (not stored on hosting servers).*\n`;
  }
  return `\n---\n*Xuất lúc: ${iso} · Tạo và tải trực tiếp trên trình duyệt từ Hệ sinh thái Phương pháp Nghiên cứu (không lưu trữ trên máy chủ hosting).*\n`;
}

/**
 * Triggers an immediate client-side file download with zero server/hosting storage.
 */
export function downloadTextFile(
  content: string,
  filename: string,
  mimeType = "text/markdown;charset=utf-8"
): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
