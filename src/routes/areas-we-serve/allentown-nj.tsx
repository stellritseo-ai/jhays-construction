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

export const Route = createFileRoute("/areas-we-serve/allentown-nj")({
  head: () => ({
    meta: [
      { title: "General Contractor Allentown NJ | Jhay's Construction" },
      {
        name: "description",
        content:
          "Licensed general contractor serving Allentown & Upper Freehold, NJ (08501). Custom home additions, historic home renovations, luxury kitchens, paver patios & paving. Call (732) 673-1569.",
      },
      { property: "og:title", content: "General Contractor Allentown NJ | Jhay's Construction" },
      {
        property: "og:description",
        content:
          "Premier general contractor serving Allentown Borough and Upper Freehold, Monmouth County, NJ. Kitchens, baths, additions, paver patios, and long driveway paving.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/areas-we-serve/allentown-nj" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "General Contractor Allentown NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Monmouth County licensed builder and remodeling contractor serving Allentown & Upper Freehold, NJ." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/areas-we-serve/allentown-nj" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          "@id": "https://www.jhaysconstruction.com/#business",
          "name": "Jhay's Construction - Allentown NJ Service Area",
          "url": "https://www.jhaysconstruction.com/areas-we-serve/allentown-nj",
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
          "areaServed": [
            { "@type": "City", "name": "Allentown, NJ" },
            { "@type": "City", "name": "Upper Freehold, NJ" }
          ],
          "description": "General contracting and custom home renovation serving Allentown Borough and Upper Freehold, NJ: historic home updates, luxury kitchen remodeling, master bathroom renovations, paver patios, and long driveway paving."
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
            { "@type": "ListItem", "position": 3, "name": "Allentown, NJ", "item": "https://www.jhaysconstruction.com/areas-we-serve/allentown-nj" }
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
              "name": "Do you serve both Allentown Borough and Upper Freehold Township?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we regularly complete residential additions, historic restorations, and long paving projects across both Allentown Borough and the sprawling properties of Upper Freehold Township."
              }
            },
            {
              "@type": "Question",
              "name": "Do you handle building permits with Allentown Borough Code Enforcement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we file all required architectural plans, historic commission submittals where required, and UCC building permits with the Allentown Borough Construction Office on North Main Street."
              }
            },
            {
              "@type": "Question",
              "name": "Can you pave long rural and equestrian driveways in Upper Freehold?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we have heavy commercial paving equipment, subgrade grading machinery, and tandem rollers capable of installing durable asphalt driveways of 300+ feet with Belgian block curbing."
              }
            }
          ]
        }),
      }
    ],
  }),
  component: AllentownLocationPage,
});

const localServices = [
  {
    title: "Historic Renovations & Additions",
    href: "/services/home-additions",
    img: heroImg,
    desc: "Seamless architectural additions, master bedroom wings, and structural renovations that harmonize with Allentown's historic charm.",
  },
  {
    title: "Luxury Kitchen Remodeling",
    href: "/services/kitchen-remodeling",
    img: kitchenImg,
    desc: "Custom furniture-grade cabinetry, natural stone countertops, expansive farm-style islands, and commercial appliance integrations.",
  },
  {
    title: "Master Bathroom Renovations",
    href: "/services/bathroom-remodeling",
    img: bathroomImg,
    desc: "Freestanding soaking tubs, curbless walk-in showers, heated stone flooring, and custom dual vanities built to last.",
  },
  {
    title: "Long Driveway Paving & Patios",
    href: "/services/driveway-paving",
    img: drivewayImg,
    desc: "Heavy-duty asphalt paving for long country drives, Belgian block borders, and Cambridge or Techo-Bloc outdoor living patios.",
  },
];

const neighborhoods = [
  "Allentown Historic District",
  "Main Street & High Street",
  "Lake Drive & Doctors Creek Vicinity",
  "Upper Freehold Rural Estates",
  "Cream Ridge Environs",
  "Breza Road Area",
  "Ellisdale Road Corridor",
  "Walnford Park Vicinity",
  "Sharon Road Neighborhood",
  "Route 524 / 539 Corridors",
];

const faqs = [
  {
    q: "Do you serve both Allentown Borough and Upper Freehold Township?",
    a: "Yes! We work throughout Allentown Borough as well as the surrounding rural and equestrian properties in Upper Freehold Township.",
  },
  {
    q: "Do you handle building permits with Allentown Borough Code Enforcement?",
    a: "Yes. Jhay's Construction prepares complete plans and handles permit filings directly through the Allentown Borough Construction Office at 8 N Main Street and the Upper Freehold Township municipal offices.",
  },
  {
    q: "Can you pave long rural and equestrian driveways in Upper Freehold?",
    a: "Yes. With our own heavy rollers, graders, and paving crews, we specialize in paving extended rural driveways (200 to 500+ feet) with proper aggregate crowning and drainage swales.",
  },
  {
    q: "How far is Jhay's Construction from Allentown, NJ?",
    a: "Our headquarters in Howell is just 15 minutes east via Interstate 195, making daily site visits, material deliveries, and project coordination quick and convenient.",
  },
];

function AllentownLocationPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[520px] flex items-center overflow-hidden">
          <img
            src={heroImg}
            alt="Licensed general contractor serving Allentown and Upper Freehold NJ estates"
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
              <span className="text-white/90 text-xs font-semibold">Allentown, NJ</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-green-300 mb-4">
              <MapPin className="w-3.5 h-3.5" /> Serving Allentown &amp; Upper Freehold, Monmouth County, NJ (08501)
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 max-w-3xl">
              General Contractor in <span style={{ color: "#6ee65a" }}>Allentown, NJ</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Tailored general contracting, historic home renovations, home additions, luxury kitchens, paver patios, and long driveway paving across Allentown Borough and Upper Freehold.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-lg text-sm tracking-wide shadow-xl transition-all hover:scale-105"
                style={{ background: "#1a7c1a" }}
              >
                Get Free Estimate in Allentown <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("allentown_hero")}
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
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Western Monmouth County Craftsmen</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                  High-End Building for Allentown &amp; Upper Freehold Properties
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  From historic 19th-century residences along Main Street in Allentown Borough to sprawling custom estates, equestrian farms, and colonials in Upper Freehold, Jhay's Construction offers the specialized craftsmanship required for high-character homes.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Located just down Interstate 195 in Howell, our crews deliver prompt site mobilization, heavy machinery capacity, and complete municipal permit management with the Allentown Borough Construction Office on North Main Street.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-150">
                    <div className="font-bold text-gray-900 text-sm mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-green-600" /> Historic &amp; UCC Code
                    </div>
                    <p className="text-xs text-gray-600">Full permit compliance on North Main St.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-150">
                    <div className="font-bold text-gray-900 text-sm mb-1 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-green-600" /> 15 Minutes via I-195
                    </div>
                    <p className="text-xs text-gray-600">Direct highway access for daily supervision.</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-gray-50 p-8 rounded-2xl border border-gray-200">
                <h3 className="font-display font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-700" /> Allentown &amp; Upper Freehold Areas
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Providing full general contracting across local neighborhoods:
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
                  <a href="tel:7326731569" onClick={() => trackPhoneClick("allentown_neighborhood_box")} className="text-xs font-bold text-green-700 hover:underline">
                    Allentown Estimate Line: (732) 673-1569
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Specialized Craftsmanship</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Popular Services in Allentown &amp; Upper Freehold, NJ
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Custom additions, high-end interior remodels, and rural property paving.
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
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-2 block">Allentown Homeowner Resources</span>
                <h2 className="text-2xl font-extrabold text-gray-900">Planning &amp; Design Guides</h2>
              </div>
              <a href="/guides" className="text-sm font-bold text-[#1a7c1a] hover:underline mt-2 md:mt-0 flex items-center gap-1">
                View All 10 Guides <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <a href="/guides/best-paver-patio-designs-nj" className="p-5 rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group block">
                <BookOpen className="w-5 h-5 text-green-700 mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700">Best Paver Patio Designs for New Jersey Homes</h3>
                <p className="text-xs text-gray-600">Cambridge, Techo-Bloc, natural bluestone, outdoor kitchen designs, and subgrade preparation.</p>
              </a>
              <a href="/guides/asphalt-vs-concrete-driveways-nj" className="p-5 rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group block">
                <Hammer className="w-5 h-5 text-green-700 mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700">Asphalt vs Concrete Driveways: Which Is Better in NJ?</h3>
                <p className="text-xs text-gray-600">Long driveway durability, cost comparisons, freeze-thaw behavior, and Belgian block curbing.</p>
              </a>
            </div>
          </div>
        </section>

        {/* Local FAQ */}
        <section className="py-24 bg-gray-50 border-t border-gray-200">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Common Questions</span>
              <h2 className="text-3xl font-extrabold text-gray-900">Allentown NJ Contracting FAQs</h2>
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
                { name: "Woodbridge, NJ", href: "/areas-we-serve/woodbridge-nj" },
                { name: "Perth Amboy, NJ", href: "/areas-we-serve/perth-amboy-nj" },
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
              Build or Renovate on Your Allentown Property
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Contact Jhay's Construction today for a free on-site consultation and clear itemized quote.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-10 py-4 rounded-lg text-sm tracking-wide shadow-xl hover:bg-gray-50 transition-all hover:scale-105"
              >
                Get Free Estimate in Allentown <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("allentown_cta_strip")}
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

