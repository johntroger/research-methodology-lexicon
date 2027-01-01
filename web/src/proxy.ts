import { NextRequest, NextResponse } from "next/server";

/**
 * Public URLs are /x (Vietnamese), /en/x and /zh/x. Pages live under app/[lang], so the
 * locale is part of the internal path and each page can be cached on the CDN.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  const match = pathname.match(/^\/(vi|en|zh)(\/.*)?$/i);
  const locale = match?.[1].toLowerCase();

  // Vietnamese has no public prefix: keep one address per page.
  if (locale === "vi") {
    // Collapse leading slashes so //host can never become an external redirect.
    url.pathname = (match?.[2] || "/").replace(/^\/{2,}/, "/");
    return NextResponse.redirect(url, 308);
  }

  url.pathname = locale ? `/${locale}${match?.[2] ?? ""}` : `/vi${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals and files (anything whose last segment has an extension).
  matcher: ["/((?!api/|_next/|_vercel/|.*\\.[a-zA-Z0-9]+$).*)"],
};
