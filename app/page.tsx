import type { Metadata } from "next";
import Link from "next/link";
import ToolSearch from "@/components/ToolSearch";
import ToolCard from "@/components/ToolCard";
import ToolExplorer from "@/components/ToolExplorer";
import JsonLd from "@/components/JsonLd";
import { tools, site } from "@/lib/tools";
import { resources } from "@/lib/resources";
import { featuredSlugs } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Free Online Tools for Content Creators",
  description:
    "Use free online tools for YouTube, Instagram, TikTok and digital marketing. Create hashtags, thumbnails, QR codes and more with CreatorKit.",
  alternates: {
    // Next.js normalizes the root canonical to the origin without a trailing slash.
    canonical: new URL("/", site.url),
  },
  openGraph: {
    siteName: site.name,
    title: "Free Online Tools for Content Creators | CreatorKit",
    description:
      "Explore free browser-based tools for content creators and digital marketers.",
    url: `${site.url}/`,
    type: "website",
  },
};

const steps = [
  {
    title: "Pick a tool",
    text: "Search or browse by category to find the tool you need.",
  },
  {
    title: "Add your text or file",
    text: "Type your topic or choose a file from your device. No account needed.",
  },
  {
    title: "Copy or download",
    text: "Review the result, then copy it or save it to your device.",
  },
];

