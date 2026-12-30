const base = "http://127.0.0.1:3020";
const lokale = await fetch(`${base}/lokale-seo`).then((r) => r.text());
const home = await fetch(`${base}/`).then((r) => r.text());
const headers = await fetch(`${base}/`).then((r) => Object.fromEntries(r.headers));
const title = (lokale.match(/<title>([^<]+)<\/title>/i) ?? [])[1];
console.log(
  JSON.stringify(
    {
      lokaleTitle: title,
      doubled: /319Webdesign.*319Webdesign/.test(title ?? ""),
      ogImage: (home.match(/property="og:image" content="([^"]+)"/) ?? [])[1] ?? null,
      twitter: (home.match(/name="twitter:card" content="([^"]+)"/) ?? [])[1] ?? null,
      mockGa: home.includes("G-TESTMOCK1"),
      gtmInHtml: home.includes("googletagmanager.com"),
      headers: {
        xContentTypeOptions: headers["x-content-type-options"] ?? null,
        referrerPolicy: headers["referrer-policy"] ?? null,
        xFrameOptions: headers["x-frame-options"] ?? null,
        permissionsPolicy: headers["permissions-policy"] ?? null,
        xRobots: headers["x-robots-tag"] ?? null,
      },
    },
    null,
    2,
  ),
);
