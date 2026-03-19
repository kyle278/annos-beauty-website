import type { Metadata } from "next";
import Script from "next/script";
import { Open_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";
import { PortalAnalytics } from "@/components/portal-analytics";
import { SiteShell } from "@/components/site-shell";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Annos Beauty | Hair and Beauty Salon in Carlow",
  description:
    "Hair and beauty services in the heart of Carlow, including colour, balayage, extensions, lashes, waxing, and online booking.",
};

function trimTrailingSlash(value: string | undefined) {
  return value?.trim().replace(/\/+$/, "") ?? "";
}

function getOriginFromUrl(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const portalAppUrl = trimTrailingSlash(process.env.PORTAL_APP_URL);
  const trackingEndpoint =
    process.env.NEXT_PUBLIC_PORTAL_TRACKING_ENDPOINT?.trim() ||
    (portalAppUrl ? `${portalAppUrl}/api/websites/tracking/events` : "");
  const trackerOrigin = portalAppUrl || (trackingEndpoint ? getOriginFromUrl(trackingEndpoint) : "");
  const trackingSiteId =
    process.env.NEXT_PUBLIC_PORTAL_SITE_ID?.trim() ||
    process.env.PORTAL_SITE_ID?.trim() ||
    "";
  const trackerScriptUrl = trackerOrigin ? `${trackerOrigin}/ingenium-tracker.js` : "";
  const shouldLoadTracker = Boolean(trackerScriptUrl && trackingEndpoint && trackingSiteId);

  return (
    <html lang="en">
      <body className={`${openSans.variable} ${playfair.variable}`}>
        {shouldLoadTracker ? (
          <>
            <Script src={trackerScriptUrl} strategy="afterInteractive" />
            <Script
              id="ingenium-tracker-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `(function initIngeniumTracker() {
  if (window.IngeniumTracker) {
    window.IngeniumTracker.init({
      endpoint: ${JSON.stringify(trackingEndpoint)},
      siteId: ${JSON.stringify(trackingSiteId)}
    });
    return;
  }

  window.setTimeout(initIngeniumTracker, 100);
})();`,
              }}
            />
            <PortalAnalytics />
          </>
        ) : null}
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
