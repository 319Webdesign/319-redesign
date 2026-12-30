import { ANALYTICS } from "@/lib/seo";
import {
  hasAnyGoogleConsent,
  hasMarketingConsent,
  hasStatisticsConsent,
  readConsent,
  type ConsentState,
} from "@/lib/consent";

export type GtagEventParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export type LeadEventParams = {
  form_name: string;
  lead_type?: string;
  page_path?: string;
  topic?: string;
};

type ConsentValue = "granted" | "denied";

export type GoogleConsentState = {
  analytics_storage: ConsentValue;
  ad_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
  wait_for_update?: number;
};

type GtagFunction = {
  (command: "js", date: Date): void;
  (command: "config", targetId: string, config?: GtagEventParams): void;
  (command: "event", eventName: string, params?: GtagEventParams): void;
  (
    command: "consent",
    action: "default" | "update",
    params: GoogleConsentState,
  ): void;
  (command: "set", params: Record<string, unknown>): void;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
  }
}

const GTAG_SCRIPT_ID = "ga-gtag";

const DENIED_CONSENT: GoogleConsentState = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

/** Inline-Skript für Consent Mode v2 – vor jedem Google-Tag im Root-Layout. */
export const GOOGLE_CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
`.trim();

type QueuedEvent = {
  name: string;
  params?: GtagEventParams;
  kind: "statistics" | "marketing";
};

let statisticsAllowed = false;
let marketingAllowed = false;
let analyticsReady = false;
let loadStarted = false;
let configuredMeasurementId: string | null = null;
const pendingEvents: QueuedEvent[] = [];

export function getGaMeasurementId(): string | undefined {
  const id = ANALYTICS.gaMeasurementId.trim();
  return id.startsWith("G-") ? id : undefined;
}

function consentStateToGoogle(state: ConsentState | null): GoogleConsentState {
  const statistics = hasStatisticsConsent(state);
  const marketing = hasMarketingConsent(state);
  return {
    analytics_storage: statistics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
  };
}

function currentPagePath(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname;
}

function withPageContext(params?: GtagEventParams): GtagEventParams {
  return {
    page_path: currentPagePath(),
    ...params,
  };
}

function ensureGtagStub() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  if (typeof window.gtag === "function") return;

  const gtag = function gtag() {
    // gtag-Protokoll übergibt `arguments` (kein Rest-Array).
    // eslint-disable-next-line prefer-rest-params -- Google-Tag-Kompatibilität
    window.dataLayer?.push(arguments);
  };
  window.gtag = gtag as GtagFunction;
}

function updateGoogleConsent(state: GoogleConsentState) {
  if (typeof window === "undefined") return;
  ensureGtagStub();
  try {
    window.gtag?.("consent", "update", state);
  } catch {
    // Tracking darf die Seite nicht stören.
  }
}

function sendEvent(name: string, params?: GtagEventParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  try {
    window.gtag("event", name, withPageContext(params));
  } catch {
    // Tracking darf die Seite nicht stören.
  }
}

function flushQueuedEvents() {
  analyticsReady = true;
  while (pendingEvents.length > 0) {
    const next = pendingEvents.shift();
    if (!next) continue;
    if (next.kind === "statistics" && !statisticsAllowed) continue;
    if (next.kind === "marketing" && !marketingAllowed) continue;
    sendEvent(next.name, next.params);
  }
}

function configureGoogleAnalytics(measurementId: string) {
  if (configuredMeasurementId === measurementId) {
    flushQueuedEvents();
    return;
  }

  ensureGtagStub();
  try {
    window.gtag?.("js", new Date());
    window.gtag?.("config", measurementId, {
      anonymize_ip: true,
      send_page_view: false,
    });
    configuredMeasurementId = measurementId;
    flushQueuedEvents();
  } catch {
    // Tracking darf die Seite nicht stören.
  }
}

function loadGtagScript(measurementId: string) {
  if (typeof document === "undefined") return;

  const existing = document.getElementById(GTAG_SCRIPT_ID);
  if (existing) {
    configureGoogleAnalytics(measurementId);
    return;
  }

  const script = document.createElement("script");
  script.id = GTAG_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.onload = () => configureGoogleAnalytics(measurementId);
  script.onerror = () => {
    loadStarted = false;
  };
  document.head.appendChild(script);
}

function ensureGtagLoaded() {
  const measurementId = getGaMeasurementId();
  if (!measurementId) {
    flushQueuedEvents();
    return;
  }
  if (loadStarted) {
    if (configuredMeasurementId) flushQueuedEvents();
    return;
  }
  loadStarted = true;
  loadGtagScript(measurementId);
}

/**
 * Wendet die gespeicherte Einwilligung auf Consent Mode und Tag-Ladung an.
 */
export function applyConsentToTracking(state: ConsentState | null = readConsent()) {
  if (typeof window === "undefined") return;

  statisticsAllowed = hasStatisticsConsent(state);
  marketingAllowed = hasMarketingConsent(state);

  ensureGtagStub();
  updateGoogleConsent(consentStateToGoogle(state));

  if (!hasAnyGoogleConsent(state)) {
    analyticsReady = false;
    pendingEvents.length = 0;
    return;
  }

  ensureGtagLoaded();
}

/** @deprecated Bitte applyConsentToTracking verwenden. */
export function enableAnalytics() {
  applyConsentToTracking(readConsent());
}

/** Widerruf aller Kategorien: Consent Mode auf denied, keine weiteren Events. */
export function disableAnalytics() {
  statisticsAllowed = false;
  marketingAllowed = false;
  analyticsReady = false;
  pendingEvents.length = 0;
  updateGoogleConsent(DENIED_CONSENT);
}

export function syncAnalyticsWithConsent() {
  applyConsentToTracking(readConsent());
}

function queueOrSendEvent(
  name: string,
  kind: "statistics" | "marketing",
  params?: GtagEventParams,
) {
  if (typeof window === "undefined") return;
  const allowed = kind === "statistics" ? statisticsAllowed : marketingAllowed;
  if (!allowed) return;

  const payload: QueuedEvent = { name, params, kind };
  if (!analyticsReady || typeof window.gtag !== "function") {
    pendingEvents.push(payload);
    return;
  }
  sendEvent(name, params);
}

export function trackEvent(name: string, params?: GtagEventParams) {
  queueOrSendEvent(name, "statistics", params);
}

export function trackPageView(path?: string) {
  const measurementId = getGaMeasurementId();
  queueOrSendEvent(
    "page_view",
    "statistics",
    {
      page_path: path ?? currentPagePath(),
      page_title: typeof document === "undefined" ? undefined : document.title,
      page_location:
        typeof window === "undefined" ? undefined : window.location.href,
      send_to: measurementId,
    },
  );
}

function leadPayload(
  params: LeadEventParams,
  defaultLeadType: string,
): GtagEventParams {
  return {
    form_name: params.form_name,
    lead_type: params.lead_type ?? defaultLeadType,
    page_path: params.page_path ?? currentPagePath(),
    ...(params.topic ? { topic: params.topic } : {}),
  };
}

export function trackGenerateLead(params: LeadEventParams) {
  queueOrSendEvent("generate_lead", "marketing", leadPayload(params, "contact"));
}

export function trackRequestQuote(params: LeadEventParams) {
  const payload = leadPayload(params, "quote");
  queueOrSendEvent("request_quote", "marketing", payload);
  queueOrSendEvent("conversion_event_request_quote", "marketing", payload);
}

export function trackPhoneClick() {
  queueOrSendEvent("click_phone", "statistics");
}

export function trackEmailClick() {
  queueOrSendEvent("click_email", "statistics");
}

export function trackWhatsAppClick() {
  queueOrSendEvent("click_whatsapp", "statistics");
}

export function isWhatsAppHref(href: string): boolean {
  const value = href.toLowerCase();
  return (
    value.includes("wa.me/") ||
    value.includes("api.whatsapp.com") ||
    value.includes("whatsapp.com")
  );
}