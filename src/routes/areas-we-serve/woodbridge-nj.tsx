import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { trackPhoneClick } from "@/lib/conversion-tracking";
import heroImg from "@/assets/hero.jpg";
import kitchenImg from "@/assets/kitchen.webp";
import bathroomImg from "@/assets/bathroom.jpeg";
import patiosImg from "@/assets/patios.jpg";
import drivewayImg from "@/assets/driveway.jpeg";
import {
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  ChevronRight,
  Hammer,
  Home,
  Award,
  Sparkles,
  BookOpen,
} from "lucide-react";

export const Route = createFileRoute("/areas-we-serve/woodbridge-nj")({
  head: () => ({
    meta: [
      { title: "General Contractor Woodbridge NJ | Jhay's Construction" },
      {
        name: "description",
        content:
          "Licensed general contractor serving Woodbridge Township, NJ (07095). Home additions, custom kitchen remodeling, bathroom renovations, paver patios & paving. Call (732) 673-1569.",
      },
      { property: "og:title", content: "General Contractor Woodbridge NJ | Jhay's Construction" },
      {
        property: "og:description",
        content:
          "Licensed residential contractor serving Woodbridge, Colonia, Iselin, Fords & Avenel. Kitchens, baths, additions, patios, and paving by Jhay's Construction.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/areas-we-serve/woodbridge-nj" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "General Contractor Woodbridge NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Middlesex County licensed builder and remodeling contractor serving Woodbridge Township, NJ." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/areas-we-serve/woodbridge-nj" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          "@id": "https://www.jhaysconstruction.com/#business",
          "name": "Jhay's Construction - Woodbridge NJ Service Area",
          "url": "https://www.jhaysconstruction.com/areas-we-serve/woodbridge-nj",
          "telephone": "+17326731569",
          "email": "jhaycconstruction@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "735 Hulses Corner Rd",
            "addressLocality": "Howell Township",
            "addressRegion": "NJ",
            "postalCode": "07731",
            "addressCountry": "US"
          },
          "areaServed": {
            "@type": "City",
            "name": "Woodbridge Township, NJ"
          },
          "description": "General contracting and residential remodeling in Woodbridge Township, NJ: second-story additions, kitchen renovations, master bathrooms, finished basements, paver patios, and driveway paving."
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.jhaysconstruction.com/" },
            { "@type": "ListItem", "position": 2, "name": "Areas We Serve", "item": "https://www.jhaysconstruction.com/areas-we-serve" },
            { "@type": "ListItem", "position": 3, "name": "Woodbridge, NJ", "item": "https://www.jhaysconstruction.com/areas-we-serve/woodbridge-nj" }
          ]
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do you handle building permits with Woodbridge Township Code Enforcement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we file all required architectural plans, structural engineering calculations, and building permits directly with the Woodbridge Township Department of Planning & Development at 1 Main Street."
              }
            },
            {
              "@type": "Question",
              "name": "Which communities within Woodbridge Township do you serve?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We serve all Woodbridge Township communities including Colonia, Iselin, Fords, Avenel, Hopelawn, Menlo Park Terrace, Port Reading, Sewaren, and downtown Woodbridge."
              }
            },
            {
              "@type": "Question",
              "name": "Can you handle split-level and bi-level home additions in Woodbridge?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Woodbridge features many mid-century split-level and bi-level residences. We specialize in second-story additions, rear family room extensions, and structural wall removals to modernize these classic home layouts."
              }
            }
          ]
        }),
      }
    ],
  }),
  component: WoodbridgeLocationPage,
});

const localServices = [
  {
    title: "Second-Story Additions & Expansions",
    href: "/services/home-additions",
    img: heroImg,
    desc: "Master suite additions, full second-story build-ups, and rear extensions engineered for Colonia and Woodbridge residential lot lines.",
  },
  {
    title: "Kitchen Remodeling in Woodbridge",
    href: "/services/kitchen-remodeling",
    img: kitchenImg,
    desc: "Open-concept layout modifications, load-bearing beam installations, custom cabinets, and large quartz islands for modern entertaining.",
  },
  {
    title: "Bathroom Renovations in Woodbridge",
    href: "/services/bathroom-remodeling",
    img: bathroomImg,
    desc: "Curbless walk-in showers, custom tile work, modern vanities, radiant heated flooring, and lifetime-warrantied waterproofing systems.",
  },
  {
    title: "Driveway Paving & Paver Patios",
    href: "/services/driveway-paving",
    img: drivewayImg,
    desc: "Durable hot-mix asphalt driveways, Belgian block granite borders, and interlocking paver patios designed for Northern Middlesex homes.",
  },
];

