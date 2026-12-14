import { Mail, Phone, MapPin } from "lucide-react";
import { trackEmailClick, trackPhoneClick } from "@/lib/conversion-tracking";

export function TopBar() {
  return (
    <div className="text-white text-xs py-2 px-4" style={{ backgroundColor: "#1a5c1a" }}>
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
        {/* Left: Contact Info */}
        <div className="flex items-center gap-5">
          <a
            href="mailto:jhaycconstruction@gmail.com"
            onClick={() => trackEmailClick("topbar")}
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            jhaycconstruction@gmail.com
          </a>
          <span className="text-white/40 hidden sm:block">|</span>
          <a
            href="tel:7326731569"
            onClick={() => trackPhoneClick("topbar")}
            className="hidden sm:flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            (732) 673-1569
          </a>
        </div>

        {/* Right: Verified Location & Google Maps */}
        <div className="flex gap-3 items-center">
          <span className="text-white/90 hidden md:inline">Howell Township, NJ • Monmouth County</span>
          <a
            href="https://www.google.com/maps?cid=14612765001879197538"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Jhay's Construction on Google Maps"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/40 hover:bg-white/20 transition-colors text-white"
          >
            <MapPin className="size-3" aria-hidden="true" />
            <span>Google Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
}
