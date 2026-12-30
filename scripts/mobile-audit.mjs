/**
 * Phase 6.7.1 – Mobile-Audit (Playwright)
 * Voraussetzung: Production-Server läuft (z. B. PORT=3001 npm run start)
 * Aufruf: node scripts/mobile-audit.mjs
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BASE_URL = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3001";
const SCREENSHOT_DIR = path.join(ROOT, "docs", "mobile-audit", "screenshots");
const REPORT_JSON = path.join(ROOT, "docs", "mobile-audit", "results.json");
const BASELINE_JSON = path.join(ROOT, "docs", "mobile-audit", "results-6.7.1.json");
const SCREENSHOT_672_DIR = path.join(ROOT, "docs", "mobile-audit", "screenshots", "672");

/** Routen mit Fix-Fokus in 6.7.2 – zusätzliche Zwischenbreiten */
const CRITICAL_ROUTES = new Set([
  "/",
  "/lokale-seo",
  "/seo-darmstadt",
  "/immobilienmakler-webdesign",
  "/portfolio/he-immologis",
]);

const INTERMEDIATE_VIEWPORTS = [
  { name: "820x1180", width: 820, height: 1180 },
  { name: "896x1180", width: 896, height: 1180 },
  { name: "1180x820", width: 1180, height: 820 },
  { name: "1280x800", width: 1280, height: 800 },
];

const SCREENSHOT_672_ROUTES = [
  "/",
  "/webdesign",
  "/lokale-seo",
  "/seo-darmstadt",
  "/kontakt",
  "/immobilienmakler-webdesign",
  "/portfolio/he-immologis",
];

const LEISTUNGEN_MOBILE_LINKS = [
  "Website erstellen lassen",
  "Landingpage erstellen lassen",
  "Website-Relaunch",
  "Lokale SEO",
  "SEO Darmstadt",
  "Google Unternehmensprofil",
  "Betreuung & Wartung",
  "Corporate Design",
  "Digitale Lösungen",
  "Handwerker",
  "Immobilienmakler",
];

const LEISTUNGEN_MOBILE_LINK_PATTERNS = [
  { label: "Alle Leistungen ansehen", pattern: /Alle Leistungen ansehen/ },
];

const TOP_LEVEL_MOBILE_LINKS = [
  "Referenzen",
  "Über mich",
  "Ratgeber",
  "Kontakt",
];

const ROUTES = [
  "/",
  "/leistungen",
  "/webdesign",
  "/landingpage-erstellen-lassen",
  "/website-relaunch",
  "/website-optimierung",
  "/lokale-seo",
  "/seo-darmstadt",
  "/webdesign/darmstadt",
  "/leistungen/google-unternehmensprofil",
  "/webdesign-handwerker",
  "/immobilienmakler-webdesign",
  "/corporate-design",
  "/digitale-loesungen",
  "/betreuung",
  "/leistungen/website-wartung",
  "/portfolio",
  "/portfolio/he-immologis",
  "/portfolio/heinerfilm",
  "/portfolio/elektrotechnik-betrieb",
  "/portfolio/baudienstleistungen-hofmann",
  "/portfolio/1klang-massage",
  "/portfolio/tierhotel-rhein-main",
  "/portfolio/da-sound",
  "/uber-mich",
  "/kontakt",
  "/ratgeber",
  "/ratgeber/wie-lange-dauert-seo",
  "/ratgeber/website-relaunch-ohne-seo-verluste",
  "/ratgeber/was-braucht-eine-handwerker-website",
  "/impressum",
  "/datenschutz",
  "/design-system",
  "/__mobile_audit_404__",
];

const VIEWPORTS = [
  { name: "320x568", width: 320, height: 568 },
  { name: "360x800", width: 360, height: 800 },
  { name: "375x812", width: 375, height: 812 },
  { name: "390x844", width: 390, height: 844 },
  { name: "393x852", width: 393, height: 852 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x1366", width: 1024, height: 1366 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

const SCREENSHOT_VIEWPORT = { width: 390, height: 844 };

function slugify(route) {
  if (route === "/") return "home";
  return route.replace(/^\//, "").replaceAll("/", "__") || "root";
}

/** Finde bis zu 8 Elemente, die horizontal über den Viewport ragen. */
async function findOverflowCulprits(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const docOverflow =
      document.documentElement.scrollWidth > vw + 1 ||
      document.body.scrollWidth > vw + 1;
    if (!docOverflow) return { docOverflow: false, culprits: [] };

    const culprits = [];
    const decorKeywords = /gradient|backdrop|blur|absolute|fixed|pointer-events-none/i;

    for (const el of document.querySelectorAll("body *")) {
      if (!(el instanceof HTMLElement)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) continue;
      if (rect.right > vw + 2 || rect.left < -2) {
        const style = getComputedStyle(el);
        if (style.position === "fixed" && style.pointerEvents === "none") {
          continue;
        }
        const cls = el.className?.toString?.() ?? "";
        const likelyDecor =
          decorKeywords.test(cls) &&
          style.overflow !== "visible" &&
          el.getAttribute("aria-hidden") === "true";
        if (likelyDecor && Math.abs(rect.right - vw) < 24) continue;

        culprits.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          className: cls.slice(0, 120) || null,
          right: Math.round(rect.right),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
        });
        if (culprits.length >= 8) break;
      }
    }
    return {
      docOverflow: true,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: vw,
      culprits,
    };
  });
}

