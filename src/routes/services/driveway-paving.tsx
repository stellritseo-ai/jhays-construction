import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { trackPhoneClick } from "@/lib/conversion-tracking";
import drivewayImg from "@/assets/driveway.jpeg";
import expectImg from "@/assets/driveway.jpeg";
import {
  CheckCircle2,
  ArrowRight,
  Star,
  Shield,
  Wrench,
  Layers,
  Truck,
  Sparkles,
  Thermometer,
  Clock,
  MapPin,
  ChevronRight,
  Home,
  BookOpen,
  Hammer,
} from "lucide-react";

export const Route = createFileRoute("/services/driveway-paving")({
  head: () => ({
    meta: [
      { title: "Driveway Paving Howell NJ | Paver Driveway Contractor Monmouth County" },
      {
        name: "description",
        content:
          "Expert asphalt driveway paving, paver driveway contractor & concrete paving in Howell & Monmouth County, NJ. Belgian block curbing & excavation. Call (732) 673-1569.",
      },
      { property: "og:title", content: "Driveway Paving Howell NJ | Paver Driveway Contractor Monmouth County" },
      {
        property: "og:description",
        content:
          "Expert asphalt and interlocking paver driveway contractor in Howell Township and Monmouth County, NJ by Jhay's Construction.",
      },
      { property: "og:url", content: "https://www.jhaysconstruction.com/services/driveway-paving" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Driveway Paving Howell NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Reliable residential and commercial driveway paving contractor serving Howell Township and Monmouth County, NJ." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/services/driveway-paving" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": "https://www.jhaysconstruction.com/services/driveway-paving#service",
          "name": "Driveway Paving Services",
          "serviceType": "Driveway Paving",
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
          "description": "Professional driveway paving in Howell Township, NJ: hot-mix asphalt paving, fiber-reinforced concrete driveways, interlocking pavers, Belgian block apron curbing, and sealcoating."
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
            { "@type": "ListItem", "position": 3, "name": "Driveway Paving", "item": "https://www.jhaysconstruction.com/services/driveway-paving" }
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
              "name": "How long will a new asphalt driveway last in New Jersey?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "When installed over a properly compacted 6-to-8 inch stone aggregate base and maintained with commercial sealcoating every 3 to 4 years, a residential asphalt driveway in Howell typically lasts 20 to 30 years."
              }
            },
            {
              "@type": "Question",
              "name": "How long do I need to wait before parking on a newly paved driveway?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "For hot-mix asphalt, you can walk on it immediately, but keep passenger cars off for 48 to 72 hours during warm months. For poured concrete, wait a minimum of 7 full days before driving or parking on it."
              }
            },
            {
              "@type": "Question",
              "name": "Do you install Belgian block curbing around driveways?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Belgian block (granite cobblestone) curbing and driveway aprons are among our most requested curb-appeal enhancements. We set each block in a concrete footing to prevent edge unraveling."
              }
            },
            {
              "@type": "Question",
              "name": "Do I need a permit to repave my driveway in Howell Township?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A direct replacement of an existing driveway footprint generally does not require a complex building permit, but widening a driveway or modifying the street curb cut / apron requires Howell Township engineering approval. We guide you through all local zoning rules."
              }
            },
            {
              "@type": "Question",
              "name": "Do you install interlocking paver driveways across Monmouth County, NJ?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. As an experienced paver driveway contractor serving Monmouth County, we install heavy-duty vehicular interlocking pavers (Cambridge, Techo-Bloc, Unilock) built over an 8-to-10-inch compacted aggregate base with concrete edge restraints."
              }
            }
          ]
        }),
      }
    ],
  }),
  component: DrivewayPavingPage,
});

