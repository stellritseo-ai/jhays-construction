import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { trackPhoneClick } from "@/lib/conversion-tracking";
import bathroomImg from "@/assets/bathroom.jpeg";
import expectImg from "@/assets/bathroom.jpeg";
import {
  CheckCircle2,
  ArrowRight,
  Star,
  Clock,
  Shield,
  Wrench,
  Droplets,
  Sparkles,
  Layers,
  MapPin,
  ChevronRight,
  Home,
  BookOpen,
  Calendar,
  Hammer,
} from "lucide-react";

export const Route = createFileRoute("/services/bathroom-remodeling")({
  head: () => ({
    meta: [
      { title: "Bathroom Remodeling Howell NJ | Bathroom Remodeling Contractor Monmouth County" },
      {
        name: "description",
        content:
          "Howell's trusted bathroom remodeling contractor serving Monmouth County, NJ. Custom tile showers, frameless glass, luxury vanities, soaking tubs & heated floors. Call (732) 673-1569.",
      },
      { property: "og:title", content: "Bathroom Remodeling Howell NJ | Bathroom Remodeling Contractor Monmouth County" },
      {
        property: "og:description",
        content:
          "Full-service bathroom renovations in Howell Township and Monmouth County, NJ. Custom tile showers, soaking tubs, heated floors, and vanities by Jhay's Construction.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/services/bathroom-remodeling" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bathroom Remodeling Howell NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Expert bathroom renovation and shower remodel contractor in Howell Township, NJ." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/services/bathroom-remodeling" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": "https://www.jhaysconstruction.com/services/bathroom-remodeling#service",
          "name": "Bathroom Remodeling Services",
          "serviceType": "Bathroom Remodeling",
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
          "description": "Professional bathroom remodeling in Howell Township, NJ: custom tile walk-in showers, freestanding tubs, quartz double vanities, heated flooring, waterproofing membrane systems, and plumbing fixtures."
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
            { "@type": "ListItem", "position": 3, "name": "Bathroom Remodeling", "item": "https://www.jhaysconstruction.com/services/bathroom-remodeling" }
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
              "name": "How long does a bathroom remodel take in Howell, NJ?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A standard hall bathroom renovation takes approximately 2 to 3 weeks. Full master bathroom gut renovations with custom tile walk-in showers, freestanding tubs, and heated floors typically take 3 to 5 weeks."
              }
            },
            {
              "@type": "Question",
              "name": "How much does a bathroom remodel typically cost?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Bathroom remodeling in Howell Township generally ranges from $12,000 to $35,000+ depending on whether plumbing fixtures are moved, tile specifications, vanity selections, and glass shower enclosures."
              }
            },
            {
              "@type": "Question",
              "name": "Do you install waterproof membrane systems behind shower tile?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, absolutely. We install premium waterproof backing systems (such as Schluter-KERDI or GoBoard) behind all shower and tub surround tile to ensure 100% leak-proof performance."
              }
            },
            {
              "@type": "Question",
              "name": "Can you convert an old tub into a walk-in shower?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Tub-to-shower conversions are one of our most requested projects. We remove the old fiberglass or cast iron tub, reconfigure the drain, install waterproof backing, custom tile, and frameless glass."
              }
            }
          ]
        }),
      }
    ],
  }),
  component: BathroomRemodelingPage,
});

const benefits = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Custom Walk-In Showers",
    desc: "Frameless heavy glass enclosures, custom porcelain or marble wall tile, built-in shampoo niches, bench seating, and rain shower heads.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Artisan Tile Installation",
    desc: "Hexagon floor patterns, subway wall tile, herringbone accents, and large-format porcelain set with precision leveling clips.",
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Vanity & Plumbing Upgrades",
    desc: "Single and double vanity installations, quartz countertops, undermount sinks, designer faucets, and freestanding soaking tubs.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Certified Waterproofing",
    desc: "Guaranteed moisture-barrier membranes behind every wet area. Licensed plumbers reroute supply and waste lines to current New Jersey plumbing code.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Radiant In-Floor Heating",
    desc: "Thermostatically controlled electric radiant floor heating under tile—bringing luxury warmth to chilly New Jersey mornings.",
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "Complete Gut Renovations",
    desc: "Studs-out demolition, mold remediation if discovered, upgraded high-CFM quiet ventilation, GFCI electrical, and custom recessed lighting.",
  },
];

