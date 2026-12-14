"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export default function Analytics() {
  useEffect(() => {
    const measurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();
    if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) return;

    const scriptSelector = 'script[data-creatorkit-analytics="true"]';

    const syncConsent = () => {
      const allowed =
        window.localStorage.getItem("creatorkit-analytics-consent") === "accepted";

      window[`ga-disable-${measurementId}`] = !allowed;

      if (!allowed) {
        window.gtag?.("consent", "update", { analytics_storage: "denied" });
        return;
      }

      // Initialize the queue before inserting the remote script to avoid losing
      // the first page-view/configuration commands during a network race.
      window.dataLayer = window.dataLayer || [];
      window.gtag =
        window.gtag ||
        function (...args: unknown[]) {
          window.dataLayer?.push(args);
        };

      if (!document.querySelector(scriptSelector)) {
        window.gtag("consent", "default", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
        window.gtag("consent", "update", { analytics_storage: "granted" });
        window.gtag("js", new Date());
        window.gtag("config", measurementId, { anonymize_ip: true });

        const script = document.createElement("script");
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
        script.dataset.creatorkitAnalytics = "true";
        document.head.appendChild(script);
        return;
      }

      window.gtag("consent", "update", { analytics_storage: "granted" });
    };

    syncConsent();
    window.addEventListener("creatorkit-consent-change", syncConsent);
    return () => window.removeEventListener("creatorkit-consent-change", syncConsent);
  }, []);

  return null;
}
