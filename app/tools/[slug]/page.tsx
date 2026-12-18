import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, site } from "@/lib/tools";
import AdSlot from "@/components/AdSlot";
import ToolCard from "@/components/ToolCard";
import JsonLd from "@/components/JsonLd";
import { toolGuides } from "@/lib/tool-guides";
import { getRelatedResources } from "@/lib/related-resources";
import WordCounter from "@/components/tools/WordCounter";
import CharacterCounter from "@/components/tools/CharacterCounter";
import HashtagGenerator from "@/components/tools/HashtagGenerator";
import TitleGenerator from "@/components/tools/TitleGenerator";
import DescriptionGenerator from "@/components/tools/DescriptionGenerator";
import BioGenerator from "@/components/tools/BioGenerator";
import ImageCompressor from "@/components/tools/ImageCompressor";
import ImageResizer from "@/components/tools/ImageResizer";
import QrGenerator from "@/components/tools/QrGenerator";
import ThumbnailResizer from "@/components/tools/ThumbnailResizer";
import ThumbnailMaker from "@/components/tools/ThumbnailMaker";
import VideoToShorts from "@/components/video/VideoToShorts";
import AIPhotoEnhancer from "@/components/tools/AIPhotoEnhancer";
import ImagePdfToText from "@/components/tools/ImagePdfToText";
import ImagePdfConverter from "@/components/tools/ImagePdfConverter";
import ToolSuite from "@/components/tools/ToolSuite";

