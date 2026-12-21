import { NextResponse } from "next/server";
import { LOCALE_COOKIE } from "./lib/i18n.js";

export function proxy(request) {
  const [, locale, ...segments] = request.nextUrl.pathname.split("/");
  const destination = request.nextUrl.clone();
  destination.pathname = segments.length ? `/${segments.join("/")}` : "/";

  const response = NextResponse.redirect(destination);
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });
  return response;
}

export const config = {
  matcher: ["/ar/:path*", "/en/:path*"],
};
