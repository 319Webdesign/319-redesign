const urls = [
  "https://www.319webdesign.de/",
  "https://319webdesign.de/",
  "https://www.319webdesign.de/lokale-seo",
];

for (const url of urls) {
  const response = await fetch(url, { redirect: "manual" });
  console.log(
    JSON.stringify({
      url,
      status: response.status,
      location: response.headers.get("location"),
      hsts: response.headers.get("strict-transport-security"),
      xfo: response.headers.get("x-frame-options"),
      vercelId: response.headers.get("x-vercel-id"),
      deployment: response.headers.get("x-vercel-deployment-url") ?? response.headers.get("x-matched-path"),
    }),
  );
}
