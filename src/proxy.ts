import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  APEX_HOST,
  CANONICAL_HOST,
  CANONICAL_ORIGIN,
  resolveCanonicalPath,
  resolveRedirectDestination,
  stripTrailingSlash,
} from "@/lib/redirects";

function requestHostname(request: NextRequest): string {
  const host = request.headers.get("host") ?? "";
  return (host.split(":")[0] ?? "").toLowerCase();
}

function requestProtocol(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "https";
  return request.nextUrl.protocol.replace(":", "");
}

export function proxy(request: NextRequest) {
  const hostname = requestHostname(request);
  const isPreview = process.env.VERCEL_ENV === "preview";
  const isProductionHost =
    process.env.VERCEL_ENV === "production" &&
    (hostname === APEX_HOST || hostname === CANONICAL_HOST);

  const pathname = request.nextUrl.pathname;
  const canonicalPath = resolveCanonicalPath(pathname);
  const pathNeedsRedirect =
    Boolean(resolveRedirectDestination(pathname)) ||
    stripTrailingSlash(pathname) !== pathname;

  if (isProductionHost) {
    const needsHttps = requestProtocol(request) === "http";
    const needsWww = hostname === APEX_HOST;
    if (needsHttps || needsWww || pathNeedsRedirect) {
      const destination = new URL(
        `${canonicalPath}${request.nextUrl.search}`,
        CANONICAL_ORIGIN,
      );
      return NextResponse.redirect(destination, 308);
    }
  } else if (pathNeedsRedirect) {
    const destination = request.nextUrl.clone();
    destination.pathname = canonicalPath;
    return NextResponse.redirect(destination, 308);
  }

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