async function dismissCookieIfPresent(page) {
  const reject = page.getByRole("button", { name: "Alle ablehnen" });
  if (await reject.isVisible({ timeout: 1500 }).catch(() => false)) {
    await reject.click();
    await page.waitForTimeout(400);
  }
}

async function runNavChecks(page, viewport) {
  const results = {
    viewport: viewport.name,
    menuOpens: false,
    bodyScrollLocked: null,
    escapeCloses: false,
    leistungenSubmenu: false,
    touchTargetMenuButton: null,
  };
  if (viewport.width > 1024) {
    return { skipped: "Desktop-Viewport – kein Mobile-Menü" };
  }

  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle", timeout: 60000 });
  await dismissCookieIfPresent(page);
  await page.waitForTimeout(300);

  const menuBtn = page.getByRole("button", {
    name: /Menü öffnen|Menü schließen/,
  });
  if (!(await menuBtn.isVisible().catch(() => false))) {
    return { skipped: "Kein Hamburger sichtbar (evtl. Desktop-Breakpoint)" };
  }

  const box = await menuBtn.boundingBox();
  if (box) {
    results.touchTargetMenuButton = {
      width: Math.round(box.width),
      height: Math.round(box.height),
    };
  }

  await menuBtn.click();
  results.menuOpens = await page
    .getByRole("button", { name: "Menü schließen" })
    .isVisible();

  results.bodyScrollLocked = await page.evaluate(
    () => document.body.style.overflow === "hidden",
  );

  const leistungenToggle = page.getByRole("button", { name: /^Leistungen$/ });
  if (await leistungenToggle.isVisible().catch(() => false)) {
    await leistungenToggle.click();
    results.leistungenSubmenu = await page
      .getByRole("link", { name: "Website erstellen lassen" })
      .isVisible()
      .catch(() => false);
  }

  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  results.escapeCloses = !(await page
    .getByRole("button", { name: "Menü schließen" })
    .isVisible()
    .catch(() => false));

  return results;
}

