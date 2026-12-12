/**
 * Strictly typed analytics wrapper limited to PRD §12 event names.
 * No-ops until visitor consent is granted in CookieNotice.
 */

export type OmaraAnalyticsEvent =
  | "generate_lead"
  | "protect_booking"
  | "trade_enquiry"
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "studio_open"
  | "studio_swatch_change"
  | "studio_save_look"
  | "stain_demo_complete"
  | "shortlist_add"
  | "shortlist_send";

export type AnalyticsParams = Record<
  string,
  string | number | boolean | undefined
>;

const CONSENT_STORAGE_KEY = "omara_analytics_consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(status: "granted" | "declined"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Storage may be unavailable in private browsing or restricted contexts.
  }
}

export function getStoredConsent(): "granted" | "declined" | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(
  event: OmaraAnalyticsEvent,
  params: AnalyticsParams = {}
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }

  if (typeof window.fbq === "function") {
    if (
      event === "generate_lead" ||
      event === "protect_booking" ||
      event === "trade_enquiry"
    ) {
      window.fbq("track", "Lead", params);
    } else if (event === "whatsapp_click") {
      window.fbq("track", "Contact", params);
    }
  }
}
