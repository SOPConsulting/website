import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, safeEqual } from "@/lib/gate";

/*
 * Password-protects the whole site. Visitors without a valid cookie are sent to
 * /login. If SITE_PASSWORD is not set, the site stays locked (fails closed).
 */
export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const password = process.env.SITE_PASSWORD;

  const cookie = req.cookies.get(GATE_COOKIE)?.value ?? "";
  if (password && cookie && safeEqual(cookie, await gateToken(password))) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except the login page/API, Next.js internals and the logo used on the login page.
  matcher: ["/((?!login|api/login|_next/static|_vercel|brand/|favicon.ico|robots.txt).*)"],
};
