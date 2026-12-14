"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function Analytics() {
  useEffect(() => {
    const measurementId = process.env.NEXT_PUBLIC_GA_ID;
    const consent = window.localStorage.getItem("creatorkit-analytics-consent");
    if (!measurementId || consent !== "accepted") return;
    if (document.querySelector('script[data-creatorkit-analytics="true"]')) return;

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
  }, []);

  return null;
}
