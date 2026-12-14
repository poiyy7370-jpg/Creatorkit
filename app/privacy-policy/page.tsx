
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Privacy Policy | CreatorKit",
  description:
    "Read CreatorKit's Privacy Policy to understand how website information, cookies, advertising, image and video processing, and third-party services are handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    siteName: site.name,
    title: "Privacy Policy | CreatorKit",
    description:
      "Learn how CreatorKit handles privacy, technical information, cookies, advertising and browser-based tools.",
    url: `${site.url.replace(/\/+$/, "")}/privacy-policy`,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen px-5 py-16 text-slate-200">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">
            Your Privacy Matters
          </p>
          <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">
            Privacy <span className="gold-text">Policy</span>
          </h1>
          <p className="text-slate-400">
            Last updated: December 12, 2026
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Introduction</h2>
          <p className="leading-8 text-slate-300">
            Welcome to CreatorKit, a product by MZ Digital Marketing.
            We respect your privacy and aim to be transparent about how
            information is handled when you use our website and tools.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Information We Handle</h2>
          <p className="leading-8 text-slate-300">
            You can use many CreatorKit tools without creating an account.
            Our website hosting provider may process technical information
            such as IP address, browser type and device information when
            you visit the website, depending on its services and settings.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Image and Video Processing</h2>
          <p className="mb-4 leading-8 text-slate-300">
            Our Photo Enhancer is a browser-based image editor with image adjustment controls.
            Selected images are processed locally in your browser and are
            not uploaded to CreatorKit by this tool.
          </p>
          <p className="leading-8 text-slate-300">
            Our Video to Shorts tool uses FFmpeg WebAssembly to process
            selected videos in your browser. Videos are not uploaded to
            CreatorKit by this tool. The video processor files are loaded
            from a third-party CDN, which may receive standard technical
            connection information.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Cookies and Advertising</h2>
          <p className="mb-4 leading-8 text-slate-300">
            Our website may use cookies or similar technologies for
            essential website functions and to improve the user experience.
          </p>
          <p className="leading-8 text-slate-300">
            CreatorKit currently includes the Google AdSense script. Advertising partners
            may use cookies or similar technologies for ad delivery, measurement and
            personalization according to their own policies and the visitor's settings.
            The optional analytics choice on this site does not itself control advertising
            cookies. Where required, an approved consent-management platform and the
            applicable regional consent settings must also be configured.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Analytics Preferences</h2>
          <p className="leading-8 text-slate-300">
            If an analytics measurement ID is configured, optional analytics are loaded only
            after a visitor chooses to allow them in the privacy notice. A visitor can reject
            optional analytics. The preference is stored in this browser so the notice does
            not appear on every visit. No analytics measurement ID is published by default.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Third-Party Services</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit may use third-party services for hosting, content
            delivery and other website functions. These providers may
            process technical information under their own privacy policies.
            We encourage users to review those policies when using
            third-party services.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Data Security</h2>
          <p className="leading-8 text-slate-300">
            We aim to use reasonable measures to protect our website and
            the information handled through it. However, no internet
            transmission or electronic storage method can be guaranteed
            to be completely secure.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Children's Privacy</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is not intentionally designed to collect personal
            information from children. Parents or guardians who believe
            a child has provided personal information may contact us.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Changes to This Policy</h2>
          <p className="leading-8 text-slate-300">
            We may update this Privacy Policy when our services or
            practices change. Any updated version will be published
            on this page with a revised update date.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-purple-500/30 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Contact</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is a product by MZ Digital Marketing.
            For privacy-related questions, contact us at
            creatorkit.support@gmail.com.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-block text-amber-400 hover:underline"
          >
            Visit Contact Us
          </Link>
        </section>

        <div className="text-center">
          <Link href="/tools" className="btn">
            Explore Our Tools
          </Link>
        </div>
      </div>
    </div>
  );
}
