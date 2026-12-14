"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Choice = "accepted" | "rejected";

export default function CookiePreferences() {
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("creatorkit-analytics-consent");
    if (saved === "accepted" || saved === "rejected") setChoice(saved);
  }, []);

  function save(next: Choice) {
    window.localStorage.setItem("creatorkit-analytics-consent", next);
    setChoice(next);
  }

  if (choice) return null;

  return (
    <aside
      aria-label="Cookie and analytics preferences"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-2xl border border-amber-400/30 bg-slate-950 p-5 shadow-2xl"
      role="region"
    >
      <h2 className="text-base font-bold text-white">Your privacy choices</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        CreatorKit uses essential site storage and may use optional analytics if configured.
        Choose whether to allow optional analytics. Third-party advertising services may use
        their own technologies; see our <Link href="/privacy-policy" className="text-amber-300 underline">Privacy Policy</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => save("accepted")} className="btn">Allow optional analytics</button>
        <button onClick={() => save("rejected")} className="btn-ghost">Reject optional analytics</button>
      </div>
    </aside>
  );
}