const map: Record<string, () => JSX.Element> = {
  "word-counter": WordCounter,
  "character-counter": CharacterCounter,
  "hashtag-generator": HashtagGenerator,
  "youtube-title-generator": TitleGenerator,
  "youtube-description-generator": DescriptionGenerator,
  "instagram-bio-generator": BioGenerator,
  "image-compressor": ImageCompressor,
  "image-resizer": ImageResizer,
  "qr-code-generator": QrGenerator,
  "youtube-thumbnail-resizer": ThumbnailResizer,
  "thumbnail-maker": ThumbnailMaker,
  "long-video-to-shorts": VideoToShorts,
  "ai-photo-enhancer": AIPhotoEnhancer,
  "image-pdf-to-text": ImagePdfToText,
  "image-pdf-converter": ImagePdfConverter,
  "social-media-post-maker": () => <ToolSuite slug="social-media-post-maker" />,
  "background-remover": () => <ToolSuite slug="background-remover" />,
  "photo-collage-maker": () => <ToolSuite slug="photo-collage-maker" />,
  "carousel-maker": () => <ToolSuite slug="carousel-maker" />,
  "watermark-maker": () => <ToolSuite slug="watermark-maker" />,
  "online-video-editor": () => <ToolSuite slug="online-video-editor" />,
  "auto-subtitle-generator": () => <ToolSuite slug="auto-subtitle-generator" />,
  "video-frame-extractor": () => <ToolSuite slug="video-frame-extractor" />,
  "video-compressor": () => <ToolSuite slug="video-compressor" />,
  "audio-extractor": () => <ToolSuite slug="audio-extractor" />,
  "video-format-converter": () => <ToolSuite slug="video-format-converter" />,
  "ai-caption-generator": () => <ToolSuite slug="ai-caption-generator" />,
  "video-script-generator": () => <ToolSuite slug="video-script-generator" />,
  "content-ideas-generator": () => <ToolSuite slug="content-ideas-generator" />,
  "youtube-tag-generator": () => <ToolSuite slug="youtube-tag-generator" />,
  "color-palette-generator": () => <ToolSuite slug="color-palette-generator" />,
  "font-pairing-tool": () => <ToolSuite slug="font-pairing-tool" />,
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);

  if (!t) return {};

  const title = t.seoTitle || `${t.name} - Free Online Tool`;
  const description =
    t.metaDescription ||
    t.description ||
    `Use CreatorKit's free ${t.name} online tool. Simple and easy-to-use tools for content creators.`;

  const baseUrl = site.url.replace(/\/+$/, "");
  const canonical = `${baseUrl}/tools/${t.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      siteName: site.name,
      title,
      description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  const C = map[slug];

  if (!t || !C) notFound();

  const baseUrl = site.url.replace(/\/+$/, "");
  const homeUrl = baseUrl;
  const url = `${baseUrl}/tools/${t.slug}`;
  const faqs = t.faqs ?? [];
  const guide = toolGuides[t.slug];
  const relatedResources = getRelatedResources({ slug: t.slug, title: t.name, description: t.description });

  const related = [
    ...tools.filter((x) => x.slug !== t.slug && x.category === t.category),
    ...tools.filter((x) => x.slug !== t.slug && x.category !== t.category),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: t.name,
        description: t.metaDescription || t.description,
        url,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: "MZ Digital Marketing" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "All Tools",
            item: `${baseUrl}/tools`,
          },
          { "@type": "ListItem", position: 3, name: t.name, item: url },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-amber-400">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/tools"
              className="transition-colors hover:text-amber-400"
            >
              All Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">
            {t.name}
          </li>
        </ol>
      </nav>

      <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-400">
        {t.category}
      </span>

      <h1 className="mt-3 text-3xl font-bold text-white">{t.name}</h1>

      <p className="mb-6 mt-2 text-slate-400">{t.description}</p>

      <C />

      <AdSlot id={`ad-${t.slug}`} />

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-white">About {t.name}</h2>

        <p className="leading-7 text-slate-400">{t.content}</p>

        <h2 className="pt-4 text-2xl font-bold text-white">
          How to Use {t.name}
        </h2>

        <ol className="list-decimal space-y-2 pl-6 leading-7 text-slate-400">
          {(t.howToUse ?? []).map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>

        {guide && (
          <>
            <h2 className="pt-4 text-2xl font-bold text-white">Practical Guide</h2>
            <p className="leading-7 text-slate-400">{guide.overview}</p>

            <h3 className="pt-2 text-lg font-semibold text-white">When This Tool Is Useful</h3>
            <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-400">
              {guide.bestFor.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h3 className="pt-2 text-lg font-semibold text-white">A Helpful Workflow</h3>
            <ol className="list-decimal space-y-2 pl-6 leading-7 text-slate-400">
              {guide.workflow.map((item) => <li key={item}>{item}</li>)}
            </ol>

            <h3 className="pt-2 text-lg font-semibold text-white">Tips for Better Results</h3>
            <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-400">
              {guide.qualityTips.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h3 className="pt-2 text-lg font-semibold text-white">Example</h3>
            <p className="leading-7 text-slate-400">{guide.example}</p>

            <h3 className="pt-2 text-lg font-semibold text-white">Important Limitations</h3>
            <p className="leading-7 text-slate-400">{guide.limitations}</p>
          </>
        )}

        {faqs.length > 0 && (
          <>
            <h2 className="pt-4 text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-slate-700 py-4 last:border-0"
              >
                <h3 className="font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 leading-7 text-slate-400">{faq.answer}</p>
              </div>
            ))}
          </>
        )}
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 id="related" className="text-2xl font-bold text-white">
              More Free Tools
            </h2>
            <Link
              href="/tools"
              className="text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
            >
              Browse all tools →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ToolCard key={r.slug} t={r} />
            ))}
          </div>
        </section>
      )}

      {relatedResources.length > 0 && (
        <section aria-labelledby="related-guides" className="mt-14 rounded-2xl border border-amber-400/20 bg-slate-900/60 p-6">
          <h2 id="related-guides" className="text-2xl font-bold text-white">Helpful Creator Guides</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Read practical guides related to this tool and its creative workflow.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedResources.map((resource) => (
              <li key={resource.slug}>
                <Link href={`/resources/${resource.slug}`} className="font-semibold text-amber-400 hover:text-amber-300 hover:underline">{resource.title}</Link>
                <p className="mt-1 text-sm leading-6 text-slate-400">{resource.description}</p>
              </li>
            ))}
          </ul>
          <Link href="/resources" className="mt-5 inline-flex text-sm font-semibold text-amber-400 hover:text-amber-300">View all creator guides →</Link>
        </section>
      )}
      <aside className="mt-10 border-t border-white/10 pt-5 text-sm leading-6 text-slate-500">
        <p>Tool information and guidance are published by the CreatorKit team at MZ Digital Marketing.</p>
        <p className="mt-1">Review our <Link href="/editorial-policy" className="text-amber-400 underline">editorial policy</Link> or <Link href="/contact" className="text-amber-400 underline">contact us</Link> to report an issue or suggest an update.</p>
      </aside>
    </article>
  );
}
