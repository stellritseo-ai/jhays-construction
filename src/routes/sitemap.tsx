import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/sections/TopBar";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ChevronRight, ExternalLink, BookOpen, MapPin, Wrench } from "lucide-react";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: [
      { title: "HTML Sitemap | Jhay's Construction — Howell, NJ" },
      {
        name: "description",
        content:
          "Complete HTML sitemap for Jhay's Construction. Browse all service pages, local service areas, project galleries, homeowner guides, and contact information.",
      },
      { property: "og:title", content: "HTML Sitemap | Jhay's Construction" },
      { property: "og:url", content: "https://www.jhaysconstruction.com/sitemap" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jhaysconstruction.com/sitemap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.jhaysconstruction.com/" },
            { "@type": "ListItem", "position": 2, "name": "HTML Sitemap", "item": "https://www.jhaysconstruction.com/sitemap" }
          ]
        }),
      }
    ],
  }),
  component: SitemapPage,
});

const sitemapStructure = [
  {
    category: "Main Pages",
    links: [
      { title: "Homepage", url: "/", desc: "General contractor serving Howell, NJ and Monmouth County" },
      { title: "About Us", url: "/about", desc: "Our history, 23 years of experience, and craftsmanship values" },
      { title: "Services Directory", url: "/services", desc: "Overview of all 6 core general contracting specialties" },
      { title: "Project Gallery (Our Work)", url: "/work", desc: "Browse completed framing, patios, kitchens, baths, and case studies" },
      { title: "Homeowner Guides & Cost Hub", url: "/guides", desc: "Permitting, costs, timelines, and material guides for New Jersey homeowners" },
      { title: "Customer Reviews", url: "/reviews", desc: "Verified testimonials from New Jersey homeowners" },
      { title: "Free Estimate Request", url: "/estimate", desc: "Interactive estimate form and consultation booking" },
      { title: "Contact Us", url: "/contact", desc: "Office location, hours, phone numbers, and direct contact form" },
    ],
  },
  {
    category: "Contracting & Remodeling Services",
    links: [
      { title: "Kitchen Remodeling", url: "/services/kitchen-remodeling", desc: "Custom cabinets, quartz countertops, islands & full renovations" },
      { title: "Bathroom Remodeling", url: "/services/bathroom-remodeling", desc: "Walk-in showers, custom tile, vanities & heated floors" },
      { title: "Patio Installation", url: "/services/patio-installation", desc: "Interlocking pavers, natural stone, fire pits & outdoor kitchens" },
      { title: "Driveway Paving", url: "/services/driveway-paving", desc: "Hot-mix asphalt, reinforced concrete & Belgian block curbing" },
      { title: "Home Additions", url: "/services/home-additions", desc: "Master suites, second-story expansions & family room bump-outs" },
      { title: "Basement Finishing", url: "/services/basement-finishing", desc: "Home theaters, guest suites, wet bars & vapor barrier moisture control" },
    ],
  },
  {
    category: "Areas We Serve in New Jersey",
    links: [
      { title: "Service Areas Overview", url: "/areas-we-serve", desc: "25-mile radius coverage across Monmouth, Ocean & Middlesex counties" },
      { title: "Howell Township, NJ", url: "/areas-we-serve/howell-nj", desc: "Company headquarters at 735 Hulses Corner Rd" },
      { title: "Freehold, NJ", url: "/areas-we-serve/freehold-nj", desc: "Historic Borough and Township home remodeling" },
      { title: "Jackson Township, NJ", url: "/areas-we-serve/jackson-township-nj", desc: "Large-lot additions, pool surrounds, and asphalt driveways" },
      { title: "Brick Township, NJ", url: "/areas-we-serve/brick-township-nj", desc: "Coastal renovations, composite decks, and spa bathrooms" },
      { title: "Lakewood, NJ", url: "/areas-we-serve/lakewood-nj", desc: "Multi-bedroom additions, specialized kitchens & finished basements" },
      { title: "Toms River, NJ", url: "/areas-we-serve/toms-river-nj", desc: "Ocean County additions, coastal paver patios, kitchens & driveways" },
      { title: "Old Bridge, NJ", url: "/areas-we-serve/old-bridge-nj", desc: "Middlesex County kitchen renovations, split-level modernizations & patios" },
      { title: "Woodbridge, NJ", url: "/areas-we-serve/woodbridge-nj", desc: "Residential interior renovations, additions, driveways & hardscapes" },
      { title: "Perth Amboy, NJ", url: "/areas-we-serve/perth-amboy-nj", desc: "Historic home renovations, masonry, driveways & structural carpentry" },
      { title: "Allentown, NJ", url: "/areas-we-serve/allentown-nj", desc: "Historic preservation guidelines, estate additions & custom paver patios" },
    ],
  },
  {
    category: "Homeowner Guides & Resources",
    links: [
      { title: "Kitchen Remodeling Cost in Howell, NJ", url: "/guides/kitchen-remodeling-cost-howell-nj", desc: "Pricing guide and budget ranges for kitchen renovations" },
      { title: "Bathroom Remodeling Cost in New Jersey", url: "/guides/bathroom-remodeling-cost-nj", desc: "Detailed breakdown of bathroom renovation costs across NJ" },
      { title: "Asphalt vs Concrete Driveways: Which is Better?", url: "/guides/asphalt-vs-concrete-driveways-nj", desc: "Comparison of durability, climate resistance, and costs" },
      { title: "How to Choose a Reliable General Contractor in NJ", url: "/guides/choosing-general-contractor-nj", desc: "Licensing verification, red flags, and interview questions" },
      { title: "Home Addition Permits in Howell Township", url: "/guides/home-addition-permits-howell-nj", desc: "Zoning setbacks, building codes, and UCC filing procedures" },
      { title: "Basement Finishing Cost in New Jersey", url: "/guides/basement-finishing-cost-nj", desc: "Moisture mitigation, egress codes, and square footage pricing" },
      { title: "Best Paver Patio Designs for NJ Homes", url: "/guides/best-paver-patio-designs-nj", desc: "Cambridge vs Techo-Bloc, base prep, and layout styles" },
      { title: "What to Know Before Hiring a Patio Contractor", url: "/guides/hiring-patio-contractor-tips", desc: "Base excavation depth, compaction, and warranty checklists" },
      { title: "How Long Does a Kitchen Renovation Take?", url: "/guides/kitchen-renovation-timeline", desc: "Week-by-week timeline from demolition to final reveal" },
      { title: "How to Prepare Your Home for Remodeling", url: "/guides/preparing-home-for-remodeling", desc: "Living through construction, packing, and dust containment" },
    ],
  },
  {
    category: "Legal & Technical",
    links: [
      { title: "Privacy Policy", url: "/privacy-policy", desc: "How we collect, protect, and use your information" },
      { title: "Terms of Service", url: "/terms", desc: "General contractor website terms and service conditions" },
      { title: "XML Sitemap", url: "/sitemap.xml", desc: "Direct XML feed for Google Search Console and crawlers", external: true },
    ],
  },
];

function SitemapPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <main id="main-content">
        <nav aria-label="Breadcrumb" className="bg-gray-100/80 border-b border-gray-200 py-2.5 px-4">
          <ol className="max-w-6xl mx-auto flex items-center gap-2 text-xs text-gray-600">
            <li>
              <Link to="/" className="hover:text-green-700 transition-colors">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3 text-gray-400" />
            </li>
            <li className="font-semibold text-gray-900" aria-current="page">HTML Sitemap</li>
          </ol>
        </nav>
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Website Sitemap
          </h1>
          <p className="text-gray-600 mb-12 max-w-2xl">
            Quickly navigate all sections, remodeling services, homeowner guides, and local New Jersey service areas of Jhay's Construction.
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {sitemapStructure.map((group) => (
              <div key={group.category} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-5 pb-3 border-b border-gray-200">
                  {group.category}
                </h2>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.url} className="group">
                      <a
                        href={link.url}
                        className="font-bold text-gray-900 group-hover:text-green-700 flex items-center gap-1.5 transition-colors text-sm sm:text-base"
                      >
                        <ChevronRight className="w-4 h-4 text-green-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        <span>{link.title}</span>
                        {link.external && <ExternalLink className="w-3.5 h-3.5 text-gray-400" />}
                      </a>
                      <p className="text-xs text-gray-500 pl-5.5 mt-0.5 leading-relaxed">
                        {link.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
