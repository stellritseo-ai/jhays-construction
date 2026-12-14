import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { trackPhoneClick } from "@/lib/conversion-tracking";
import basementImg from "@/assets/basement.jpg";
import expectImg from "@/assets/basement.jpg";
import {
  CheckCircle2,
  ArrowRight,
  Star,
  Shield,
  Wrench,
  Layers,
  Lightbulb,
  Thermometer,
  Film,
  Clock,
  MapPin,
  ChevronRight,
  Home,
  BookOpen,
  Hammer,
} from "lucide-react";

export const Route = createFileRoute("/services/basement-finishing")({
  head: () => ({
    meta: [
      { title: "Basement Finishing Howell NJ | Basement Remodeling Contractor Monmouth County" },
      {
        name: "description",
        content:
          "Transform your basement with Howell's trusted basement remodeling contractor serving Monmouth County, NJ. Home theaters, guest suites, wet bars & moisture control. Call (732) 673-1569.",
      },
      { property: "og:title", content: "Basement Finishing Howell NJ | Basement Remodeling Contractor Monmouth County" },
      {
        property: "og:description",
        content:
          "Professional basement finishing and remodeling in Howell Township and Monmouth County, NJ. Custom home theaters, guest suites, gyms, and wet bars by Jhay's Construction.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/services/basement-finishing" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Basement Finishing Howell NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Turn your raw basement into livable square footage with Howell Township's trusted remodeling contractor." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/services/basement-finishing" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": "https://www.jhaysconstruction.com/services/basement-finishing#service",
          "name": "Basement Finishing Services",
          "serviceType": "Basement Finishing",
          "provider": {
            "@type": "GeneralContractor",
            "@id": "https://www.jhaysconstruction.com/#business",
            "name": "Jhay's Construction",
            "telephone": "+17326731569",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "735 Hulses Corner Rd",
              "addressLocality": "Howell Township",
              "addressRegion": "NJ",
              "postalCode": "07731",
              "addressCountry": "US"
            }
          },
          "areaServed": [
            { "@type": "City", "name": "Howell Township, NJ" },
            { "@type": "City", "name": "Freehold, NJ" },
            { "@type": "City", "name": "Jackson Township, NJ" },
            { "@type": "City", "name": "Brick Township, NJ" },
            { "@type": "City", "name": "Lakewood, NJ" }
          ],
          "description": "Professional basement finishing services in Howell Township, NJ: moisture vapor barriers, insulation, drywall, recessed lighting, wet bars, home theaters, and bathroom additions."
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.jhaysconstruction.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.jhaysconstruction.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Basement Finishing", "item": "https://www.jhaysconstruction.com/services/basement-finishing" }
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
              "name": "How much does it cost to finish a basement in Howell, NJ?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Basement finishing in Howell Township typically ranges from $45 to $85 per square foot depending on finishes, bathroom additions, egress window requirements, and wet bar installations. We provide comprehensive, itemized estimates."
              }
            },
            {
              "@type": "Question",
              "name": "Do you install basement waterproofing before finishing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we evaluate basement moisture levels prior to framing. We install commercial vapor barriers, closed-cell foam insulation, and can coordinate interior perimeter drain or sump pump systems before installing drywall."
              }
            },
            {
              "@type": "Question",
              "name": "Can I legally add a bedroom in my finished basement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. New Jersey building code requires an egress window or exterior walkout door with at least 5.7 sq ft of clear openable area in any basement bedroom. We handle concrete wall cutting and code-compliant well installation."
              }
            },
            {
              "@type": "Question",
              "name": "Do you handle Howell Township building permits for basement finishing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Jhay's Construction handles all architectural submittals, building permits, electrical and plumbing filings, and municipal inspections with the Howell Township Code Enforcement department."
              }
            }
          ]
        }),
      }
    ],
  }),
  component: BasementFinishingPage,
});

const benefits = [
  {
    icon: <Film className="w-6 h-6" />,
    title: "Home Theater & Entertainment",
    desc: "Acoustic insulation, soundproofing channels, built-in media consoles, hidden wire raceways, and dimmable recessed lighting.",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Home Offices & Guest Suites",
    desc: "Egress window installations, closet framing, and whisper-quiet HVAC supply air create fully permitted, livable bedroom suites.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Moisture & Vapor Barriers",
    desc: "Heavy-duty vapor barriers against foundation walls, subfloor thermal breaks, and closed-cell spray foam for mold prevention.",
  },
  {
    icon: <Thermometer className="w-6 h-6" />,
    title: "HVAC & Climate Control",
    desc: "Engineered supply and return air duct extensions or dedicated ductless mini-split units keeping your basement comfortable year-round.",
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Wet Bars & Kitchenettes",
    desc: "Custom quartz bar tops, beverage coolers, sink plumbing, tile backsplashes, and under-cabinet accent lighting.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Dedicated Electrical Subpanels",
    desc: "Licensed electrical work including dedicated circuits for appliances, home gyms, gaming systems, and full code-compliant GFCI outlets.",
  },
];

