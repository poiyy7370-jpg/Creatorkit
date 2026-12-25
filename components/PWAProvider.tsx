"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function PWAProvider() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSHelp, setShowIOSHelp] = useState(false);
  const [showManualHelp, setShowManualHelp] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (!isStandalone) {
      setDismissed(window.localStorage.getItem("creatorkit-install-dismissed") === "1");
    }

    if ("serviceWorker" in navigator) {
      const reloadKey = "creatorkit-pwa-controller-reload";
      // Clear the one-time guard after the previous controller-change reload.
      if (window.sessionStorage.getItem(reloadKey) === "1") {
        window.sessionStorage.removeItem(reloadKey);
      }

      const handleControllerChange = () => {
        if (window.sessionStorage.getItem(reloadKey) === "1") return;
        window.sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
      };
      navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

      const registerServiceWorker = async () => {
        try {
          const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
          await registration.update();
        } catch (error) {
          console.error("CreatorKit service worker registration/update failed:", error);
        }
      };
      if (document.readyState === "complete") void registerServiceWorker();
      else window.addEventListener("load", () => void registerServiceWorker(), { once: true });
    }

    if (isStandalone) return;

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
      setShowIOSHelp(false);
    };

    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (isIOS) setShowIOSHelp(true);

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  const dismiss = () => {
    window.localStorage.setItem("creatorkit-install-dismissed", "1");
    setDismissed(true);
  };

  useEffect(() => {
    const handleInstallRequest = async () => {
      if (installPrompt) {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice.outcome === "accepted") setInstallPrompt(null);
        return;
      }
      const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
      if (isIOS) setShowIOSHelp(true);
      else setShowManualHelp(true);
      setDismissed(false);
    };
    window.addEventListener("creatorkit:install", handleInstallRequest);
    return () => window.removeEventListener("creatorkit:install", handleInstallRequest);
  }, [installPrompt]);

  const install = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstallPrompt(null);
  };

  if (dismissed || (!installPrompt && !showIOSHelp && !showManualHelp)) return null;

  return (
    <aside
      aria-label="Install CreatorKit"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#11111b]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-lg font-black text-amber-300">
        C
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-white">Use CreatorKit like an app</p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
          {showIOSHelp && !installPrompt
            ? "In Safari, tap Share, then choose Add to Home Screen."
            : showManualHelp && !installPrompt
              ? "Open your browser menu (⋮) and choose Install app or Add to Home screen."
              : "Install CreatorKit on your phone for quick access."}
        </p>
      </div>
      {installPrompt && (
        <button type="button" onClick={install} className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-extrabold text-black transition hover:bg-amber-300">
          Install
        </button>
      )}
      <button type="button" onClick={dismiss} aria-label="Dismiss install prompt" className="rounded-lg px-2 py-2 text-lg leading-none text-slate-400 hover:text-white">
        ×
      </button>
    </aside>
  );
}