const neighborhoods = [
  "Colonia",
  "Iselin",
  "Fords",
  "Avenel",
  "Hopelawn",
  "Menlo Park Terrace",
  "Port Reading",
  "Sewaren",
  "Woodbridge Proper",
  "Keasbey",
];

const faqs = [
  {
    q: "Do you handle building permits with Woodbridge Township Code Enforcement?",
    a: "Yes. Jhay's Construction files all required architectural plans, structural engineering calculations, and building permits directly with the Woodbridge Township Department of Planning & Development at 1 Main Street.",
  },
  {
    q: "Which communities within Woodbridge Township do you serve?",
    a: "We serve all Woodbridge Township communities including Colonia, Iselin, Fords, Avenel, Hopelawn, Menlo Park Terrace, Port Reading, Sewaren, and downtown Woodbridge.",
  },
  {
    q: "Can you handle split-level and bi-level home additions in Woodbridge?",
    a: "Yes. Woodbridge features many mid-century split-level and bi-level residences. We specialize in second-story additions, rear family room extensions, and structural wall removals to modernize these classic home layouts.",
  },
  {
    q: "How do I schedule a free remodeling estimate in Woodbridge?",
    a: "Call us directly at (732) 673-1569 or submit our online estimate form. We will schedule a convenient in-home consultation to discuss your vision, inspect the site, and deliver an itemized quote.",
  },
];

function WoodbridgeLocationPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[520px] flex items-center overflow-hidden">
          <img
            src={heroImg}
            alt="Licensed general contractor serving Woodbridge Township NJ homes"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,40,10,0.88) 0%, rgba(26,124,26,0.78) 100%)" }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-white">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-5">
              <a href="/" className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/30 hover:bg-white/30 transition-colors">Home</a>
              <span className="text-white/60 text-xs">›</span>
              <a href="/areas-we-serve" className="text-white/80 text-xs font-semibold hover:text-white transition-colors">Areas We Serve</a>
              <span className="text-white/60 text-xs">›</span>
              <span className="text-white/90 text-xs font-semibold">Woodbridge, NJ</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-green-300 mb-4">
              <MapPin className="w-3.5 h-3.5" /> Serving Woodbridge Township, Middlesex County, NJ (07095)
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 max-w-3xl">
              General Contractor in <span style={{ color: "#6ee65a" }}>Woodbridge, NJ</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Specializing in home additions, custom kitchen remodels, spa bathroom renovations, paver patios, and durable driveway paving across Colonia, Iselin, Fords, and Woodbridge Township.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-lg text-sm tracking-wide shadow-xl transition-all hover:scale-105"
                style={{ background: "#1a7c1a" }}
              >
                Get Free Estimate in Woodbridge <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("woodbridge_hero")}
                className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-lg text-sm tracking-wide bg-white text-gray-800 shadow-xl hover:bg-gray-50 transition-all"
              >
                Call (732) 673-1569
              </a>
            </div>
          </div>
        </section>

        {/* Local Context */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Middlesex County Builder</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                  Experienced General Contracting for Woodbridge Residents
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  As one of Middlesex County's most established communities, Woodbridge Township features diverse housing stock—from charming colonials in Colonia and Iselin to split-level homes in Fords and Avenel. Jhay's Construction brings 23 years of hands-on building experience to every remodeling project.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  We handle the entire municipal permitting process with the Woodbridge Township Department of Planning &amp; Development at 1 Main Street, ensuring all structural engineering, mechanical rough-ins, and final certificates of approval are secured smoothly.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-150">
                    <div className="font-bold text-gray-900 text-sm mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-green-600" /> 1 Main St Permitting
                    </div>
                    <p className="text-xs text-gray-600">Turnkey plan filing and code inspection management.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-150">
                    <div className="font-bold text-gray-900 text-sm mb-1 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-green-600" /> Licensed &amp; Insured
                    </div>
                    <p className="text-xs text-gray-600">NJ HIC licensed with $2M liability coverage.</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-gray-50 p-8 rounded-2xl border border-gray-200">
                <h3 className="font-display font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-700" /> Woodbridge Communities We Serve
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Providing full general contracting across all 10 Woodbridge sections:
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {neighborhoods.map((n) => (
                    <div key={n} className="flex items-center gap-2 text-xs font-semibold text-gray-700 p-2 rounded-lg bg-white border border-gray-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200 text-center">
                  <a href="tel:7326731569" onClick={() => trackPhoneClick("woodbridge_neighborhood_box")} className="text-xs font-bold text-green-700 hover:underline">
                    Woodbridge Estimate Line: (732) 673-1569
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 bg-[#fbfbfb] border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Full-Scope Services</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Popular Remodeling Services in Woodbridge, NJ
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Engineered for functionality, enhanced home equity, and lasting comfort.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {localServices.map((svc) => (
                <div key={svc.title} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row">
                  <div className="sm:w-2/5 relative h-48 sm:h-auto">
                    <img
                      src={svc.img}
                      alt={`${svc.title} by Jhay's Construction`}
                      width={600}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{svc.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{svc.desc}</p>
                    </div>
                    <a href={svc.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-green-700 hover:text-green-800 transition-colors">
                      Learn More <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-bold text-gray-800 bg-white border border-gray-300 px-6 py-3 rounded-full hover:border-green-600 hover:text-green-700 transition-colors shadow-sm"
              >
                Explore All Services <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Homeowner Guides */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-2 block">Woodbridge Homeowner Resources</span>
                <h2 className="text-2xl font-extrabold text-gray-900">Planning &amp; Contractor Guides</h2>
              </div>
              <a href="/guides" className="text-sm font-bold text-[#1a7c1a] hover:underline mt-2 md:mt-0 flex items-center gap-1">
                View All 10 Guides <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <a href="/guides/choosing-general-contractor-nj" className="p-5 rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group block">
                <BookOpen className="w-5 h-5 text-green-700 mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700">How to Choose a Reliable General Contractor in New Jersey</h3>
                <p className="text-xs text-gray-600">Verification steps for DCA license verification, insurance certificate checks, and Middlesex contract terms.</p>
              </a>
              <a href="/guides/kitchen-renovation-timeline" className="p-5 rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group block">
                <Hammer className="w-5 h-5 text-green-700 mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700">How Long Does a Kitchen Renovation Take?</h3>
                <p className="text-xs text-gray-600">Phase-by-phase realistic schedule from demolition and rough-ins to cabinet delivery and inspection sign-off.</p>
              </a>
            </div>
          </div>
        </section>

        {/* Local FAQ */}
        <section className="py-24 bg-gray-50 border-t border-gray-200">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Common Questions</span>
              <h2 className="text-3xl font-extrabold text-gray-900">Woodbridge NJ Contracting FAQs</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-start gap-2">
                    <span className="text-green-700 font-extrabold shrink-0">Q:</span>
                    {faq.q}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed pl-5">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Surrounding Communities Grid */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#008000]" /> Explore Other Communities We Serve
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-sm">
              {[
                { name: "Howell, NJ", href: "/areas-we-serve/howell-nj" },
                { name: "Freehold, NJ", href: "/areas-we-serve/freehold-nj" },
                { name: "Jackson, NJ", href: "/areas-we-serve/jackson-township-nj" },
                { name: "Brick, NJ", href: "/areas-we-serve/brick-township-nj" },
                { name: "Lakewood, NJ", href: "/areas-we-serve/lakewood-nj" },
                { name: "Toms River, NJ", href: "/areas-we-serve/toms-river-nj" },
                { name: "Old Bridge, NJ", href: "/areas-we-serve/old-bridge-nj" },
                { name: "Perth Amboy, NJ", href: "/areas-we-serve/perth-amboy-nj" },
                { name: "Allentown, NJ", href: "/areas-we-serve/allentown-nj" },
                { name: "All Service Areas", href: "/areas-we-serve" },
              ].map((town) => (
                <a
                  key={town.name}
                  href={town.href}
                  className="p-3 rounded-lg border border-gray-200 hover:border-green-600 hover:text-green-700 transition-colors bg-gray-50 flex items-center justify-between font-medium"
                >
                  <span>{town.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Strip */}
        <section className="py-20" style={{ background: "linear-gradient(135deg, #0a280a 0%, #1a7c1a 100%)" }}>
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Ready to Renovate in Woodbridge Township?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Contact Jhay's Construction today for a free on-site consultation and guaranteed pricing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-10 py-4 rounded-lg text-sm tracking-wide shadow-xl hover:bg-gray-50 transition-all hover:scale-105"
              >
                Get Free Estimate in Woodbridge <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("woodbridge_cta_strip")}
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

