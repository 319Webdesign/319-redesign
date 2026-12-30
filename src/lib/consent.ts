export const CONSENT_STORAGE_KEY = "319-consent";
export const CONSENT_OPEN_EVENT = "319-open-consent";
export const CONSENT_CHANGE_EVENT = "319-consent-change";

export type ConsentState = {
  version: 2;
  statistics: boolean;
  marketing: boolean;
};

export type ConsentOpenDetail = {
  view?: "banner" | "settings";
};

export const defaultConsentDraft = (): Pick<
  ConsentState,
  "statistics" | "marketing"
> => ({
  statistics: false,
  marketing: false,
});

export function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return normalizeConsent(parsed);
  } catch {
    return null;
  }
}

function normalizeConsent(parsed: unknown): ConsentState | null {
  if (!parsed || typeof parsed !== "object") return null;

  const record = parsed as Record<string, unknown>;

  if (record.version === 2) {
    if (
      typeof record.statistics !== "boolean" ||
      typeof record.marketing !== "boolean"
    ) {
      return null;
    }
    return {
      version: 2,
      statistics: record.statistics,
      marketing: record.marketing,
    };
  }

  if (typeof record.analytics === "boolean") {
    return {
      version: 2,
      statistics: record.analytics,
      marketing: record.analytics,
    };
  }

  return null;
}

export function writeConsent(value: Pick<ConsentState, "statistics" | "marketing">) {
  if (typeof window === "undefined") return;
  const state: ConsentState = { version: 2, ...value };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(
    new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state }),
  );
}

export function openCookieSettings() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ConsentOpenDetail>(CONSENT_OPEN_EVENT, {
      detail: { view: "settings" },
    }),
  );
}

export function hasStatisticsConsent(
  state: ConsentState | null = readConsent(),
): boolean {
  return state?.statistics === true;
}

export function hasMarketingConsent(
  state: ConsentState | null = readConsent(),
): boolean {
  return state?.marketing === true;
}

export function hasAnyGoogleConsent(
  state: ConsentState | null = readConsent(),
): boolean {
  return hasStatisticsConsent(state) || hasMarketingConsent(state);
}

/** @deprecated Nutzen Sie hasStatisticsConsent / hasMarketingConsent. */
export function hasAnalyticsConsent(
  state: ConsentState | null = readConsent(),
): boolean {
  return hasAnyGoogleConsent(state);
}