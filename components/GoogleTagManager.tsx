"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleTagManager() {
  useEffect(() => {
    const containerId = "GTM-TPRP7TK6";
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function (...args: unknown[]) { window.dataLayer?.push(args); };
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500,
    });
    const loadTagManager = () => {
      if (document.querySelector('script[data-creatorkit-gtm="true"]')) return;
      window.dataLayer?.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(containerId);
      script.dataset.creatorkitGtm = "true";
      document.head.appendChild(script);
    };
    const syncConsent = () => {
      const allowed = window.localStorage.getItem("creatorkit-analytics-consent") === "accepted";
      window.gtag?.("consent", "update", {
        analytics_storage: allowed ? "granted" : "denied",
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
      });
      // Do not contact Google Tag Manager until the visitor accepts optional analytics.
      if (allowed) loadTagManager();
    };
    syncConsent();
    window.addEventListener("creatorkit-consent-change", syncConsent);
    return () => window.removeEventListener("creatorkit-consent-change", syncConsent);
  }, []);
  return null;
}
