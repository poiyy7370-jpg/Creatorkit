import type { Metadata } from "next";
import Link from "next/link";
import PWAInstallButton from "@/components/PWAInstallButton";

export const metadata: Metadata = {
  title: "Install CreatorKit App",
  description: "Install CreatorKit on your phone or computer for quick access to free creator tools.",
  alternates: { canonical: "/install" },
};

export default function InstallPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <section className="overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-slate-950 via-[#100b24] to-purple-950 px-6 py-12 text-center shadow-2xl sm:px-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-amber-400/40 bg-amber-400/10 text-4xl font-black text-amber-300">C</div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">CreatorKit for your device</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-5xl">Install CreatorKit</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">Add CreatorKit to your home screen or desktop. Open your creator tools with an app-style experience, without searching for the website every time.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PWAInstallButton />
          <Link href="/tools" className="btn-ghost">Explore tools</Link>
        </div>
        <p className="mt-5 text-xs text-slate-400">Free to install · No account required · Works on supported browsers</p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-amber-400/20 bg-slate-900/70 p-6">
          <h2 className="text-xl font-bold text-white">Android phones</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300">
            <li>Open this page in Google Chrome.</li>
            <li>Tap <strong className="text-white">Install CreatorKit</strong> above. If Chrome shows an install prompt, choose Install.</li>
            <li>If no prompt appears, tap Chrome&apos;s three-dot menu (⋮), then choose <strong className="text-white">Install app</strong> or <strong className="text-white">Add to Home screen</strong>.</li>
            <li>Find the CreatorKit icon on your home screen or in your app list.</li>
          </ol>
        </article>
        <article className="rounded-2xl border border-amber-400/20 bg-slate-900/70 p-6">
          <h2 className="text-xl font-bold text-white">iPhone and iPad</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300">
            <li>Open this page in Safari.</li>
            <li>Tap the Share button.</li>
            <li>Choose <strong className="text-white">Add to Home Screen</strong>.</li>
            <li>Tap <strong className="text-white">Add</strong>. CreatorKit will appear on your Home Screen.</li>
          </ol>
        </article>
        <article className="rounded-2xl border border-amber-400/20 bg-slate-900/70 p-6">
          <h2 className="text-xl font-bold text-white">Windows, Mac and Chromebook</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300">
            <li>Open CreatorKit in Chrome or Edge.</li>
            <li>Use the install icon in the address bar, or open the browser menu.</li>
            <li>Choose <strong className="text-white">Install CreatorKit</strong> and confirm.</li>
          </ol>
        </article>
        <article className="rounded-2xl border border-amber-400/20 bg-slate-900/70 p-6">
          <h2 className="text-xl font-bold text-white">Is this an APK download?</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">No. CreatorKit currently installs as a Progressive Web App (PWA) directly from this official website. You do not need to download an APK or use an unofficial app store. The website must be opened in a supported browser and an internet connection is needed for online tools and fresh content.</p>
        </article>
      </section>

      <p className="text-center text-sm text-slate-400">Need help? <Link href="/contact" className="font-semibold text-amber-400 hover:text-amber-300">Contact CreatorKit</Link>.</p>
    </div>
  );
}
