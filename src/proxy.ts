import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Next.js requires the request argument; preview/dev detection uses env, not headers.
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature required by Next.js
export function proxy(_request: NextRequest) {
  const isPreview = process.env.VERCEL_ENV === "preview";
  const response = NextResponse.next();

  if (isPreview || process.env.NODE_ENV !== "production") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff2?)$).*)",
  ],
};
