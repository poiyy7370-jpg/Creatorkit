import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About CreatorKit | MZ Digital Marketing",
  description: "Learn about CreatorKit, a digital tools platform by MZ Digital Marketing, our mission, tools and editorial approach.",
  alternates: { canonical: `${site.url.replace(/\/+$/, "")}/about` },
  openGraph: {
    siteName: site.name,
    title: "About CreatorKit | MZ Digital Marketing",
    description: "Learn about CreatorKit, our mission and the digital tools we build for creators and marketers.",
    url: `${site.url.replace(/\/+$/, "")}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-5 py-16 text-slate-200">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">About CreatorKit</p>
          <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">Tools That Make <span className="gold-text">Creating Easier</span></h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-400">CreatorKit provides simple and useful digital tools to help creators, marketers and businesses work smarter and save time.</p>
        </div>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Who We Are</h2>
          <p className="leading-8 text-slate-300">CreatorKit is a digital tools platform published by MZ Digital Marketing. It brings together browser-based utilities for content creation, image editing, text processing and common online workflows. The website is designed to make these tasks accessible without requiring an account for its core tools.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">What We Offer</h2>
          <ul className="space-y-3 leading-7 text-slate-300">
            <li>• Text utilities and social media idea generators</li>
            <li>• YouTube thumbnail resizing and creation tools</li>
            <li>• Image compression, resizing and PDF utilities</li>
            <li>• Browser-based photo and video workflows</li>
          </ul>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">How CreatorKit Works</h2>
          <p className="mb-4 leading-8 text-slate-300">Visitors can choose a tool, enter text or select a file, adjust available settings and review the result. Many tools process content locally in the browser. Some features rely on third-party libraries or content delivery services, as described in our Privacy Policy.</p>
          <p className="leading-8 text-slate-300">Tool pages explain practical use cases, instructions and known limitations. Automated suggestions and visual effects should be reviewed before use; no tool can guarantee social media growth or a particular professional outcome.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Our Publisher and Editorial Team</h2>
          <p className="mb-4 leading-8 text-slate-300">CreatorKit is published by MZ Digital Marketing. Practical educational guides are attributed to the CreatorKit Editorial Team. This is a publisher-level byline; we do not claim individual professional credentials or qualifications unless they are specifically verified and relevant to a subject.</p>
          <p className="leading-8 text-slate-300">Our content aims to use clear explanations, practical steps, accurate descriptions of tool behaviour, stated limitations and links to relevant documentation. We welcome corrections and feedback through our Contact page.</p>
          <Link href="/editorial-policy" className="mt-4 inline-block font-semibold text-amber-400 underline">Read our Editorial Policy</Link>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Our Mission</h2>
          <p className="leading-8 text-slate-300">Our mission is to make useful digital technology more accessible by building practical tools with a simple and user-friendly experience.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-purple-500/30 bg-slate-900 p-7 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">A Product by MZ Digital Marketing</h2>
          <p className="mb-2 text-amber-400">Technology & Digital Solutions</p>
          <p className="text-slate-400">For support or business inquiries, contact our team through the official Contact page.</p>
          <Link href="/contact" className="mt-4 inline-block font-semibold text-amber-400 underline">Contact CreatorKit</Link>
        </section>

        <div className="text-center"><Link href="/tools" className="btn">Explore Our Tools</Link></div>
      </div>
    </div>
  );
}
