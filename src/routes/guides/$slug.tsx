import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { trackPhoneClick } from "@/lib/conversion-tracking";
import { guidesData, GuideArticle } from "@/data/guides";
import heroImg from "@/assets/hero.jpg";
import {
  BookOpen,
  ArrowRight,
  Clock,
  Calendar,
  ChevronRight,
  Sparkles,
  Phone,
  CheckCircle2,
  HelpCircle,
  Share2,
  Hammer,
} from "lucide-react";

export const Route = createFileRoute("/guides/$slug")({
  head: ({ params }) => {
    const guide = guidesData.find((g) => g.slug === params.slug);
    if (!guide) {
      return {
        meta: [
          { title: "Guide Not Found | Jhay's Construction" },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }

    const articleUrl = `https://www.jhaysconstruction.com/guides/${guide.slug}`;

    return {
      meta: [
        { title: `${guide.metaTitle} | Jhay's Construction` },
        { name: "description", content: guide.metaDescription },
        { property: "og:title", content: `${guide.metaTitle} | Jhay's Construction` },
        { property: "og:description", content: guide.metaDescription },
        { property: "og:url", content: articleUrl },
        { property: "og:type", content: "article" },
        { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: guide.metaTitle },
        { name: "twitter:description", content: guide.metaDescription },
        { name: "robots", content: "index, follow" },
      ],
      links: [{ rel: "canonical", href: articleUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": guide.title,
            "description": guide.summary,
            "datePublished": guide.publishDate,
            "dateModified": guide.modifiedDate,
            "author": {
              "@type": "Organization",
              "name": "Jhay's Construction",
              "url": "https://www.jhaysconstruction.com/"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Jhay's Construction",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.jhaysconstruction.com/logo.webp"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": articleUrl
            }
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.jhaysconstruction.com/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://www.jhaysconstruction.com/guides" },
              { "@type": "ListItem", "position": 3, "name": guide.title, "item": articleUrl }
            ]
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": guide.faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          }),
        }
      ],
    };
  },
  component: GuideDetailPage,
});

function GuideDetailPage() {
  const { slug } = Route.useParams();
  const guide = guidesData.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <div className="min-h-screen bg-white">
        <TopBar />
        <Header />
        <main id="main-content" className="max-w-4xl mx-auto px-4 py-24 text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Guide Not Found</h1>
          <p className="text-gray-600 mb-8">
            The remodeling guide you are looking for may have moved or been updated.
          </p>
          <a
            href="/guides"
            className="inline-flex items-center gap-2 bg-green-700 text-white font-bold px-8 py-3 rounded-lg text-sm hover:bg-green-800 transition-colors"
          >
            Browse All 10 Homeowner Guides <ArrowRight className="w-4 h-4" />
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedGuidesList = guidesData.filter((g) => guide.relatedGuides.includes(g.slug));

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Article Header & Breadcrumbs */}
        <section className="bg-gray-50 border-b border-gray-200 py-12">
          <div className="max-w-4xl mx-auto px-4">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs text-gray-500 mb-6">
              <a href="/" className="hover:text-green-700 transition-colors">Home</a>
              <span>›</span>
              <a href="/guides" className="hover:text-green-700 transition-colors">Guides</a>
              <span>›</span>
              <span className="text-gray-900 font-semibold truncate max-w-xs">{guide.title}</span>
            </nav>

            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-green-100 text-green-800 border border-green-200">
                {guide.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock className="w-3.5 h-3.5" /> {guide.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <Calendar className="w-3.5 h-3.5" /> Updated {guide.modifiedDate}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              {guide.title}
            </h1>

            <p className="text-lg text-gray-700 leading-relaxed font-medium">
              {guide.summary}
            </p>
          </div>
        </section>

        {/* Quick Answer Callout (Engineered for GEO / AEO & Featured Snippets) */}
        <section className="py-8 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="p-6 md:p-8 rounded-2xl bg-green-50 border-2 border-green-200 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-800 mb-3">
                <Sparkles className="w-4 h-4 text-green-700" /> Quick Summary / Key Answer
              </div>
              <p className="text-gray-900 font-semibold text-base md:text-lg leading-relaxed">
                {guide.quickAnswer}
              </p>
            </div>
          </div>
        </section>

        {/* Main Article Body */}
        <article className="py-8 bg-white">
          <div className="max-w-4xl mx-auto px-4 space-y-12">
            {guide.sections.map((section, idx) => (
              <section key={idx} className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 pb-2 border-b border-gray-200">
                  {section.heading}
                </h2>

                <div className="space-y-4 text-gray-700 leading-relaxed text-base">
                  {section.content.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Subsections if present */}
                {section.subsections && (
                  <div className="grid gap-6 mt-6">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{sub.title}</h3>
                        <div className="space-y-2 text-sm text-gray-700 leading-relaxed">
                          {sub.content.map((p, spIdx) => (
                            <p key={spIdx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Data Table if present */}
                {section.table && (
                  <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-100 text-gray-900 font-bold border-b border-gray-200">
                        <tr>
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-4">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-gray-50 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={`p-4 ${cIdx === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Author Attribution */}
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider block">Author &amp; Review</span>
                <span className="text-sm font-bold text-gray-900">Jhay's Construction Technical Editorial Team</span>
                <p className="text-xs text-gray-600 mt-0.5">Licensed New Jersey General Contractor • Howell Township, NJ 07731</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/estimate"
                  className="px-4 py-2 bg-green-700 text-white rounded-lg text-xs font-bold hover:bg-green-800 transition-colors shadow-sm"
                >
                  Consult an Expert
                </a>
              </div>
            </div>

            {/* FAQ Section */}
            <section className="pt-8 border-t border-gray-200">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-green-700" /> Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {guide.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="p-6 rounded-xl bg-gray-50 border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 text-base mb-2 flex items-start gap-2">
                      <span className="text-green-700 font-extrabold">Q:</span>
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed pl-6">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Service Banner */}
            <div className="p-8 rounded-2xl bg-[#0a280a] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-green-300 mb-1 block">Ready to Build?</span>
                <h3 className="text-2xl font-bold mb-2">{guide.relatedService.title}</h3>
                <p className="text-sm text-green-100 max-w-xl">
                  Schedule your free in-home consultation with our licensed team. We provide itemized quotes and 100% permit handling.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="/estimate"
                  className="px-6 py-3 bg-white text-green-950 font-bold rounded-lg text-xs tracking-wide hover:bg-gray-100 transition-colors text-center shadow-md"
                >
                  Get Free Estimate
                </a>
                <a
                  href="tel:7326731569"
                  onClick={() => trackPhoneClick(`guide_cta_${guide.slug}`)}
                  className="px-6 py-3 border border-white text-white font-bold rounded-lg text-xs tracking-wide hover:bg-white/10 transition-colors text-center"
                >
                  (732) 673-1569
                </a>
              </div>
            </div>

            {/* Related Guides Grid */}
            {relatedGuidesList.length > 0 && (
              <section className="pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                  Related Homeowner Guides
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {relatedGuidesList.map((rel) => (
                    <a
                      key={rel.slug}
                      href={`/guides/${rel.slug}`}
                      className="p-6 rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group block bg-gray-50"
                    >
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="font-bold uppercase tracking-wider text-green-700">{rel.category}</span>
                        <span>{rel.readTime}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-green-700 transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                        {rel.summary}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

