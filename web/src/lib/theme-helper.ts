/**
 * Synchronizes Tailwind's root `.dark` class and `<meta name="color-scheme">`
 * with the user's `rv_theme` preference in `localStorage` or the OS default.
 */

export function applyDocumentTheme(
  isDark: boolean,
  persistMode?: "light" | "dark"
): void {
  if (typeof window === "undefined") return;

  if (persistMode) {
    try {
      localStorage.setItem("rv_theme", persistMode);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  document.documentElement.classList.toggle("dark", isDark);

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = persistMode ?? (isDark ? "dark" : "light");
  }
}

export function initDocumentTheme(): boolean {
  if (typeof window === "undefined") return false;

  let savedTheme: string | null = null;
  try {
    savedTheme = localStorage.getItem("rv_theme");
  } catch {
    savedTheme = null;
  }

  const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const isDark = savedTheme === "dark" || (!savedTheme && prefersDark);

  document.documentElement.classList.toggle("dark", isDark);

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : "light dark";
  }

  return isDark;
}
