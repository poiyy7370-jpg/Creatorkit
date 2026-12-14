"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileMenu({
  links,
}: {
  links: readonly (readonly [string, string])[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="btn-ghost !px-3 !py-2"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {open ? "✕" : "☰"}
        </span>
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-amber-400/20 bg-[#07070d] px-4 py-3 shadow-xl shadow-purple-950/30"
        >
          <ul className="mx-auto max-w-6xl space-y-1">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-amber-400"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