const steps = [
  { num: "01", title: "Moisture & Space Inspection", desc: "We evaluate existing concrete foundation walls, floor pitch, headroom clearances, and existing plumbing rough-ins." },
  { num: "02", title: "Layout & Architectural Plans", desc: "We design a floor plan that maximizes usable space while cleverly boxing in support columns and ductwork." },
  { num: "03", title: "Permits & Framing", desc: "We pull Howell Township permits and erect treated baseplate stud framing with proper moisture vapor separation." },
  { num: "04", title: "Mechanicals & Insulation", desc: "Electrical rough-ins, bathroom plumbing, HVAC duct runs, and high-R value insulation are inspected and approved." },
  { num: "05", title: "Drywall, Flooring & Finishes", desc: "Mold-resistant drywall, luxury vinyl plank (LVP) waterproof flooring, custom doors, trim, and paint completed." },
];

const ideas = [
  "Home Theater / Media Room",
  "Home Office or Study",
  "Guest Bedroom Suite (with Egress)",
  "Kids' Playroom & Game Area",
  "Home Gym & Fitness Studio",
  "Custom Wet Bar & Lounge",
  "Full Lower-Level Bathroom",
  "Wine Cellar / Tasting Room",
  "Multi-Generational Living Suite",
];

const faqs = [
  {
    q: "How much does it cost to finish a basement in Howell, NJ?",
    a: "Basement finishing in Howell Township typically ranges from $45 to $85 per square foot depending on finishes, bathroom additions, egress window requirements, and wet bar installations. We provide comprehensive, itemized estimates.",
  },
  {
    q: "Do you install basement waterproofing before finishing?",
    a: "Yes, we evaluate basement moisture levels prior to framing. We install commercial vapor barriers, closed-cell foam insulation, and can coordinate interior perimeter drain or sump pump systems before installing drywall.",
  },
  {
    q: "Can I legally add a bedroom in my finished basement?",
    a: "Yes. New Jersey building code requires an egress window or exterior walkout door with at least 5.7 sq ft of clear openable area in any basement bedroom. We handle concrete wall cutting and code-compliant well installation.",
  },
  {
    q: "Do you handle Howell Township building permits for basement finishing?",
    a: "Yes, Jhay's Construction handles all architectural submittals, building permits, electrical and plumbing filings, and municipal inspections with the Howell Township Code Enforcement department.",
  },
];

function BasementFinishingPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[520px] flex items-center overflow-hidden">
          <img
            src={basementImg}
            alt="Finished basement remodeling and entertainment room in Howell NJ by Jhay's Construction"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,40,10,0.88) 0%, rgba(26,124,26,0.78) 100%)" }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 py-24">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-5">
              <a href="/" className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/30 hover:bg-white/30 transition-colors">Home</a>
              <span className="text-white/60 text-xs">›</span>
              <a href="/services" className="text-white/80 text-xs font-semibold hover:text-white transition-colors">Services</a>
              <span className="text-white/60 text-xs">›</span>
              <span className="text-white/90 text-xs font-semibold">Basement Finishing</span>
            </nav>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5 max-w-3xl">
              Basement Finishing <span style={{ color: "#6ee65a" }}>in Howell, NJ</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Unlock your home's hidden square footage. We turn dark, unutilized basements into bright, luxurious family rooms, home theaters, guest suites, and wet bars. Serving Monmouth and Ocean County.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-lg text-sm tracking-wide shadow-xl transition-all hover:scale-105"
                style={{ background: "#1a7c1a" }}
              >
                Get Free Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("basement_hero")}
                className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-lg text-sm tracking-wide bg-white text-gray-800 shadow-xl hover:bg-gray-50 transition-all"
              >
                Call (732) 673-1569
              </a>
            </div>
          </div>
        </section>

        {/* Trust & Location Banner */}
        <section className="bg-gray-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-8 text-center">
            <div>
              <div className="text-sm text-gray-400">Serving Local Homeowners In</div>
              <div className="text-lg font-bold text-white">Howell Township, Freehold, Jackson &amp; Brick</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Moisture Protection</div>
              <div className="text-lg font-bold text-white">Continuous Vapor Barriers &amp; Waterproofing</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Schedule Consultation</div>
              <a href="tel:7326731569" onClick={() => trackPhoneClick("basement_trust_banner")} className="text-lg font-bold" style={{ color: "#6ee65a" }}>(732) 673-1569</a>
            </div>
          </div>
        </section>

        {/* Ideas Pills */}
        <section className="py-12 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
              Popular Finished Basement Concepts We Build
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {ideas.map((idea) => (
                <span key={idea} className="bg-white border border-gray-200 text-gray-800 px-4 py-2 rounded-full text-xs font-semibold shadow-sm">
                  {idea}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Custom Space Transformations</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Complete Basement Remodeling Solutions
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                We manage your basement renovation with careful attention to moisture mitigation, ceiling height optimization, and building code compliance.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((b) => (
                <div key={b.title} className="group p-8 rounded-2xl border border-gray-150 hover:border-green-300 hover:shadow-lg transition-all duration-300 bg-white hover:bg-green-50/20">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 text-white group-hover:scale-110 transition-transform" style={{ background: "#1a7c1a" }}>
                    {b.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{b.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Materials & Craftsmanship Specifications */}
        <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Building Science Standards</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Basement Waterproofing &amp; Materials Specifications
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Basements demand careful moisture management. We use materials engineered specifically for below-grade applications that resist humidity, mold, and rot.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Thermometer className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Thermal &amp; Vapor Breaks</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Wall Insulation:</strong> 2-inch continuous XPS rigid foam or closed-cell spray foam insulation against masonry.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Air Gap Framing:</strong> Stud walls floated 1 inch off the concrete to eliminate capillary moisture wick.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Subfloor:</strong> DriCore modular subfloor panels with integrated raised moisture vapor channels.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Mold-Resistant Wallboard &amp; Sound</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Drywall:</strong> National Gypsum Gold Bond XP mold and moisture resistant gypsum board throughout.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Acoustic Batts:</strong> Roxul Safe'n'Sound mineral wool insulation in ceiling joists for upper-floor isolation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Fire Blocking:</strong> Approved 2x fire stops installed horizontally every 10 feet per NJ UCC code.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Lightbulb className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Lighting, Bath &amp; Flooring</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Flooring:</strong> 100% waterproof Luxury Vinyl Plank (LVP) with 20mil commercial scratch layer.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Illumination:</strong> Recessed ultra-thin wafer LED canisters providing bright daylight ambient lighting.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Egress Systems:</strong> Code-compliant Bilco or poured concrete egress window wells with steel safety ladders.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Realistic Verified Project Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Realistic Timelines</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Verified Basement Remodeling Schedule
              </h2>
              <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                Here is our step-by-step construction timeline for a complete 600–1,200 sq ft finished basement in Howell and Monmouth County.
              </p>
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
              <table className="w-full text-left text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-900 font-bold border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Phase</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Key Construction Milestones</th>
                    <th className="py-3 px-4">Inspections &amp; Testing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">1. Moisture Assessment &amp; Design</td>
                    <td className="py-3.5 px-4">Weeks 1–2</td>
                    <td className="py-3.5 px-4">Relative humidity testing, 3D space planning, egress window location, permit submittal.</td>
                    <td className="py-3.5 px-4 text-gray-500">Plan review</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">2. Vapor Barrier &amp; Framing</td>
                    <td className="py-3.5 px-4">Week 3 (Days 1–5)</td>
                    <td className="py-3.5 px-4">XPS insulation boards glued to concrete walls, bottom plate treated lumber, stud wall and soffit framing.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">Framing Check</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">3. MEP Rough-Ins &amp; Egress</td>
                    <td className="py-3.5 px-4">Week 4 (Days 6–12)</td>
                    <td className="py-3.5 px-4">Recessed lighting circuits, smoke/CO detectors, bathroom/wet bar plumbing roughs, egress well cut.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">UCC Rough Inspections</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">4. Insulation &amp; Drywall</td>
                    <td className="py-3.5 px-4">Week 5 (Days 13–19)</td>
                    <td className="py-3.5 px-4">Mineral wool ceiling sound insulation, Gold Bond XP mold-resistant drywall hanging, taping and 3-coat spackle.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">Insulation Sign-Off</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">5. Flooring &amp; Trim Carpentry</td>
                    <td className="py-3.5 px-4">Week 6 (Days 20–25)</td>
                    <td className="py-3.5 px-4">Waterproof LVP installation, solid core doors, baseboards, door casings, wet bar cabinetry and countertops.</td>
                    <td className="py-3.5 px-4 text-gray-500">Finish Carpentry QC</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">6. Painting &amp; Final Sign-Off</td>
                    <td className="py-3.5 px-4">Week 7 (Days 26–30)</td>
                    <td className="py-3.5 px-4">Prime and 2 coats of paint, light switch trim, final township building and electrical sign-off.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">Final UCC Sign-Off</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24" style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">From Raw to Refined</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Our 5-Stage Basement Finishing Process
              </h2>
            </div>
            <div className="relative">
              <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-green-200" />
              <div className="grid lg:grid-cols-5 gap-8">
                {steps.map((step) => (
                  <div key={step.num} className="relative flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-extrabold text-lg mb-4 z-10 shadow-lg" style={{ background: "#1a7c1a" }}>
                      {step.num}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 text-sm">{step.title}</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Warm &amp; Dry Living Spaces</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                  Engineered Specifically for Below-Grade Longevity
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Basements require specialized building science. Using organic materials directly against cold concrete leads to moisture problems. We install thermal breaks, mold-resistant drywall, and waterproof LVP flooring so your space stays clean and fresh.
                </p>
                <ul className="space-y-4">
                  {[
                    "Continuous wall vapor barriers and subfloor air gaps",
                    "Closed-cell spray foam insulation sealing rim joist perimeters",
                    "Quiet exhaust ventilation and properly balanced HVAC air runs",
                    "All permits pulled with Howell Township Code Enforcement",
                    "Full 1-year warranty on all remodeling craftsmanship",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img
                  src={expectImg}
                  alt="Finished basement family room in Howell NJ by Jhay's Construction"
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="rounded-2xl shadow-2xl w-full object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl px-6 py-4 border border-gray-150">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#1a7c1a" }}>
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-extrabold text-gray-900 text-lg">Fast Build Timelines</div>
                      <div className="text-xs text-gray-500">Typical projects finish in 4–6 weeks</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real Completed Project Spotlight */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#6ee65a] mb-2 block">Featured Basement Project</span>
                <h2 className="text-3xl font-extrabold mb-4">Finished Basement with Wet Bar &amp; Bath in Howell, NJ</h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Transformed 950 sq ft of unfinished concrete basement into an open-concept media lounge featuring an 8-foot quartz wet bar with beverage center, a 3-piece full bathroom with subway tile shower, and acoustic ceiling insulation.
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-300 mb-6">
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Scope:</strong> Full Basement Remodel + Bath</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Duration:</strong> 5.5 weeks</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Location:</strong> Howell Township, NJ</span>
                </div>
                <a
                  href="/work"
                  className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
                  style={{ background: "#1a7c1a" }}
                >
                  View Completed Basement Projects <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src={basementImg}
                  alt="Modern finished basement with wet bar and home entertainment center"
                  width={600}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Homeowner Construction & Planning Guides */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-2 block">Homeowner Basement Advice</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Basement Remodeling Cost &amp; Planning Guides</h2>
              </div>
              <a href="/guides" className="text-sm font-bold text-[#1a7c1a] hover:underline mt-2 md:mt-0 flex items-center gap-1">
                View All Guides <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="/guides/basement-finishing-cost-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <BookOpen className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How Much Does Basement Finishing Cost in New Jersey?</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Cost per square foot benchmarks, bathroom addition pricing, egress window installation, and wet bar upgrades.</p>
              </a>
              <a href="/guides/choosing-general-contractor-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Shield className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How to Choose a Reliable General Contractor in NJ</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Key questions to ask basement contractors regarding mold prevention, subflooring, and egress code compliance.</p>
              </a>
              <a href="/guides/preparing-home-for-remodeling" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Hammer className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How to Prepare Your Home for a Remodeling Project</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Clearing storage items, testing sump pumps, ensuring exterior bilco door access, and dust prevention.</p>
              </a>
            </div>
          </div>
        </section>

        {/* Internal Links: Related Services & Areas */}
        <section className="py-16 bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Home className="w-5 h-5 text-[#008000]" /> Related Home Improvement Services
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/services/bathroom-remodeling" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Basement Bathroom Additions
                    </a>
                  </li>
                  <li>
                    <a href="/services/home-additions" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Home Additions &amp; Above-Ground Space
                    </a>
                  </li>
                  <li>
                    <a href="/services/kitchen-remodeling" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Kitchen Remodeling in Howell, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/work" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> View Basement Before &amp; After Projects
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#008000]" /> Basement Finishing Service Areas
                </h3>
                <ul className="grid grid-cols-2 gap-2 text-sm">
                  <li>
                    <a href="/areas-we-serve/howell-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Howell Township, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/freehold-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Freehold, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/jackson-township-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Jackson, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/brick-township-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Brick, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/lakewood-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Lakewood, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/toms-river-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Toms River, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/old-bridge-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Old Bridge, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/areas-we-serve/woodbridge-nj" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Woodbridge, NJ
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Common Questions</span>
              <h2 className="text-3xl font-extrabold text-gray-900">Howell NJ Basement Finishing FAQs</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-gray-50 rounded-xl border border-gray-200 p-6 shadow-sm">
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

        {/* CTA Banner */}
        <section className="py-20" style={{ background: "linear-gradient(135deg, #0a280a 0%, #1a7c1a 100%)" }}>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Ready to Finish Your Basement?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Contact Jhay's Construction today for a free on-site moisture check and detailed layout estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-10 py-4 rounded-lg text-sm tracking-wide shadow-xl hover:bg-gray-50 transition-all hover:scale-105"
              >
                Get Free Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("basement_cta_banner")}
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
