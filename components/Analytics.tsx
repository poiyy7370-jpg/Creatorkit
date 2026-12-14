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
    const measurementId = process.env.NEXT_PUBLIC_GA_ID;
    if (!measurementId) return;

    const syncConsent = () => {
      const allowed = window.localStorage.getItem("creatorkit-analytics-consent") === "accepted";
      window[`ga-disable-${measurementId}`] = !allowed;
      if (!allowed || document.querySelector('script[data-creatorkit-analytics="true"]')) return;

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      script.dataset.creatorkitAnalytics = "true";
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { anonymize_ip: true });
    };

    syncConsent();
    window.addEventListener("creatorkit-consent-change", syncConsent);
    return () => window.removeEventListener("creatorkit-consent-change", syncConsent);
  }, []);

  return null;
}
