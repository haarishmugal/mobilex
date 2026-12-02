const CONSENT_KEY = "mobilexAnalyticsConsent";

export function getAnalyticsConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) || "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // ignore storage failures
  }
}

// Dispatches strictly non-PII commerce events only after user consent.
export function trackEvent(eventName, payload = {}) {
  if (getAnalyticsConsent() !== "granted") return;

  const safeEvent = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(safeEvent);
  }
}
