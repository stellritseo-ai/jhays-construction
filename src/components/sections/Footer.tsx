import { ChevronRight, MapPin, Phone, Mail, FileText } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoImg from "@/assets/logo.png";
import { servicesList } from "./Services";
import { trackEmailClick, trackPhoneClick } from "@/lib/conversion-tracking";

export function Footer() {
  return (
    <footer className="relative bg-foreground text-white/80 pt-20 pb-6 px-4 overflow-hidden">
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover opacity-10"
      />
      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4 flex items-center">
              <a href="/">
                <img
                  src={logoImg}
                  alt="Jhay's Construction Logo"
                  width={160}
                  height={64}
                  className="h-16 w-auto object-contain brightness-0 invert"
                />
              </a>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Jhay's Construction has been serving New Jersey homeowners for over two decades with licensed craftsmanship, honest pricing, and transparent communication.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://www.google.com/maps?cid=14612765001879197538"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jhay's Construction Google Business Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-xs text-white hover:bg-[#008000] transition-colors"
              >
                <MapPin className="size-3.5 text-green-400" aria-hidden="true" />
                <span>Google Profile</span>
              </a>
              <a
                href="/estimate"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-xs text-white hover:bg-[#008000] transition-colors"
              >
                <FileText className="size-3.5 text-green-400" aria-hidden="true" />
                <span>Free Quote</span>
              </a>
            </div>
          </div>
          <FooterCol
            title="Quick Links"
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Areas We Serve", href: "/areas-we-serve" },
              { label: "Our Work", href: "/work" },
              { label: "Guides & Cost Hub", href: "/guides" },
              { label: "Reviews", href: "/reviews" },
              { label: "Free Estimate", href: "/estimate" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <FooterCol
            title="Our Services"
            items={servicesList.map((s) => ({ label: s.title, href: s.href || "/services" }))}
          />
          <FooterCol
            title="Areas We Serve"
            items={[
              { label: "Howell Township, NJ", href: "/areas-we-serve/howell-nj" },
              { label: "Freehold, NJ", href: "/areas-we-serve/freehold-nj" },
              { label: "Jackson Township, NJ", href: "/areas-we-serve/jackson-township-nj" },
              { label: "Brick Township, NJ", href: "/areas-we-serve/brick-township-nj" },
              { label: "Lakewood, NJ", href: "/areas-we-serve/lakewood-nj" },
              { label: "Toms River, NJ", href: "/areas-we-serve/toms-river-nj" },
              { label: "Old Bridge, NJ", href: "/areas-we-serve/old-bridge-nj" },
              { label: "Woodbridge, NJ", href: "/areas-we-serve/woodbridge-nj" },
              { label: "Perth Amboy, NJ", href: "/areas-we-serve/perth-amboy-nj" },
              { label: "Allentown, NJ", href: "/areas-we-serve/allentown-nj" },
            ]}
          />
        </div>

        {/* NAP — Business Contact Info */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <address className="not-italic flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-white/70 text-center">
            <span className="font-semibold text-white">Jhay's Construction</span>
            <a
              href="https://www.google.com/maps/place/735+Hulses+Corner+Rd,+Howell+Township,+NJ+07731"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              735 Hulses Corner Rd, Howell Township, NJ 07731
            </a>
            <a
              href="tel:7326731569"
              onClick={() => trackPhoneClick("footer")}
              className="hover:text-white transition-colors"
            >
              (732) 673-1569
            </a>
            <a
              href="mailto:jhaycconstruction@gmail.com"
              onClick={() => trackEmailClick("footer")}
              className="hover:text-white transition-colors"
            >
              jhaycconstruction@gmail.com
            </a>
          </address>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-6 pt-6 flex flex-wrap justify-between items-center gap-4 text-xs text-white/60">
          <div>© {new Date().getFullYear()} Jhay's Construction. All Rights Reserved. Serving Monmouth, Ocean & Middlesex Counties, NJ.</div>
          <div className="flex gap-5">
            <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="/sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterItem {
  label: string;
  href: string;
}

function FooterCol({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <div>
      <h3 className="font-display font-bold text-base text-white mb-4">{title}</h3>
      <ul className="space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-white/70 hover:text-white hover:pl-1 inline-flex items-center gap-1.5 transition-all">
              <ChevronRight className="size-3 text-[#008000]" aria-hidden="true" /> {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
