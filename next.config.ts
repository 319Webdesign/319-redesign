import type { NextConfig } from "next";
import {
  APEX_HOST,
  CANONICAL_ORIGIN,
  permanentRedirects,
} from "./src/lib/redirects";

const apexHost = [{ type: "host" as const, value: APEX_HOST }];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  // Die Standard-Slash-Weiterleitung hat Vorrang und würde /alt/ zuerst auf /alt
  // schicken. Die Slash-Normalisierung übernehmen deshalb die Regeln unten.
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    const pathRedirects = permanentRedirects.flatMap((redirect) => [
      {
        source: redirect.source,
        destination: redirect.destination,
        permanent: true,
      },
      {
        source: `${redirect.source}/`,
        destination: redirect.destination,
        permanent: true,
      },
    ]);

    // Greifen erst, wenn die Apex-Domain in Vercel an die Production-Umgebung
    // angebunden ist. Solange Vercel die Apex per Domain-Redirect beantwortet,
    // sieht die App diese Host-Anfragen nicht.
    const apexRedirects = [
      ...permanentRedirects.flatMap((redirect) => [
        {
          source: redirect.source,
          has: apexHost,
          destination: `${CANONICAL_ORIGIN}${redirect.destination}`,
          permanent: true,
        },
        {
          source: `${redirect.source}/`,
          has: apexHost,
          destination: `${CANONICAL_ORIGIN}${redirect.destination}`,
          permanent: true,
        },
      ]),
      {
        source: "/",
        has: apexHost,
        destination: CANONICAL_ORIGIN,
        permanent: true,
      },
      {
        source: "/:path*",
        has: apexHost,
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
    ];

    return [
      ...apexRedirects,
      ...pathRedirects,
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
