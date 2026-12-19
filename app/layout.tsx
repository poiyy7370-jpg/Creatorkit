import "./globals.css";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, tools } from "@/lib/tools";
import { social, socialLabels, featuredSlugs } from "@/lib/site-config";
import MobileMenu from "@/components/MobileMenu";
import CookiePreferences from "@/components/CookiePreferences";
import Analytics from "@/components/Analytics";
import GoogleTagManager from "@/components/GoogleTagManager";
import PWAProvider from "@/components/PWAProvider";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s` },
  description: "Free browser-based tools for YouTubers, Instagram users, TikTok creators and bloggers. No sign-up required.",
  applicationName: site.name,
  icons: { apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }] },
  authors: [{ name: "MZ Digital Marketing" }],
  creator: "MZ Digital Marketing",
  robots: { index: true, follow: true },
  openGraph: {
    siteName: site.name,
    title: `${site.name} – ${site.tagline}`,
    description: "Free browser-based tools for content creators and digital marketers.",
    url: site.url,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – ${site.tagline}`,
    description: "Free browser-based tools for content creators and digital marketers.",
  },
};

export const viewport: Viewport = { themeColor: "#07070d", colorScheme: "dark" };

const nav = [
  ["Home", "/"],
  ["All Tools", "/tools"],
  ["Resources", "/resources"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

const companyLinks = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Creator Resources", "/resources"],
  ["Editorial Policy", "/editorial-policy"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
  ["Disclaimer", "/disclaimer"],
  ["HTML Sitemap", "/sitemap"],
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const footerTools = featuredSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is (typeof tools)[number] => Boolean(t));
  const socialKeys = (Object.keys(social) as (keyof typeof social)[]).filter(
    (key) => social[key].trim() !== ""
  );

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Consent defaults are denied before either Google tag can collect optional data. */}
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});' }} />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} data-creatorkit-analytics="true" />
            <script dangerouslySetInnerHTML={{ __html: `window.gtag("js",new Date());window.gtag("config",${JSON.stringify(process.env.NEXT_PUBLIC_GA_ID)},{anonymize_ip:true});` }} />
          </>
        )}
        <script dangerouslySetInnerHTML={{ __html: '(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;j.dataset.creatorkitGtm="true";f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","GTM-TPRP7TK6");' }} />
        {/* Ads stay disabled until account approval and required Google-certified CMP / regional consent settings are configured. */}
        {process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1832129359112931"
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="bg-[#07070d] text-slate-200">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black">
          Skip to content
        </a>
        <header className="sticky top-0 z-50 border-b border-amber-400/20 bg-[#07070d]/95 shadow-lg shadow-purple-950/20 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="group flex items-center gap-3">
              <Image src="/mz-logo.png" alt="MZ Digital Marketing Logo" width={100} height={100} sizes="48px" className="h-12 w-12 object-contain transition-transform group-hover:scale-105" priority />
              <div className="flex flex-col">
                <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-lg font-extrabold leading-tight text-transparent">CreatorKit</span>
                <span className="text-[9px] font-bold tracking-[1.5px] text-slate-400">BY MZ DIGITAL MARKETING</span>
              </div>
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-semibold md:flex">
              {nav.map(([label, href]) => <Link key={href} href={href} className="transition-colors hover:text-amber-400">{label}</Link>)}
            </nav>
            <MobileMenu links={nav} />
          </div>
        </header>
        <main id="main" className="mx-auto min-h-[70vh] max-w-6xl px-4 py-10">{children}</main>
        <footer className="border-t border-amber-400/20 bg-[#050509]">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="grid gap-10 md:grid-cols-3">
              <div>
                <div className="flex items-center gap-3">
                  <Image src="/mz-logo.png" alt="MZ Digital Marketing Logo" width={100} height={100} sizes="48px" className="h-12 w-12 object-contain" />
                  <div>
                    <h2 className="text-lg font-extrabold text-amber-400">CreatorKit</h2>
                    <p className="text-xs text-slate-400">A product by MZ Digital Marketing</p>
                  </div>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">Free browser-based tools and practical learning resources for content creators.</p>
                {socialKeys.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-sm font-bold text-white">Follow us</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {socialKeys.map((key) => (
                        <li key={key}><a href={social[key]} target="_blank" rel="noopener noreferrer me" className="inline-flex rounded-full border border-amber-400/30 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-300">{socialLabels[key]}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-white">Popular Tools</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                  {footerTools.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`} className="transition-colors hover:text-amber-400">{t.name}</Link></li>)}
                  <li><Link href="/tools" className="font-semibold text-amber-400 transition-colors hover:text-amber-300">View all tools</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white">Company & Resources</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                  {companyLinks.map(([label, href]) => <li key={href}><Link href={href} className="transition-colors hover:text-amber-400">{label}</Link></li>)}
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
              <p>© {new Date().getFullYear()} CreatorKit. All rights reserved.</p>
              <p className="tracking-wider text-purple-300">TECHNOLOGY & DIGITAL SOLUTIONS</p>
            </div>
          </div>
        </footer>
        <CookiePreferences />
        <GoogleTagManager />
        <Analytics />
        <PWAProvider />
      </body>
    </html>
  );
}
