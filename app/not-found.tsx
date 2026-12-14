import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-400">404 · Page not found</p>
      <h1 className="mt-4 text-4xl font-extrabold text-white">We could not find that page</h1>
      <p className="mt-4 leading-7 text-slate-400">
        The address may have changed or the page may no longer be available.
        Use the links below to continue browsing CreatorKit.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/" className="btn">Go to homepage</Link>
        <Link href="/tools" className="btn-ghost">Browse all tools</Link>
      </div>
    </main>
  );
}
