import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Editorial Policy and Content Standards | CreatorKit",
  description: "Learn who publishes CreatorKit guides, how educational content is prepared, checked, updated and corrected.",
  alternates: { canonical: `${site.url.replace(/\/+$/, "")}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
        <Link href="/" className="hover:text-amber-400">Home</Link><span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-slate-200">Editorial Policy</span>
      </nav>
      <header className="mb-10">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">Transparency</p>
        <h1 className="text-4xl font-extrabold text-white">Editorial Policy</h1>
        <p className="mt-4 leading-7 text-slate-400">How CreatorKit prepares and maintains practical guides for content creators.</p>
      </header>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">Publisher and authorship</h2>
          <p className="leading-8 text-slate-300">CreatorKit is a digital tools website published by MZ Digital Marketing. Educational guides on this website are attributed to the CreatorKit Editorial Team. This is a publisher-level byline, not a claim that an individual author holds a particular qualification or professional licence. We do not publish personal credentials unless they can be verified and are relevant to the subject.</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">How we prepare content</h2>
          <p className="leading-8 text-slate-300">Our guides are intended to explain practical workflows in clear language. We aim to provide original explanations, useful steps, examples, limitations and links to relevant primary or authoritative documentation. When a guide describes a CreatorKit feature, the description should reflect the feature's actual behaviour rather than promise guaranteed outcomes.</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">Accuracy and review</h2>
          <p className="leading-8 text-slate-300">Platform interfaces, file requirements and third-party policies can change. We review relevant content when a tool or workflow changes and update dates when a meaningful revision is made. Readers should consult the linked provider documentation for current platform-specific requirements. A guide is general educational information, not legal, financial, medical or other professional advice.</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">Corrections and feedback</h2>
          <p className="leading-8 text-slate-300">If you find an error, outdated instruction or broken reference, please contact us with the page URL and a description of the issue. We can review the report and correct material that is inaccurate or unclear.</p>
          <p className="mt-3"><Link href="/contact" className="font-semibold text-amber-400 underline">Contact CreatorKit</Link></p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">Independence and disclosures</h2>
          <p className="leading-8 text-slate-300">We aim to explain tools and workflows based on their usefulness and limitations. Any sponsorship or affiliate relationship relevant to a page should be disclosed clearly on that page. Links to external documentation are provided for additional information; those websites have their own terms and privacy practices.</p>
        </section>
      </div>
      <p className="mt-10 text-sm text-slate-500">Publisher: MZ Digital Marketing · Website: CreatorKit</p>
    </article>
  );
}
