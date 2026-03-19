"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackPortalEvent } from "@/lib/portal-tracking";

const SCROLL_THRESHOLDS = [25, 50, 75, 100];

function getPageType(pathname: string) {
  return pathname === "/" ? "home" : pathname.replace(/^\//, "") || "home";
}

function classifyAnchor(anchor: HTMLAnchorElement) {
  const href = anchor.href || anchor.getAttribute("href") || "";
  const text = anchor.textContent?.trim() || anchor.getAttribute("aria-label") || "link";

  if (href.startsWith("tel:")) {
    return { eventType: "phone_click", properties: { label: text, href } };
  }

  if (href.startsWith("mailto:")) {
    return { eventType: "email_click", properties: { label: text, href } };
  }

  if (href.includes("phorest.com")) {
    return { eventType: "booking_start", properties: { label: text, href } };
  }

  if (anchor.closest("nav")) {
    return { eventType: "nav_click", properties: { label: text, href } };
  }

  return { eventType: "cta_click", properties: { label: text, href } };
}

export function PortalAnalytics() {
  const pathname = usePathname();
  const pageEnteredAt = useRef<number>(0);
  const sentThresholds = useRef<Set<number>>(new Set());

  useEffect(() => {
    pageEnteredAt.current = Date.now();
    sentThresholds.current = new Set();

    const pagePath = `${window.location.pathname}${window.location.search}`;
    const pageType = getPageType(pathname);

    const trackTimeOnPage = () => {
      const secondsOnPage = Math.max(1, Math.round((Date.now() - pageEnteredAt.current) / 1000));
      trackPortalEvent("time_on_page", { page_path: pagePath }, { seconds_on_page: secondsOnPage, page_type: pageType });
    };

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;

      const progress = Math.min(100, Math.round((window.scrollY / scrollHeight) * 100));

      for (const threshold of SCROLL_THRESHOLDS) {
        if (progress >= threshold && !sentThresholds.current.has(threshold)) {
          sentThresholds.current.add(threshold);
          trackPortalEvent("scroll_depth", { page_path: pagePath }, { depth_percent: threshold, page_type: pageType });
        }
      }
    };

    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const details = classifyAnchor(anchor);
      trackPortalEvent(details.eventType, { page_path: pagePath }, { ...details.properties, page_type: pageType });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        trackTimeOnPage();
      }
    };

    document.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClick);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      trackTimeOnPage();
    };
  }, [pathname]);

  return null;
}