const benefits = [
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Hot-Mix Asphalt Paving",
    desc: "Commercial-grade I-4 and I-5 hot asphalt laid at 300°F with laser grade controls and multi-ton vibratory roller compaction.",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Reinforced Concrete Driveways",
    desc: "4,000 PSI fiber-reinforced concrete with steel rebar grids, expansion joints, and broom or decorative stamped finishes.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Belgian Block & Paver Aprons",
    desc: "Granite Belgian block borders, cobblestone edging, and interlocking paver entry aprons that elevate your home's exterior curb appeal.",
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Resurfacing & Overlay",
    desc: "Pothole patching, hot rubberized crack sealing, and 2-inch asphalt overlay paving for structurally sound existing driveway bases.",
  },
  {
    icon: <Thermometer className="w-6 h-6" />,
    title: "Commercial Sealcoating",
    desc: "Coal-tar and asphalt emulsion sealcoating with silica sand additives to protect against gas/oil spills, oxidation, and winter salt.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Engineered Drainage Grading",
    desc: "Precision crown or side pitches to channel stormwater away from garages, walkways, and your home's foundation walls.",
  },
];

const steps = [
  { num: "01", title: "Free On-Site Assessment", desc: "We evaluate your current driveway slope, sub-base stability, and square footage to provide an accurate, transparent quote." },
  { num: "02", title: "Excavation & Base Prep", desc: "Complete removal of failing pavement, grading of subgrade soil, and installation of dense-graded quarry aggregate." },
  { num: "03", title: "Heavy Compaction", desc: "Tandem vibratory rollers compact the stone base to municipal load-bearing standards to prevent tire ruts." },
  { num: "04", title: "Paving / Pouring", desc: "Hot-mix asphalt is machine-laid and rolled, or concrete is poured, screeded, jointed, and textured with clean borders." },
  { num: "05", title: "Final Inspection & Care Guide", desc: "Edge trimming, clean-up of surrounding lawn, and clear curing guidelines to maximize driveway lifespan." },
];

const faqs = [
  {
    q: "How long will a new asphalt driveway last in New Jersey?",
    a: "When installed over a properly compacted 6-to-8 inch stone aggregate base and maintained with commercial sealcoating every 3 to 4 years, a residential asphalt driveway in Howell typically lasts 20 to 30 years.",
  },
  {
    q: "How long do I need to wait before parking on a newly paved driveway?",
    a: "For hot-mix asphalt, you can walk on it immediately, but keep passenger cars off for 48 to 72 hours during warm months. For poured concrete, wait a minimum of 7 full days before driving or parking on it.",
  },
  {
    q: "Do you install Belgian block curbing around driveways?",
    a: "Yes. Belgian block (granite cobblestone) curbing and driveway aprons are among our most requested curb-appeal enhancements. We set each block in a concrete footing to prevent edge unraveling.",
  },
  {
    q: "Do I need a permit to repave my driveway in Howell Township?",
    a: "A direct replacement of an existing driveway footprint generally does not require a complex building permit, but widening a driveway or modifying the street curb cut / apron requires Howell Township engineering approval. We guide you through all local zoning rules.",
  },
  {
    q: "Do you install interlocking paver driveways across Monmouth County, NJ?",
    a: "Yes. As an experienced paver driveway contractor serving Monmouth County, we install heavy-duty vehicular interlocking pavers (Cambridge, Techo-Bloc, Unilock) built over an 8-to-10-inch compacted aggregate base with concrete edge restraints.",
  },
];

function DrivewayPavingPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[520px] flex items-center overflow-hidden">
          <img
            src={drivewayImg}
            alt="Asphalt and paver driveway installation in Howell NJ by Jhay's Construction"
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
              <span className="text-white/90 text-xs font-semibold">Driveway Paving</span>
            </nav>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5 max-w-3xl">
              Driveway Paving <span style={{ color: "#6ee65a" }}>in Howell, NJ</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Smooth, durable asphalt, reinforced concrete, and elegant paver driveways built on engineered stone foundations. Serving Howell Township, Freehold, Jackson, and Monmouth County homeowners.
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
                onClick={() => trackPhoneClick("driveway_hero")}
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
              <div className="text-sm text-gray-400">Paving Crew Operating In</div>
              <div className="text-lg font-bold text-white">Howell, Freehold, Jackson &amp; Monmouth County</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Paving Standards</div>
              <div className="text-lg font-bold text-white">Heavy-Duty Vibratory Compaction</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/20" />
            <div>
              <div className="text-sm text-gray-400">Fast Estimates</div>
              <a href="tel:7326731569" onClick={() => trackPhoneClick("driveway_trust_banner")} className="text-lg font-bold" style={{ color: "#6ee65a" }}>(732) 673-1569</a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Complete Paving Solutions</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Residential &amp; Commercial Driveway Services
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Whether you need a brand-new driveway installation, resurfacing over a sound foundation, or decorative Belgian block aprons, our crew delivers flawless results.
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Heavy-Duty Standards</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Driveway Materials &amp; Base Paving Specifications
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Vehicular driveways require commercial-grade asphalt mixtures and quarry process stone capable of carrying heavy SUV and delivery truck wheel loads without rutting.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Sub-Base &amp; Quarry Stone</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Excavation:</strong> Full removal of unstable sub-soil down to solid, virgin subgrade.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Stone Base:</strong> 6–8 inches of ASTM D2940 Dense Graded Aggregate (DGA) quarry stone.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Compaction:</strong> Multi-pass vibratory roller compaction to achieve 98% Proctor density.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Truck className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Hot Mix Asphalt (HMA)</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Surface Course:</strong> NJDOT-approved I-5 Fine Aggregate Hot Mix Asphalt laid hot at 285°F+.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Compacted Thickness:</strong> Full 2–2.5 inches compacted density (not loose thickness).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Roller Finish:</strong> 3-to-5 ton steel tandem rollers eliminating seam lines and air voids.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-[#1a7c1a]" />
                  <h3 className="font-bold text-gray-900 text-lg">Belgian Block &amp; Concrete</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Granite Curbing:</strong> Jumbo Belgian block hand-set in 4,000 PSI concrete haunching.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Paver Aprons:</strong> Cambridge 80mm vehicular pavers with interlocking jointing sand.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span><strong>Concrete:</strong> Air-entrained 4,000 PSI mix with fiber mesh reinforcement and control joints.</span>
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Fast, Reliable Paving</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Driveway Replacement &amp; Paving Timeline
              </h2>
              <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                Residential driveway paving is executed with minimal disruption to your daily schedule. Here is how we pace each project:
              </p>
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
              <table className="w-full text-left text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-900 font-bold border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Day</th>
                    <th className="py-3 px-4">Work Scope</th>
                    <th className="py-3 px-4">Equipment &amp; Materials Used</th>
                    <th className="py-3 px-4">Vehicular Access Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">Day 1 (Morning)</td>
                    <td className="py-3.5 px-4">Utility markout clearance, old asphalt ripping and hauling to recycling depot.</td>
                    <td className="py-3.5 px-4">Skid-steer loaders, dump trucks</td>
                    <td className="py-3.5 px-4 text-amber-600 font-medium">Street parking only</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">Day 1 (Afternoon)</td>
                    <td className="py-3.5 px-4">Subgrade leveling, DGA quarry aggregate spreading and high-tonnage roller compaction.</td>
                    <td className="py-3.5 px-4">Heavy vibratory rollers, laser transits</td>
                    <td className="py-3.5 px-4 text-green-600 font-medium">Firm gravel access by nightfall</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">Day 2 (Optional)</td>
                    <td className="py-3.5 px-4">Belgian block curbing installation and concrete footing haunching (if selected).</td>
                    <td className="py-3.5 px-4">Jumbo granite, 4,000 PSI concrete</td>
                    <td className="py-3.5 px-4 text-gray-500">Curb curing (24 hours)</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">Day 3</td>
                    <td className="py-3.5 px-4">Hot asphalt delivery, precision machine paving, mechanical joint fusion, and multi-pass roller compaction.</td>
                    <td className="py-3.5 px-4">Asphalt pavers, 3-5 ton tandem rollers</td>
                    <td className="py-3.5 px-4 text-red-600 font-medium">Do not drive on new asphalt</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">Days 4–5</td>
                    <td className="py-3.5 px-4">Cooling and curing period. Walking permitted after 24 hours; vehicle parking safe after 48–72 hours.</td>
                    <td className="py-3.5 px-4">Ambient air cooling</td>
                    <td className="py-3.5 px-4 text-green-700 font-medium">Full vehicular parking restored</td>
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Proven Installation Process</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                How We Pave Your Driveway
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
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Engineering That Outlasts Winters</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                  Why Foundation Preparation Is 90% of a Great Driveway
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Most driveway failures occur because contractors pave over spongy, uncompacted sub-soils. At Jhay's Construction, we excavate deep, install genuine quarry process stone, and mechanically compact every layer before paving.
                </p>
                <ul className="space-y-4">
                  {[
                    "Complete removal and off-site disposal of old asphalt or deteriorated concrete",
                    "Heavy-duty roller compaction on all subsoil and aggregate base layers",
                    "Engineered slope control to direct water away from garage doorways",
                    "Commercial state-approved hot asphalt mix delivered at peak temperature",
                    "Neat, hand-tamped edges and clean tie-ins to roadways and sidewalks",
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
                  alt="Driveway paving project completed in Howell NJ by Jhay's Construction"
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
                      <div className="font-extrabold text-gray-900 text-lg">Quick Turnaround</div>
                      <div className="text-xs text-gray-500">Most residential driveways paved in 1–2 days</div>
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
                <span className="text-xs font-bold tracking-widest uppercase text-[#6ee65a] mb-2 block">Featured Paving Case Study</span>
                <h2 className="text-3xl font-extrabold mb-4">Asphalt &amp; Belgian Block Driveway in Howell, NJ</h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Tore out a crumbling 30-year-old driveway on Hulses Corner Rd, excavated 8 inches of clay soil, placed compacted quarry stone, installed 140 linear feet of hand-pointed Belgian block curbing, and paved a 2.5-inch I-5 commercial asphalt surface with a flared entry apron.
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-300 mb-6">
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Scope:</strong> Full Tearout &amp; Repave</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Border:</strong> Jumbo Granite Belgian Block</span>
                  <span className="bg-white/10 px-3 py-1.5 rounded-full"><strong>Location:</strong> Howell Township, NJ</span>
                </div>
                <a
                  href="/work"
                  className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors"
                  style={{ background: "#1a7c1a" }}
                >
                  View Completed Paving Projects <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src={drivewayImg}
                  alt="Finished asphalt and Belgian block driveway project spotlight in Howell NJ"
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
                <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-2 block">Homeowner Paving Advice</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Driveway Material Comparisons &amp; Costs</h2>
              </div>
              <a href="/guides" className="text-sm font-bold text-[#1a7c1a] hover:underline mt-2 md:mt-0 flex items-center gap-1">
                View All Guides <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="/guides/asphalt-vs-concrete-driveways-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <BookOpen className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">Asphalt vs Concrete Driveways: Which Is Better for NJ?</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Cost comparisons, lifespan, freeze-thaw performance, salt damage resistance, and curb appeal tradeoffs.</p>
              </a>
              <a href="/guides/best-paver-patio-designs-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Sparkles className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">Interlocking Paver Driveway Designs &amp; Patterns</h3>
                <p className="text-gray-600 text-xs leading-relaxed">How vehicular paver aprons and borders boost home resale value and prevent edge unraveling.</p>
              </a>
              <a href="/guides/choosing-general-contractor-nj" className="p-6 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all group block">
                <Hammer className="w-6 h-6 text-[#1a7c1a] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1a7c1a]">How to Choose a Reliable Paving Contractor in NJ</h3>
                <p className="text-gray-600 text-xs leading-relaxed">Avoid common driveway paving scams, "leftover asphalt" door-to-door pitches, and shallow base traps.</p>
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
                  <Home className="w-5 h-5 text-[#008000]" /> Related Exterior Remodeling
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/services/patio-installation" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Patio Installation &amp; Walkways
                    </a>
                  </li>
                  <li>
                    <a href="/services/home-additions" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> Garage Additions &amp; Expansions
                    </a>
                  </li>
                  <li>
                    <a href="/work" className="text-gray-700 hover:text-[#008000] inline-flex items-center gap-1.5 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-[#008000]" /> View Driveway &amp; Paving Gallery
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#008000]" /> Driveway Paving Service Areas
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
              <span className="text-xs font-bold tracking-widest uppercase text-green-700 mb-3 block">Paving Inquiries</span>
              <h2 className="text-3xl font-extrabold text-gray-900">Howell NJ Driveway Paving FAQs</h2>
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
              Ready for a Smooth, Long-Lasting Driveway?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Contact Jhay's Construction today for a free on-site consultation and guaranteed pricing.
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
                onClick={() => trackPhoneClick("driveway_cta_banner")}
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