export default function Home() {
  const baseUrl = site.url.replace(/\/+$/, "");
  const canonicalHomeUrl = `${baseUrl}/`;

  const featured = featuredSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is (typeof tools)[number] => Boolean(t));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: site.name,
        url: canonicalHomeUrl,
        description:
          "Free browser-based tools for content creators and digital marketers.",
        publisher: { "@type": "Organization", name: "MZ Digital Marketing" },
      },
      {
        "@type": "Organization",
        name: "MZ Digital Marketing",
        url: canonicalHomeUrl,
        logo: `${baseUrl}/mz-logo.png`,
      },
    ],
  };

  return (
    <div className="space-y-16">
      <JsonLd data={jsonLd} />

      <section className="relative isolate overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-slate-950 via-[#100b24] to-purple-950 px-5 py-16 text-center shadow-2xl sm:px-10 sm:py-24">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />

        <div className="absolute left-5 top-16 hidden rotate-[-12deg] rounded-2xl border border-white/10 bg-white/10 p-4 text-5xl shadow-xl sm:block">
          ▶️
        </div>
        <div className="absolute bottom-28 left-10 hidden rotate-12 rounded-2xl border border-white/10 bg-white/10 p-4 text-5xl shadow-xl sm:block">
          📸
        </div>
        <div className="absolute right-5 top-16 hidden rotate-12 rounded-2xl border border-white/10 bg-white/10 p-4 text-5xl shadow-xl sm:block">
          🎵
        </div>
        <div className="absolute bottom-28 right-10 hidden rotate-[-10deg] rounded-2xl border border-white/10 bg-white/10 p-4 text-5xl shadow-xl sm:block">
          🎬
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2 text-sm font-semibold text-amber-300">
            ✨ Your All-in-One Creator Toolkit
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Everything Creators Need in
            <span className="block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              One Place
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
            Free tools for YouTube, Instagram and TikTok.
            Many tools run directly in your browser, with no sign-up required.
          </p>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-amber-400/40 bg-black/40 p-2 shadow-lg shadow-purple-900/30">
            <ToolSearch />
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["⚡", "100% Free", "No Sign-Up"],
              ["🛡️", "Privacy-Friendly", "Browser Processing"],
              ["🚀", "Browser-Based", "Simple Workflows"],
              ["❤️", "Made for Creators", "Creative Tools"],
            ].map(([icon, title, subtitle]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-5 backdrop-blur-sm"
              >
                <div className="text-3xl">{icon}</div>
                <p className="mt-2 text-sm font-bold text-white">{title}</p>
                <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="featured">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="featured"
                className="text-3xl font-extrabold text-white"
              >
                Popular Tools
              </h2>
              <p className="mt-2 text-slate-400">
                Start with the tools creators reach for most.
              </p>
            </div>

            <Link
              href="/tools"
              className="text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
            >
              View all {tools.length} tools →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <ToolCard key={t.slug} t={t} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="all-tools">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="all-tools"
              className="text-3xl font-extrabold text-white"
            >
              All Creator Tools
            </h2>
            <p className="mt-2 text-slate-400">
              Everything you need to create, edit and grow. Filter by
              category to narrow it down.
            </p>
          </div>

          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400">
            {tools.length} Tools Available
          </span>
        </div>

        <ToolExplorer />
      </section>

      <section aria-labelledby="how-it-works">
        <h2
          id="how-it-works"
          className="text-3xl font-extrabold text-white"
        >
          How CreatorKit Works
        </h2>

        <ol className="mt-7 grid gap-4 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-amber-400/20 bg-slate-900/60 p-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-black">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="creator-resources">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="creator-resources" className="text-3xl font-extrabold text-white">Helpful Creator Guides</h2>
            <p className="mt-2 text-slate-400">Practical reading for planning content and improving creative workflows.</p>
          </div>
          <Link href="/resources" className="text-sm font-semibold text-amber-400 hover:text-amber-300">View all resources →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {resources.slice(0, 4).map((article) => (
            <article key={article.slug} className="rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
              <h3 className="text-lg font-bold text-white">
                <Link href={`/resources/${article.slug}`} className="hover:text-amber-300">{article.title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{article.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="choose-workflow" className="space-y-6">
        <div>
          <h2 id="choose-workflow" className="text-3xl font-extrabold text-white">Choose the Right Tool for Your Creative Workflow</h2>
          <p className="mt-3 max-w-3xl leading-8 text-slate-300">
            Different creative tasks need different tools. A useful workflow starts by identifying the result you need, checking the requirements of the platform where you will publish, and choosing a tool that supports that task. CreatorKit groups its tools by common work areas so you can compare options before opening a tool.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <h3 className="text-xl font-bold text-white">Writing and text preparation</h3>
            <p className="mt-3 leading-7 text-slate-300">
              Text tools help with the preparation and review of written material. A word counter can help you check the length of an article, assignment or script. A character counter is useful when a profile, caption or title has a length limit. Generators for video titles, descriptions, hashtags, tags, captions and scripts can provide starting ideas, but the final wording should always match the actual content you plan to publish.
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              For better results, enter a specific topic and audience rather than a broad one-word prompt. Review every suggestion, remove unsupported claims, and add details that only you know about your project. Generated text is a draft for editing, not a substitute for checking facts or understanding your audience.
            </p>
            <Link href="/tools" className="mt-4 inline-flex font-semibold text-amber-400 hover:text-amber-300">Explore text and writing tools →</Link>
          </article>
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <h3 className="text-xl font-bold text-white">Images and visual design</h3>
            <p className="mt-3 leading-7 text-slate-300">
              Image tools support practical preparation tasks such as resizing, compression, thumbnail creation, collages, watermarks, background adjustments and file conversion. Before changing an image, keep an original copy. Choose dimensions based on the destination, check that important details remain visible, and inspect the exported file at the size where people will actually see it.
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              Compression settings involve a balance between file size and visual quality. A smaller file is not automatically a better image if text becomes hard to read or important detail disappears. Compare the result with the original before using it on a website, in a presentation or on a social profile.
            </p>
            <Link href="/tools" className="mt-4 inline-flex font-semibold text-amber-400 hover:text-amber-300">Explore image tools →</Link>
          </article>
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <h3 className="text-xl font-bold text-white">Video and audio workflows</h3>
            <p className="mt-3 leading-7 text-slate-300">
              Video utilities can help prepare clips, extract frames or audio, compress files, convert supported formats and draft subtitles. Start with a copy of the source file and confirm that the output format is accepted by the platform or editing application you intend to use. For short-form clips, review the beginning and ending carefully so the selected section has context and does not cut off an important point.
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              Automated subtitles and scripts need human review. Check names, technical terms, punctuation and timing against the original recording. A transcript can improve accessibility, but inaccurate captions may confuse viewers. Always preview the exported media before publishing or sharing it.
            </p>
            <Link href="/tools" className="mt-4 inline-flex font-semibold text-amber-400 hover:text-amber-300">Explore video tools →</Link>
          </article>
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <h3 className="text-xl font-bold text-white">Files, QR codes and everyday utilities</h3>
            <p className="mt-3 leading-7 text-slate-300">
              CreatorKit also includes utilities for QR codes and document workflows, including extracting text from supported images or PDFs and converting between image and PDF formats. Check the source file before processing it, make sure you have permission to use its contents, and compare extracted text with the original because OCR can misread small, blurred or complex text.
            </p>
            <p className="mt-3 leading-7 text-slate-300">
              A QR code stores the text or destination supplied when it is created. Scan the downloaded code with a phone before printing it, and confirm that the destination is correct. If the destination changes later, create and test an updated code rather than assuming an existing static code will update itself.
            </p>
            <Link href="/tools" className="mt-4 inline-flex font-semibold text-amber-400 hover:text-amber-300">Browse all CreatorKit utilities →</Link>
          </article>
        </div>
      </section>

      <section aria-labelledby="responsible-use" className="rounded-3xl border border-amber-400/20 bg-slate-900/70 p-7 sm:p-9">
        <h2 id="responsible-use" className="text-2xl font-extrabold text-white">Review Your Results Before Publishing</h2>
        <p className="mt-4 leading-8 text-slate-300">
          Online tools can make routine tasks faster, but the person publishing the result remains responsible for its accuracy, quality and suitability. Read generated copy aloud, check that titles and captions describe the real content, and verify links and contact details. For images and videos, inspect the complete export rather than relying only on a small preview. For extracted text, compare important names, numbers and dates with the source document.
        </p>
        <p className="mt-4 leading-8 text-slate-300">
          Platform requirements can change, and a suggested size, title or format may not be suitable for every account or publication. Use the official guidance from the destination platform when an exact technical limit matters. CreatorKit provides practical browser-based utilities and educational guidance; it does not guarantee search rankings, audience growth, engagement, monetization or approval by another service.
        </p>
        <p className="mt-4 leading-8 text-slate-300">
          Many CreatorKit file tools perform processing in your browser. The exact behavior depends on the individual tool and the file format it supports. Keep a backup of important source files, avoid uploading sensitive material to services you do not trust, and read the Privacy Policy for information about website data and optional analytics preferences.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href="/privacy-policy" className="font-semibold text-amber-400 hover:text-amber-300">Privacy Policy →</Link>
          <Link href="/editorial-policy" className="font-semibold text-amber-400 hover:text-amber-300">Editorial Policy →</Link>
          <Link href="/contact" className="font-semibold text-amber-400 hover:text-amber-300">Contact the team →</Link>
        </div>
      </section>

      <section className="rounded-3xl border border-amber-400/20 bg-slate-900 p-7 sm:p-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-400">
            About Our Platform
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-white">
            Why Choose CreatorKit?
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            CreatorKit is a collection of practical digital tools for
            content creators, social media marketers and online businesses.
            Our goal is to make everyday creative tasks easier through
            simple, accessible browser-based experiences.
          </p>

          <h3 className="mt-7 text-xl font-bold text-white">
            Tools for Different Creative Tasks
          </h3>
          <p className="mt-3 leading-8 text-slate-300">
            You can count words and characters, generate social media
            hashtags and video descriptions, create thumbnails, resize
            images, compress files and generate QR codes. Video and image
            tools also provide options for editing and preparing visual
            content.
          </p>

          <h3 className="mt-7 text-xl font-bold text-white">
            Simple Browser-Based Workflows
          </h3>
          <p className="mt-3 leading-8 text-slate-300">
            Select a tool, provide the required text or file, adjust the
            available settings and generate your result. Many file tools
            process content locally in your browser. Processing time
            depends on the file size and your device.
          </p>

          <h3 className="mt-7 text-xl font-bold text-white">
            Free and Accessible
          </h3>
          <p className="mt-3 leading-8 text-slate-300">
            CreatorKit aims to make useful digital features accessible
            without requiring users to create an account. We continue
            improving the platform to make its tools easier to understand
            and use.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              Learn More About Us →
            </Link>
            <Link
              href="/contact"
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              Contact CreatorKit →
            </Link>
            <Link
              href="/editorial-policy"
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              Read Our Editorial Policy →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
