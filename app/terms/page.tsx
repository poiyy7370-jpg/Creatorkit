
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Terms and Conditions | CreatorKit",
  description:
    "Read CreatorKit's Terms and Conditions covering acceptable use, digital tools, intellectual property, third-party services and website limitations.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    siteName: site.name,
    title: "Terms and Conditions | CreatorKit",
    description:
      "Review the terms and conditions for using CreatorKit's free digital tools and services.",
    url: `${site.url.replace(/\/+$/, "")}/terms`,
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-slate-200">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">
            Legal Information
          </p>
          <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">
            Terms and <span className="gold-text">Conditions</span>
          </h1>
          <p className="text-slate-400">
            Please read these terms before using CreatorKit.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 12, 2026
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">1. Acceptance of Terms</h2>
          <p className="leading-8 text-slate-300">
            By accessing or using CreatorKit, you agree to these Terms and
            Conditions. If you do not agree, please do not use the website.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">2. About CreatorKit</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is a digital tools platform by MZ Digital Marketing.
            It provides tools for content creation, image editing, text
            processing and other digital tasks. Features may be updated,
            changed or discontinued over time.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">3. Acceptable Use</h2>
          <p className="mb-3 leading-8 text-slate-300">
            You agree to use CreatorKit only for lawful purposes. You must not:
          </p>
          <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>Use the website for illegal or harmful activities.</li>
            <li>Attempt to disrupt, damage or gain unauthorized access to the website.</li>
            <li>Upload or process content that violates another person's rights.</li>
            <li>Abuse the website or interfere with other users' access.</li>
          </ul>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">4. Tools and Results</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit tools are provided for general use. Results may vary
            depending on the input, browser, device and selected settings.
            You are responsible for reviewing results before relying on or
            publishing them. We do not guarantee that every tool will be
            available or error-free at all times.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">5. Intellectual Property</h2>
          <p className="leading-8 text-slate-300">
            The CreatorKit name, branding, website design and original
            website content belong to their respective owners. You retain
            responsibility for ensuring that content you submit or create
            using our tools does not infringe third-party rights.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">6. Third-Party Services and Advertising</h2>
          <p className="leading-8 text-slate-300">
            The website may use third-party services, technologies and
            advertising providers. These services may have their own terms
            and privacy policies. CreatorKit is not responsible for the
            content or practices of independent third-party websites.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">7. Disclaimer and Limitation of Liability</h2>
          <p className="leading-8 text-slate-300">
            CreatorKit is provided on an "as is" and "as available" basis,
            to the extent permitted by applicable law. We do not guarantee
            uninterrupted availability or that the tools will meet every
            user's requirements. To the extent permitted by law, MZ Digital
            Marketing is not liable for indirect or consequential losses
            arising from the use of the website.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">8. Changes to These Terms</h2>
          <p className="leading-8 text-slate-300">
            We may update these terms when our website or services change.
            Updated terms will be published on this page with a revised
            update date.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-3 text-2xl font-bold text-white">9. Contact Us</h2>
          <p className="leading-8 text-slate-300">
            If you have questions about these terms, please contact us
            through our{" "}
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
    </main>
  );
}
