import fs from "node:fs";

const data = JSON.parse(fs.readFileSync("docs/mobile-audit/results.json", "utf8"));
const overflows = [];
const httpIssues = [];

for (const route of data.routeResults ?? []) {
  if (route.httpStatus && route.httpStatus !== 200 && route.httpStatus !== 404) {
    httpIssues.push({ route: route.route, status: route.httpStatus });
  }
  for (const [vp, result] of Object.entries(route.viewports ?? {})) {
    if (result.docOverflow) {
      overflows.push({
        route: route.route,
        viewport: vp,
        scrollWidth: result.scrollWidth,
        clientWidth: result.clientWidth,
      });
    }
  }
}

const navFails = (data.navResults ?? []).filter((item) => item.ok === false);
const navExtendedFails = (data.navExtendedResults ?? []).filter((item) => item.ok === false);

console.log(
  JSON.stringify(
    {
      generatedAt: data.generatedAt,
      baseUrl: data.baseUrl,
      routes: data.routeResults?.length ?? 0,
      viewports: data.viewports,
      overflowCount: overflows.length,
      overflows,
      httpIssues,
      navFails,
      navExtendedFails,
      screenshots672: data.screenshots672,
    },
    null,
    2,
  ),
);
