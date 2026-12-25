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
          <p className="text-slate-400">Last updated: December 26, 2026</p>
        </div>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Introduction</h2>
          <p className="leading-8 text-slate-300">
            Welcome to CreatorKit, a product by MZ Digital Marketing.
            We respect your privacy and aim to explain what information may be
            processed when you use our website and browser-based tools.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Information We Handle</h2>
          <p className="leading-8 text-slate-300">
            You can use many CreatorKit tools without creating an account.
            Our website hosting provider may process technical information
            such as IP address, browser type and device information when
            you visit the website, depending on its services and settings.
            Do not submit sensitive or confidential information to a tool
            unless you are comfortable with how that information is handled.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Image and Video Processing</h2>
          <p className="mb-4 leading-8 text-slate-300">
            Our Photo Enhancer is a browser-based image editor. Selected images
            are processed locally in your browser and are not uploaded to CreatorKit
            by this tool.
          </p>
          <p className="leading-8 text-slate-300">
            Our Video to Shorts tool uses FFmpeg WebAssembly to process selected
            videos in your browser. Videos are not uploaded to CreatorKit by this
            tool. Processor files may be loaded from third-party CDNs, which can
            receive standard technical connection information.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Cookies, Analytics and Advertising</h2>
          <p className="mb-4 leading-8 text-slate-300">
            CreatorKit uses essential browser storage for site functions. If optional
            analytics are configured, they are loaded only after a visitor chooses
            to allow them. Visitors can reject optional analytics and reopen Privacy
            Settings using the control displayed on the website.
          </p>
          <p className="mb-4 leading-8 text-slate-300">
            The site's Privacy Settings choice controls optional analytics only.
            It is not advertising consent and does not itself control advertising
            cookies or similar technologies.
          </p>
          <p className="leading-8 text-slate-300">
            Google AdSense integration is kept disabled by default in the website
            until the site owner enables it after checking the AdSense account,
            publisher details and applicable consent requirements. If advertising
            is enabled, Google and its partners may process information and use
            cookies, web beacons, IP addresses and similar identifiers for ad
            delivery, measurement and personalization, subject to the visitor's
            location, choices and Google's settings. Third-party vendors,
            including Google, may use cookies to serve ads based on a user's prior
            visits to this website or other websites. Google's use of advertising
            cookies enables Google and its partners to serve ads based on visits
            to this site and/or other sites. Visitors may opt out of personalized
            advertising through{" "}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Google Ads Settings</a>
            {" "}or visit{" "}
            <a href="https://www.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">AboutAds.info</a>
            {" "}to opt out of some third-party vendors' use of cookies for
            personalized advertising. For more information, read{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">how Google uses information from sites or apps that use its services</a>. Where required, the site
            owner must configure a Google-certified consent-management platform
            (CMP) and applicable regional consent settings in the AdSense account.
            The site's analytics preference banner is not a substitute for that CMP.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Third-Party Services</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit may use third-party services for hosting, content delivery,
            analytics (if configured), advertising (if enabled) and other website
            functions. These providers may process technical information under
            their own privacy policies. Review the relevant provider policies
            when using third-party services.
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
            information from children. Parents or guardians who believe a
            child has provided personal information may contact us.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Changes to This Policy</h2>
          <p className="leading-8 text-slate-300">
            We may update this Privacy Policy when our services or practices
            change. Any updated version will be published on this page with
            a revised update date.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-purple-500/30 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Contact</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is a product by MZ Digital Marketing. For privacy-related
            questions, contact us at creatorkit.support@gmail.com.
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