async function runNavChecksExtended(page) {
  const viewport = { width: 390, height: 844 };
  await page.setViewportSize(viewport);
  const out = {
    viewport: "390x844-extended",
    cookieBannerVisible: false,
    menuOpensWithCookieVisible: null,
    cookieDialogBlocksMenuButton: null,
    allLeistungenLinksVisible: null,
    missingLeistungenLinks: [],
    topLevelLinksVisible: null,
    missingTopLevelLinks: [],
    menuScrollableForLongSubmenu: null,
    focusOnMenuOpen: null,
    menuClosesAfterNavClick: null,
    breakpointSwitchDesktopHidesMenu: null,
  };

  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(400);

  const cookieTitle = page.getByText("Ihre Privatsphäre ist mir wichtig.");
  out.cookieBannerVisible = await cookieTitle
    .isVisible({ timeout: 2000 })
    .catch(() => false);

  const menuBtn = page.getByRole("button", {
    name: /Menü öffnen|Menü schließen/,
  });

  if (out.cookieBannerVisible) {
    const btnBox = await menuBtn.boundingBox().catch(() => null);
    const dialog = page.getByRole("dialog", {
      name: /Privatsphäre/i,
    });
    const dialogBox = await dialog.boundingBox().catch(() => null);
    if (btnBox && dialogBox) {
      const overlaps =
        btnBox.x < dialogBox.x + dialogBox.width &&
        btnBox.x + btnBox.width > dialogBox.x &&
        btnBox.y < dialogBox.y + dialogBox.height &&
        btnBox.y + btnBox.height > dialogBox.y;
      out.cookieDialogBlocksMenuButton = overlaps;
    }
    await menuBtn.click();
    out.menuOpensWithCookieVisible = await page
      .getByRole("button", { name: "Menü schließen" })
      .isVisible()
      .catch(() => false);
    await page.getByRole("button", { name: "Menü schließen" }).click();
    await page.getByRole("button", { name: "Alle ablehnen" }).click();
    await page.waitForTimeout(350);
  } else {
    await dismissCookieIfPresent(page);
  }

  await page.getByRole("button", { name: "Menü öffnen" }).click();
  out.focusOnMenuOpen = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || !(el instanceof HTMLElement)) return null;
    return {
      tag: el.tagName.toLowerCase(),
      ariaLabel: el.getAttribute("aria-label"),
      text: el.textContent?.trim().slice(0, 80) ?? null,
    };
  });

  const leistungenToggle = page.getByRole("button", { name: /^Leistungen$/ });
  await leistungenToggle.click();
  await page.waitForTimeout(200);

  const missingLeistungen = [];
  for (const label of LEISTUNGEN_MOBILE_LINKS) {
    const link = page.getByRole("link", { name: label, exact: true });
    if (!(await link.isVisible().catch(() => false))) {
      missingLeistungen.push(label);
    }
  }
  for (const { label, pattern } of LEISTUNGEN_MOBILE_LINK_PATTERNS) {
    const link = page.getByRole("link", { name: pattern });
    if (!(await link.isVisible().catch(() => false))) {
      missingLeistungen.push(label);
    }
  }
  out.missingLeistungenLinks = missingLeistungen;
  out.allLeistungenLinksVisible = missingLeistungen.length === 0;

  const missingTop = [];
  for (const label of TOP_LEVEL_MOBILE_LINKS) {
    const link = page.getByRole("link", { name: label, exact: true });
    if (!(await link.isVisible().catch(() => false))) {
      missingTop.push(label);
    }
  }
  out.missingTopLevelLinks = missingTop;
  out.topLevelLinksVisible = missingTop.length === 0;

  const navPanel = page.locator("#" + (await menuBtn.getAttribute("aria-controls")));
  const scrollInfo = await navPanel.evaluate((el) => {
    if (!(el instanceof HTMLElement)) return null;
    return {
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      overflowY: getComputedStyle(el).overflowY,
    };
  }).catch(() => null);
  out.menuScrollableForLongSubmenu =
    scrollInfo && scrollInfo.scrollHeight > scrollInfo.clientHeight + 4
      ? scrollInfo.overflowY === "auto" || scrollInfo.overflowY === "scroll"
      : true;

  await page.getByRole("link", { name: "Kontakt", exact: true }).click();
  await page.waitForURL("**/kontakt", { timeout: 15000 });
  await page.waitForTimeout(300);
  out.menuClosesAfterNavClick = !(await page
    .getByRole("button", { name: "Menü schließen" })
    .isVisible()
    .catch(() => false));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(250);
  out.breakpointSwitchDesktopHidesMenu = !(await page
    .getByRole("button", { name: /Menü öffnen/ })
    .isVisible()
    .catch(() => false));

  return out;
}

