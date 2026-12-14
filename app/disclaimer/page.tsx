
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Website Disclaimer | CreatorKit",
  description:
    "Read CreatorKit's website disclaimer covering tool results, image and video tools, third-party services, advertising and limitations of liability.",
  alternates: {
    canonical: "/disclaimer",
  },
  openGraph: {
    siteName: site.name,
    title: "Website Disclaimer | CreatorKit",
    description:
      "Important information about CreatorKit tools, generated results, third-party services and advertising.",
    url: `${site.url.replace(/\/+$/, "")}/disclaimer`,
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-5 py-16 text-slate-200">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">
            Legal Information
          </p>
          <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">
            Website <span className="gold-text">Disclaimer</span>
          </h1>
          <p className="text-slate-400">
            Important information about using CreatorKit.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 12, 2026
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">1. General Information</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is a digital tools platform by MZ Digital Marketing.
            The information and tools provided on this website are for
            general informational and creative purposes. Nothing on this
            website should be treated as professional, legal, financial
            or other specialized advice.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">2. Accuracy of Tool Results</h2>
          <p className="leading-8 text-slate-300">
            We aim to make our tools useful and reliable, but we do not
            guarantee that every result will be accurate, complete or
            suitable for your particular purpose. Please review generated,
            edited or calculated results before using them.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">3. Image and Video Tools</h2>
          <p className="leading-8 text-slate-300">
            The Photo Enhancer provides browser-based image adjustments, while the
            Video to Shorts Converter analyzes video frames to suggest clip
            segments. Results may vary depending on the original content and
            selected settings. These tools do not guarantee professional
            image restoration or a particular video outcome.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">4. External Links and Services</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit may refer to or use third-party websites, libraries
            and services. We do not control independent third-party
            services and are not responsible for their content,
            availability or privacy practices. Please review their
            respective policies before using them.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">5. Advertising and Affiliate Disclosure</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit may display advertisements provided by third-party
            advertising partners, including Google. These providers may
            use cookies or similar technologies according to their own
            policies and applicable consent requirements. If affiliate
            links are introduced, they will be identified where required.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">6. Limitation of Liability</h2>
          <p className="leading-8 text-slate-300">
            Your use of CreatorKit is at your own discretion. To the
            extent permitted by applicable law, MZ Digital Marketing
            disclaims liability for losses arising from reliance on
            website information, tool outputs or third-party services.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">7. Contact</h2>
          <p className="leading-8 text-slate-300">
            If you have questions about this disclaimer, please visit our{" "}
            <Link href="/contact" className="text-amber-400 underline">
              Contact Us
            </Link>{" "}
            page.
          </p>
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
