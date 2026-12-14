import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
  Search,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: "Homeowner Remodeling & Construction Guides | Jhay's Construction" },
      {
        name: "description",
        content:
          "Expert remodeling and construction guides for New Jersey homeowners. Cost breakdowns, permit rules, timelines, and material comparisons for kitchens, baths, additions & patios.",
      },
      { property: "og:title", content: "Homeowner Remodeling & Construction Guides | Jhay's Construction" },
      {
        property: "og:description",
        content:
          "Expert contractor advice, pricing breakdowns, and permit guides for NJ homeowners planning kitchen, bath, addition, patio, and paving projects.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/guides" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NJ Homeowner Remodeling Guides | Jhay's Construction" },
      { name: "twitter:description", content: "Real-world cost guides, permit advice, and construction planning for Central New Jersey homeowners." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/guides" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://www.jhaysconstruction.com/guides#collection",
          "name": "Jhay's Construction Homeowner Remodeling & Planning Guides",
          "url": "https://www.jhaysconstruction.com/guides",
          "description": "Expert contractor advice, pricing breakdowns, and permit guides for New Jersey homeowners planning kitchen, bath, addition, patio, and paving projects.",
          "publisher": {
            "@type": "GeneralContractor",
            "name": "Jhay's Construction",
            "telephone": "+17326731569",
            "url": "https://www.jhaysconstruction.com/"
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
            { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://www.jhaysconstruction.com/guides" }
          ]
        }),
      }
    ],
  }),
  component: GuidesIndexPage,
});

const categories = [
  "All",
  "Kitchen",
  "Bathroom",
  "Paving & Patios",
  "Additions",
  "Basement",
  "Planning & Guides",
] as const;

function GuidesIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredGuides = guidesData.filter((guide) => {
    const matchesCat = selectedCategory === "All" || guide.category === selectedCategory;
    const matchesSearch =
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[460px] flex items-center overflow-hidden">
          <img
            src={heroImg}
            alt="New Jersey homeowner remodeling and construction guides"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,40,10,0.88) 0%, rgba(26,124,26,0.78) 100%)" }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-white">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-5">
              <a href="/" className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/30 hover:bg-white/30 transition-colors">Home</a>
              <span className="text-white/60 text-xs">›</span>
              <span className="text-white/90 text-xs font-semibold">Homeowner Guides</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-green-300 mb-4">
              <BookOpen className="w-3.5 h-3.5" /> Expert Contractor Advice &amp; Cost Transparency
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 max-w-3xl">
              New Jersey Homeowner <span style={{ color: "#6ee65a" }}>Remodeling Guides</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Transparent pricing, permit requirements, realistic timelines, and technical insights from the licensed general contractors at Jhay's Construction.
            </p>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="py-8 bg-gray-50 border-b border-gray-200 sticky top-0 z-20 backdrop-blur-md bg-gray-50/95">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded-full transition-all ${
                    selectedCategory === cat
                      ? "bg-green-700 text-white shadow-sm"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-green-600 hover:text-green-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-full border border-gray-200 bg-white focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
              />
            </div>
          </div>
        </section>

        {/* Guides Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-extrabold text-gray-900">
                {selectedCategory === "All" ? "All Homeowner Guides" : `${selectedCategory} Articles`}
                <span className="text-sm font-normal text-gray-500 ml-2">({filteredGuides.length} articles)</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredGuides.map((guide) => (
                <article
                  key={guide.slug}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-green-400 transition-all flex flex-col justify-between group"
                >
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-green-50 text-green-800 border border-green-200">
                        {guide.category}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-gray-500">
                        <Clock className="w-3 h-3" /> {guide.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-3 leading-snug">
                      <a href={`/guides/${guide.slug}`}>{guide.title}</a>
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="px-7 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Updated {guide.modifiedDate}
                    </span>
                    <a
                      href={`/guides/${guide.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-green-700 group-hover:translate-x-0.5 transition-transform"
                    >
                      Read Guide <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {filteredGuides.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-200">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">No matching guides found</h3>
                <p className="text-sm text-gray-600 mb-6">Try adjusting your search query or category filter.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="px-6 py-2.5 bg-green-700 text-white rounded-lg text-xs font-bold hover:bg-green-800 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Strip */}
        <section className="py-20" style={{ background: "linear-gradient(135deg, #0a280a 0%, #1a7c1a 100%)" }}>
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Have Questions About an Upcoming Project?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Speak directly with our project managers for honest, transparent advice and an in-home estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-10 py-4 rounded-lg text-sm tracking-wide shadow-xl hover:bg-gray-50 transition-all hover:scale-105"
              >
                Request Free Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("guides_index_cta_strip")}
                className="inline-flex items-center gap-2 border-2 border-white text-white font-bold px-10 py-4 rounded-lg text-sm tracking-wide hover:bg-white/10 transition-all"
              >
                Call (732) 673-1569
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

