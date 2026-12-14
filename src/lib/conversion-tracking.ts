export type ConversionEventType =
  | "phone_click"
  | "email_click"
  | "estimate_request"
  | "contact_submission"
  | "qualified_lead";

export interface ConversionEventPayload {
  eventType: ConversionEventType;
  source?: string;
  service?: string;
  location?: string;
  pagePath?: string;
  referrer?: string;
  isOrganic?: boolean;
  timestamp: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

function isOrganicReferrer(referrer: string): boolean {
  if (!referrer) return false;
  return /google\.|bing\.|duckduckgo\.|yahoo\.|chatgpt\.com|perplexity\.ai|claude\.ai/i.test(
    referrer
  );
}

export function trackConversionEvent(
  eventType: ConversionEventType,
  details: {
    source?: string;
    service?: string;
    location?: string;
  } = {}
): void {
  if (typeof window === "undefined") return;

  const pagePath = window.location.pathname;
  const referrer = document.referrer || "";
  const isOrganic = isOrganicReferrer(referrer);

  const payload: ConversionEventPayload = {
    eventType,
    source: details.source || pagePath,
    service: details.service,
    location: details.location,
    pagePath,
    referrer,
    isOrganic,
    timestamp: new Date().toISOString(),
  };

  // Push to Google Tag Manager / GA4 dataLayer if configured
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: `jhays_${eventType}`,
      conversion_source: payload.source,
      service_category: payload.service || "General",
      service_location: payload.location || "Central & Northern NJ",
      page_path: payload.pagePath,
      is_organic_traffic: payload.isOrganic,
    });
  }

  // Fire GA4 gtag event if present
  if (typeof window.gtag === "function") {
    window.gtag("event", eventType, {
      event_category: "Lead Generation",
      event_label: payload.service || payload.source,
      page_path: payload.pagePath,
      is_organic: payload.isOrganic,
    });
  }

  // Dispatch custom DOM event for internal verification and listeners
  window.dispatchEvent(
    new CustomEvent("jhays:conversion", { detail: payload })
  );
}

export function trackPhoneClick(source?: string): void {
  trackConversionEvent("phone_click", { source });
}

export function trackEmailClick(source?: string): void {
  trackConversionEvent("email_click", { source });
}

export function trackEstimateSubmission(service?: string, location?: string): void {
  trackConversionEvent("estimate_request", {
    source: "estimate_form",
    service,
    location,
  });
  trackConversionEvent("qualified_lead", {
    source: "estimate_form",
    service,
    location,
  });
}

export function trackContactSubmission(service?: string, location?: string): void {
  trackConversionEvent("contact_submission", {
    source: "contact_form",
    service,
    location,
  });
}