async function capture672Screenshots(browser) {
  fs.mkdirSync(SCREENSHOT_672_DIR, { recursive: true });
  const shots = [];

  try {
  for (const route of SCREENSHOT_672_ROUTES) {
    const context = await browser.newContext({
      viewport: SCREENSHOT_VIEWPORT,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}${route}`, {
      waitUntil: "networkidle",
      timeout: 90000,
    });
    await dismissCookieIfPresent(page);
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo(0, 0));
    const name = `${slugify(route)}.png`;
    await page.screenshot({
      path: path.join(SCREENSHOT_672_DIR, name),
      fullPage: true,
    });
    shots.push(`docs/mobile-audit/screenshots/672/${name}`);
    await context.close();
  }

  const menuContext = await browser.newContext({
    viewport: SCREENSHOT_VIEWPORT,
    deviceScaleFactor: 1,
  });
  const menuPage = await menuContext.newPage();
  await menuPage.goto(`${BASE_URL}/`, {
    waitUntil: "networkidle",
    timeout: 90000,
  });
  await dismissCookieIfPresent(menuPage);
  await menuPage.evaluate(() => window.scrollTo(0, 0));
  await menuPage.getByRole("button", { name: "Menü öffnen" }).click({ force: true });
  await menuPage.getByRole("button", { name: /^Leistungen$/ }).click();
  await menuPage.waitForTimeout(300);
  await menuPage.screenshot({
    path: path.join(SCREENSHOT_672_DIR, "home--mobile-menu-open.png"),
    fullPage: false,
  });
  shots.push("docs/mobile-audit/screenshots/672/home--mobile-menu-open.png");
  await menuContext.close();
  } catch (err) {
    shots.push({
      error: err instanceof Error ? err.message : String(err),
    });
  }

  return shots;
}

async function main() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  if (!fs.existsSync(BASELINE_JSON) && fs.existsSync(REPORT_JSON)) {
    fs.copyFileSync(REPORT_JSON, BASELINE_JSON);
  }

  const browser = await chromium.launch({ headless: true });
  const routeResults = [];
  const navResults = [];

  for (const route of ROUTES) {
    const url =
      route === "/__mobile_audit_404__"
        ? `${BASE_URL}/diese-seite-existiert-nicht-319`
        : `${BASE_URL}${route}`;
    const routeEntry = {
      route,
      httpStatus: null,
      viewports: {},
      screenshot390: null,
      notes: [],
    };

    const context390 = await browser.newContext({
      viewport: SCREENSHOT_VIEWPORT,
      deviceScaleFactor: 1,
    });
    const page390 = await context390.newPage();
    const response390 = await page390.goto(url, {
      waitUntil: "networkidle",
      timeout: 90000,
    });
    routeEntry.httpStatus = response390?.status() ?? null;
    if (route.includes("404") && routeEntry.httpStatus !== 404) {
      routeEntry.notes.push(`Erwartet 404, erhalten ${routeEntry.httpStatus}`);
    }
    await dismissCookieIfPresent(page390);
    await page390.waitForTimeout(500);
    const shotName = `${slugify(route === "/__mobile_audit_404__" ? "/404" : route)}.png`;
    await page390.screenshot({
      path: path.join(SCREENSHOT_DIR, shotName),
      fullPage: true,
    });
    routeEntry.screenshot390 = `docs/mobile-audit/screenshots/${shotName}`;
    await context390.close();

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();
      try {
        const res = await page.goto(url, {
          waitUntil: "domcontentloaded",
          timeout: 90000,
        });
        if (!routeEntry.httpStatus) routeEntry.httpStatus = res?.status() ?? null;
        await dismissCookieIfPresent(page);
        await page.waitForTimeout(350);
        const overflow = await findOverflowCulprits(page);
        routeEntry.viewports[vp.name] = overflow;
        if (overflow.docOverflow) {
          const extraShot = `${slugify(route)}--overflow--${vp.name}.png`;
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, extraShot),
            fullPage: true,
          });
          routeEntry.viewports[vp.name].screenshot =
            `docs/mobile-audit/screenshots/${extraShot}`;
        }
      } catch (err) {
        routeEntry.viewports[vp.name] = {
          error: err instanceof Error ? err.message : String(err),
        };
      }
      await context.close();
    }

    if (CRITICAL_ROUTES.has(route)) {
      routeEntry.intermediateViewports = {};
      for (const vp of INTERMEDIATE_VIEWPORTS) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await context.newPage();
        try {
          await page.goto(url, {
            waitUntil: "domcontentloaded",
            timeout: 90000,
          });
          await dismissCookieIfPresent(page);
          await page.waitForTimeout(350);
          routeEntry.intermediateViewports[vp.name] =
            await findOverflowCulprits(page);
        } catch (err) {
          routeEntry.intermediateViewports[vp.name] = {
            error: err instanceof Error ? err.message : String(err),
          };
        }
        await context.close();
      }
    }

    routeResults.push(routeEntry);
    console.log(`OK ${route} (${routeEntry.httpStatus})`);
  }

  for (const vp of VIEWPORTS.filter((v) => v.width <= 1024)) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();
    try {
      navResults.push(await runNavChecks(page, vp));
    } catch (err) {
      navResults.push({
        viewport: vp.name,
        error: err instanceof Error ? err.message : String(err),
      });
    }
    await context.close();
  }

  let navExtendedResults = null;
  const extContext = await browser.newContext();
  const extPage = await extContext.newPage();
  try {
    navExtendedResults = await runNavChecksExtended(extPage);
  } catch (err) {
    navExtendedResults = {
      error: err instanceof Error ? err.message : String(err),
    };
  }
  await extContext.close();

  let screenshots672 = [];
  try {
    screenshots672 = await capture672Screenshots(browser);
  } catch (err) {
    screenshots672 = [{ error: err instanceof Error ? err.message : String(err) }];
  }

  await browser.close();

  const payload = {
    phase: "6.7.2",
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    baselineJson: fs.existsSync(BASELINE_JSON)
      ? "docs/mobile-audit/results-6.7.1.json"
      : null,
    routes: ROUTES,
    viewports: VIEWPORTS.map((v) => v.name),
    intermediateViewports: INTERMEDIATE_VIEWPORTS.map((v) => v.name),
    routeResults,
    navResults,
    navExtendedResults,
    screenshots672,
  };
  fs.writeFileSync(REPORT_JSON, JSON.stringify(payload, null, 2));
  console.log(`\nReport: ${REPORT_JSON}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});