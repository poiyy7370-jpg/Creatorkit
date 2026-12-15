
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Contact CreatorKit | Support & Business Inquiries",
  description:
    "Contact CreatorKit for questions, feedback, technical support or business inquiries. Reach the MZ Digital Marketing team through our official email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    siteName: site.name,
    title: "Contact CreatorKit | Support & Business Inquiries",
    description:
      "Get in touch with CreatorKit for support, feedback and business inquiries.",
    url: `${site.url.replace(/\/+$/, "")}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen px-5 py-16 text-slate-200">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">
            Get in Touch
          </p>

          <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">
            Contact <span className="gold-text">Us</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-400">
            Have a question, suggestion or need help with CreatorKit?
            We would love to hear from you.
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-amber-400/20 bg-slate-900 p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Contact CreatorKit
          </h2>

          <p className="mb-4 leading-8 text-slate-300">
            For questions, feedback, technical support or business
            inquiries, contact us through our official email:
          </p>

          <a
            href="mailto:creatorkit.support@gmail.com"
            className="break-all font-semibold text-amber-400 hover:text-amber-300"
          >
            creatorkit.support@gmail.com
          </a>

          <p className="mt-5 text-sm text-slate-400">
            We will do our best to respond to your message.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-purple-500/30 bg-slate-900 p-8">
          <h2 className="mb-3 text-2xl font-bold text-white">
            Business Information
          </h2>

          <p className="mb-2 text-amber-400">
            MZ Digital Marketing
          </p>

          <p className="text-slate-400">
            Technology & Digital Solutions
          </p>

          <p className="mt-4 leading-7 text-slate-300">
            CreatorKit is a product by MZ Digital Marketing,
            developed to provide useful and accessible digital tools.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-white/10 bg-slate-900/70 p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            What to Include in a Support Request
          </h2>
          <p className="mb-4 leading-7 text-slate-300">
            To help us understand a technical problem, tell us which CreatorKit
            tool or page you were using, what you expected to happen and what
            happened instead. Include the browser and device type, the steps
            that led to the issue and any error message shown on screen.
          </p>
          <p className="leading-7 text-slate-300">
            If the problem relates to a file, describe its format and approximate
            size rather than attaching private material. Please do not send
            passwords, verification codes, payment details or other sensitive
            information in an email.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-white/10 bg-slate-900/70 p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            How We Can Help
          </h2>
          <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>Questions about using CreatorKit tools and their available features.</li>
            <li>Reports about errors, broken links or unexpected tool results.</li>
            <li>Suggestions for improving existing tools or adding useful features.</li>
            <li>Editorial corrections, accessibility feedback and business inquiries.</li>
          </ul>
          <p className="mt-4 leading-7 text-slate-300">
            Messages are reviewed by the MZ Digital Marketing team. We aim to
            provide a helpful response, although response times may vary.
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
