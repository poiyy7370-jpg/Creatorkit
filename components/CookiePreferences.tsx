"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Choice = "accepted" | "rejected";

export default function CookiePreferences() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem("creatorkit-analytics-consent");
    if (saved === "accepted" || saved === "rejected") {
      setChoice(saved);
      setOpen(false);
    } else {
      setOpen(true);
    }

    const reopen = () => setOpen(true);
    window.addEventListener("creatorkit-open-privacy-settings", reopen);
    return () => window.removeEventListener("creatorkit-open-privacy-settings", reopen);
  }, []);

  function save(next: Choice) {
    window.localStorage.setItem("creatorkit-analytics-consent", next);
    setChoice(next);
    setOpen(false);
    window.dispatchEvent(new Event("creatorkit-consent-change"));
  }

  return (
    <>
      {choice && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-3 left-3 z-[69] rounded-full border border-slate-600 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 shadow-lg hover:border-amber-400"
        >
          Privacy settings
        </button>
      )}
      {open && (
        <aside
          aria-label="Cookie consent banner and analytics preferences"
          data-cookie-consent="banner"
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-2xl border border-amber-400/30 bg-slate-950 p-5 shadow-2xl"
          role="dialog"
          aria-modal="true"
        >
          <h2 className="text-base font-bold text-white">Cookie Consent</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            CreatorKit uses essential cookies to keep the website working. With your permission,
            we also use optional analytics cookies to understand website traffic. You can accept
            or reject optional analytics cookies. This choice does not enable advertising cookies
            or replace a Google-certified consent-management platform where one is required.
            Read our{" "}
            <Link href="/privacy-policy" className="text-amber-300 underline">
              Privacy Policy
            </Link>{" "}
            for details.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => save("accepted")} className="btn">Accept Optional Cookies</button>
            <button type="button" onClick={() => save("rejected")} className="btn-ghost">Reject Optional Cookies</button>
          </div>
        </aside>
      )}
    </>
  );
}
