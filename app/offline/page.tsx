import Link from "next/link";

export const metadata = {
  title: "You're offline | CreatorKit",
  description: "CreatorKit is temporarily offline. Reconnect to continue using creator tools."
};

export default function OfflinePage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-amber-400/30 bg-amber-400/10 text-4xl font-black text-amber-300">C</div>
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">CreatorKit</p>
      <h1 className="mt-3 text-3xl font-extrabold text-white">You&apos;re offline</h1>
      <p className="mt-4 leading-7 text-slate-300">
        It looks like your internet connection is unavailable. Reconnect and try again to use CreatorKit tools.
      </p>
      <button type="button" onClick={() => window.location.reload()} className="btn mt-7">Try again</button>
      <Link href="/" className="mt-4 text-sm font-semibold text-amber-300 hover:text-amber-200">Back to CreatorKit</Link>
    </section>
  );
}
