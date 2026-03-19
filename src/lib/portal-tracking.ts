"use client";

declare global {
  interface Window {
    IngeniumTracker?: {
      track: (
        eventType: string,
        context?: Record<string, unknown>,
        properties?: Record<string, unknown>,
      ) => void;
      getVisitorId: () => string | null;
      getSessionId: () => string | null;
    };
  }
}

function getTracker() {
  if (typeof window === "undefined") return null;
  return window.IngeniumTracker ?? null;
}

export function trackPortalEvent(
  eventType: string,
  context?: Record<string, unknown>,
  properties?: Record<string, unknown>,
) {
  const tracker = getTracker();
  if (!tracker) return;
  tracker.track(eventType, context, properties);
}

export function getPortalTrackingFields() {
  if (typeof window === "undefined") {
    return {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_term: null,
      utm_content: null,
      cid: null,
      visitor_id: null,
      session_id: null,
      submission_url: "",
      referrer: null,
    };
  }

  const url = new URL(window.location.href);
  const tracker = getTracker();

  return {
    utm_source: url.searchParams.get("utm_source"),
    utm_medium: url.searchParams.get("utm_medium"),
    utm_campaign: url.searchParams.get("utm_campaign"),
    utm_term: url.searchParams.get("utm_term"),
    utm_content: url.searchParams.get("utm_content"),
    cid: url.searchParams.get("cid"),
    visitor_id: tracker?.getVisitorId() ?? null,
    session_id: tracker?.getSessionId() ?? null,
    submission_url: window.location.href,
    referrer: document.referrer || null,
  };
}