const steps = [
  { num: "01", title: "Free Design Consultation", desc: "We evaluate your existing bathroom layout in Howell, discuss fixture preferences, and measure for optimal clearances." },
  { num: "02", title: "Detailed Proposal", desc: "You receive a transparent, itemized quote detailing material allowances, plumbing fixtures, tile, and labor." },
  { num: "03", title: "Clean Demolition & Rough-In", desc: "We remove old fixtures, inspect framing and subfloors, install new plumbing, electrical, and commercial-grade waterproofing." },
  { num: "04", title: "Tile Setting & Finish Trim", desc: "Precision tile installation, grout sealing, vanity setting, frameless glass measurement, and fixture installation." },
  { num: "05", title: "Final Walkthrough & Sign-off", desc: "Thorough sanitization, fixture testing, Township plumbing and building code sign-offs, and final client approval." },
];

const faqs = [
  {
    q: "How long does a bathroom remodel take in Howell, NJ?",
    a: "A standard guest or hall bathroom remodel takes roughly 2–3 weeks. Master bathroom gut renovations with custom tile showers, radiant floor heating, and double vanities take 3–5 weeks. We establish a clear project schedule before demolition begins.",
  },
  {
    q: "How much does a bathroom remodel typically cost?",
    a: "Bathroom remodeling in Howell Township and Monmouth County typically ranges from $12,000 to $35,000+ based on scope, fixture selections, tile choices, and whether plumbing lines are moved. We provide upfront, transparent pricing.",
  },
  {
    q: "Do you install waterproof membrane systems behind shower tile?",
    a: "Yes. Water damage prevention is our highest priority. We use proven continuous waterproofing systems (like Schluter-KERDI) behind all tile walls, shower floors, and curbs before setting a single tile.",
  },
  {
    q: "Can you convert an old tub into a walk-in shower?",
    a: "Yes! Tub-to-shower conversions are one of our most popular services. We remove the existing tub, re-plumb the drain, build a curbed or low-threshold shower pan, and install custom tile with a frameless glass door.",
  },
];

function BathroomRemodelingPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[520px] flex items-center overflow-hidden">
          <img
            src={bathroomImg}
            alt="Master bathroom remodel with walk-in tile shower in Howell NJ by Jhay's Construction"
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
              <span className="text-white/90 text-xs font-semibold">Bathroom Remodeling</span>
            </nav>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5 max-w-3xl">
              Bathroom Remodeling <span style={{ color: "#6ee65a" }}>in Howell, NJ</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              From modern spa retreats with custom frameless showers to space-efficient guest bathroom updates. Delivering licensed plumbing, artisan tile work, and honest pricing across Monmouth and Ocean County.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/estimate"
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-lg text-sm tracking-wide shadow-xl transition-all hover:scale-105"
                style={{ background: "#1a7c1a" }}
              >
                Get Your Free Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7326731569"
                onClick={() => trackPhoneClick("bathroom_hero")}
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
              <div className="text-lg font-bold text-white">Howell, Freehold, Jackson &amp; Brick, NJ</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Licensing &amp; Plumbing</div>
              <div className="text-lg font-bold text-white">Licensed NJ Contractor • Code Compliant</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Free Consultations</div>
              <a href="tel:7326731569" onClick={() => trackPhoneClick("bathroom_trust_banner")} className="text-lg font-bold" style={{ color: "#6ee65a" }}>(732) 673-1569</a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Expert Craftsmanship</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Complete Bathroom Renovation Solutions
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                We handle every detail of your remodel from subfloor preparation and plumbing rough-ins to tile setting, electrical, and glass installation.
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Certified Standards</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Bathroom Materials &amp; Waterproofing Specifications
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                A bathroom remodel must be as watertight beneath the surface as it is beautiful on top. We adhere strictly to TCNA and NJ Uniform Construction Code requirements.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Droplets className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Schluter Waterproofing</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Continuous Membrane:</strong> Schluter-KERDI applied over cementitious substrate with sealed seams and pipe collars.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Pre-Sloped Shower Pans:</strong> Integrated mortar or KERDI-SHOWER trays ensuring positive pitch to drain.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Flood Testing:</strong> 24-hour static water testing performed before setting tile.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Tile, Grout &amp; Glass</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Porcelain &amp; Marble:</strong> Rectified large-format wall tiles and slip-resistant mosaic floor tiles.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Epoxy Grout:</strong> Stain-proof, anti-microbial epoxy or high-performance urethane grouts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Frameless Glass:</strong> 3/8-inch tempered architectural safety glass with premium solid brass hinges.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Wrench className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Plumbing &amp; Ventilation</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Valves:</strong> Pressure-balanced and thermostatic rough-in valves from Kohler, Moen, and Delta.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Exhaust Ventilation:</strong> Quiet 110+ CFM Panasonic WhisperCeiling fans vented directly through the roof or soffit.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Heated Floors:</strong> Optional Schluter Ditra-Heat programmable floor heating systems.</span>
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Efficient Execution</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Bathroom Remodeling Timeline &amp; Milestone Schedule
              </h2>
              <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                Here is our step-by-step construction timeline for a complete bathroom remodel in Howell and Monmouth County.
              </p>
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
              <table className="w-full text-left text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-900 font-bold border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Phase</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Key Work Completed</th>
                    <th className="py-3 px-4">Permits &amp; Inspections</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">1. Site Protection &amp; Demo</td>
                    <td className="py-3.5 px-4">Days 1–2</td>
                    <td className="py-3.5 px-4">Floor runners placed, plastic zip-walls erected; removal of old tub, vanity, tile, and drywall to studs.</td>
                    <td className="py-3.5 px-4 text-gray-500">Demolition prep</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">2. Rough Plumbing &amp; Electric</td>
                    <td className="py-3.5 px-4">Days 3–5</td>
                    <td className="py-3.5 px-4">New shower valve rough-in, drain relocation, GFCI circuitry, exhaust ducting, and recessed lighting.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">UCC Rough Inspections</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">3. Waterproofing &amp; Boarding</td>
                    <td className="py-3.5 px-4">Days 6–8</td>
                    <td className="py-3.5 px-4">Cement backer boards, Schluter membrane installation, custom shower bench/niche framing, and 24-hr flood test.</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">Shower Pan Inspection</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">4. Precision Tile &amp; Grout</td>
                    <td className="py-3.5 px-4">Days 9–14</td>
                    <td className="py-3.5 px-4">Laser layout for wall and floor tiles, mosaic shower pan setting, epoxy grouting, and silicone corner joints.</td>
                    <td className="py-3.5 px-4 text-gray-500">Craftsmanship QC</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">5. Vanity, Glass &amp; Trim</td>
                    <td className="py-3.5 px-4">Days 15–18</td>
                    <td className="py-3.5 px-4">Vanity &amp; countertop installation, frameless glass shower enclosure installation, plumbing trim, and accessories.</td>
                    <td className="py-3.5 px-4 text-gray-500">Fitting &amp; caulking</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">6. Final Inspection &amp; Delivery</td>
                    <td className="py-3.5 px-4">Day 19</td>
                    <td className="py-3.5 px-4">Municipal building sign-off, deep clean, and detailed homeowner walkthrough.</td>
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">The Remodeling Process</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                How Your Bathroom Renovation Unfolds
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
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Stress-Free Renovations</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                  Clean, Courteous &amp; On-Time Execution
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  We understand that having contractors in your home requires trust. Our crew arrives on time, seals off work areas to contain dust, protects flooring runners, and cleans up daily.
                </p>
                <ul className="space-y-4">
                  {[
                    "Licensed plumbers & electricians for all rough-in and fixture work",
                    "100% waterproof membrane system backing on all shower enclosures",
                    "Permits pulled and inspections scheduled with Howell Township",
                    "Daily communication and project milestone check-ins",
                    "Full 1-year warranty on all workmanship and installation",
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
                  alt="Bathroom remodel project in Howell Township NJ by Jhay's Construction"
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
                      <div className="font-extrabold text-gray-900 text-lg">Fast Turnarounds</div>
                      <div className="text-xs text-gray-500">Most standard bathrooms finish in 2–3 weeks</div>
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
                <span className="text-xs font-bold tracking-widest uppercase text-[#6ee65a] mb-2 block">Featured Bathroom Spotlight</span>
                <h2 className="text-3xl font-extrabold mb-4">Walk-In Spa Shower Remodel in Freehold, NJ</h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Converted an awkward fiberglass tub alcove into an expansive curbless walk-in shower with a built-in bench, dual thermostatic rainfall heads, custom mosaic niche, and a custom double-sink floating vanity with quartz top.
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-300 mb-6">
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Scope:</strong> Master Bath Tub-to-Shower Conversion</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Timeline:</strong> 16 days</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Location:</strong> Freehold, NJ</span>
                </div>
                <a
                  href="/work"
                  className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
                  style={{ background: "#1a7c1a" }}
                >
                  View Completed Bathroom Gallery <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src={bathroomImg}
                  alt="Walk-in shower renovation spotlight project by Jhay's Construction"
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

        {/* Homeowner Construction & Cost Guides */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-2 block">Consumer Guidance</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Bathroom Remodeling Cost &amp; Hiring Advice</h2>
              </div>
              <a href="/guides" className="text-sm font-bold text-[#1a7c1a] hover:underline mt-2 md:mt-0 flex items-center gap-1">
                View All Guides <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="/guides/bathroom-remodeling-cost-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <BookOpen className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How Much Does Bathroom Remodeling Cost in New Jersey?</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Powder rooms, standard hall baths, and luxury master ensuite cost benchmarks across Monmouth &amp; Ocean counties.</p>
              </a>
              <a href="/guides/choosing-general-contractor-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Shield className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How to Choose a Reliable General Contractor in New Jersey</h3>
                <p className="text-gray-600 text-xs leading-relaxed">NJ HIC licensing verification, insurance audits, lien waivers, and red flags to avoid when hiring.</p>
              </a>
              <a href="/guides/preparing-home-for-remodeling" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Hammer className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How to Prepare Your Home for a Remodeling Project</h3>
                <p className="text-gray-600 text-xs leading-relaxed">How to survive bathroom down-time, staging pathways, and protecting your living areas.</p>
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
                    <a href="/services/kitchen-remodeling" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Kitchen Remodeling in Howell, NJ
                    </a>
                  </li>
                  <li>
                    <a href="/services/basement-finishing" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Basement Remodeling &amp; Bathroom Additions
                    </a>
                  </li>
                  <li>
                    <a href="/services/home-additions" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Master Suite &amp; Bathroom Extensions
                    </a>
                  </li>
                  <li>
                    <a href="/work" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> View Bathroom Before &amp; After Projects
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#008000]" /> Bathroom Remodeling Service Areas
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
              <h2 className="text-3xl font-extrabold text-gray-900">Howell NJ Bathroom Remodeling FAQs</h2>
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
              Ready to Redesign Your Bathroom?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Schedule your free estimate with Howell's premier bathroom renovation specialists today.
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
                onClick={() => trackPhoneClick("bathroom_cta_banner")}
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
