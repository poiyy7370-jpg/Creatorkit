import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About CreatorKit | MZ Digital Marketing",
  description: "Meet the CreatorKit Editorial Team, learn about our practical experience building creator tools, and review our publishing standards and sources.",
  alternates: { canonical: `${site.url.replace(/\\/+$/, "")}/about` },
  openGraph: {
    siteName: site.name,
    title: "About CreatorKit | MZ Digital Marketing",
    description: "Learn about CreatorKit, our team, practical tool-building experience and editorial approach.",
    url: `${site.url.replace(/\\/+$/, "")}/about`,
    type: "website",
  },
};

const references = [
  {
    label: "Google Search Central: Creating Helpful, Reliable, People-First Content",
    url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    description: "Google's guidance on useful content, transparent authorship and demonstrating first-hand experience.",
  },
  {
    label: "W3C Web Accessibility Initiative",
    url: "https://www.w3.org/WAI/",
    description: "Standards and practical guidance for making web content more accessible.",
  },
  {
    label: "MDN Web Docs: Web APIs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API",
    description: "Technical documentation for browser capabilities used in web applications.",
  },
];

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
          <h2 className="mb-4 text-2xl font-bold text-white">Practical Experience and Areas of Work</h2>
          <p className="mb-4 leading-8 text-slate-300">The CreatorKit team’s practical experience is reflected in the design, implementation and ongoing maintenance of browser-based creator utilities. Our work covers common creator workflows such as text preparation, social content planning, image processing, thumbnail creation and file conversion.</p>
          <p className="mb-4 leading-8 text-slate-300">For tools we publish, we document the intended use, explain the main steps, and describe known limitations. We consider browser compatibility, input and output behaviour, usability and privacy implications when reviewing features. Tool-specific pages provide the most relevant instructions and limitations.</p>
          <p className="leading-8 text-slate-300">We do not claim academic degrees, professional licences, industry awards or third-party certifications that have not been independently verified. Our experience statements describe the platform work and subject areas we actually maintain.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Our Publisher and Authors</h2>
          <p className="mb-4 leading-8 text-slate-300">CreatorKit is published by MZ Digital Marketing. Practical educational guides are attributed to the CreatorKit Editorial Team. This is a publisher-level byline; it identifies the team responsible for preparing and maintaining the guides rather than implying an individual author’s professional qualification.</p>
          <p className="leading-8 text-slate-300">Each creator guide displays its byline, publication date and update date. Readers can learn about our review and correction process in the editorial policy or contact us to report an issue.</p>
          <Link href="/editorial-policy" className="mt-4 inline-block font-semibold text-amber-400 underline">Read our Editorial Policy</Link>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">How CreatorKit Works</h2>
          <p className="mb-4 leading-8 text-slate-300">Visitors can choose a tool, enter text or select a file, adjust available settings and review the result. Many tools process content locally in the browser. Some features rely on third-party libraries or content delivery services, as described in our Privacy Policy.</p>
          <p className="leading-8 text-slate-300">Tool pages explain practical use cases, instructions and known limitations. Automated suggestions and visual effects should be reviewed before use; no tool can guarantee social media growth or a particular professional outcome.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Our Mission</h2>
          <p className="leading-8 text-slate-300">Our mission is to make useful digital technology more accessible by building practical tools with a simple and user-friendly experience.</p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-7">
          <h2 className="mb-4 text-2xl font-bold text-white">Useful Standards and Further Reading</h2>
          <p className="mb-4 leading-8 text-slate-300">We refer to established technical and accessibility documentation when reviewing web features and preparing educational material. These independent resources provide additional context and are not endorsements of CreatorKit.</p>
          <ul className="space-y-4">
            {references.map((reference) => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-400 underline hover:text-amber-300">{reference.label}</a>
                <p className="mt-1 text-sm leading-6 text-slate-400">{reference.description}</p>
              </li>
            ))}
          </ul>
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
