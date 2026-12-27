import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const match = pathname.match(/^\/(en|zh)(\/.*)?$/i);
  if (!match) {
    return NextResponse.next();
  }

  const locale = match[1].toLowerCase();
  const restPath = match[2] && match[2].length > 0 ? match[2] : "/";

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = restPath;
  rewriteUrl.search = search;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-rv-lang", locale);

  const response = NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders },
  });
  response.headers.set("x-rv-lang", locale);
  return response;
}

export const config = {
  matcher: ["/en", "/en/:path*", "/zh", "/zh/:path*"],
};
