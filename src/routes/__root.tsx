import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";

import { trackPhoneClick } from "../lib/conversion-tracking";
import appCss from "../styles.css?url";
import logoImg from "@/assets/logo.png";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://www.jhaysconstruction.com/#business",
  "name": "Jhay's Construction",
  "url": "https://www.jhaysconstruction.com",
  "telephone": "+17326731569",
  "email": "jhaycconstruction@gmail.com",
  "image": "https://www.jhaysconstruction.com/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "735 Hulses Corner Rd",
    "addressLocality": "Howell Township",
    "addressRegion": "NJ",
    "postalCode": "07731",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.1658,
    "longitude": -74.2255
  },
  "areaServed": [
    { "@type": "City", "name": "Howell Township, NJ" },
    { "@type": "City", "name": "Freehold, NJ" },
    { "@type": "City", "name": "Jackson Township, NJ" },
    { "@type": "City", "name": "Lakewood, NJ" },
    { "@type": "City", "name": "Brick Township, NJ" },
    { "@type": "City", "name": "Toms River, NJ" },
    { "@type": "City", "name": "Old Bridge, NJ" },
    { "@type": "City", "name": "Perth Amboy, NJ" },
    { "@type": "City", "name": "Woodbridge, NJ" },
    { "@type": "City", "name": "Allentown, NJ" },
    { "@type": "AdministrativeArea", "name": "Monmouth County, NJ" },
    { "@type": "AdministrativeArea", "name": "Ocean County, NJ" },
    { "@type": "AdministrativeArea", "name": "Middlesex County, NJ" }
  ],
  "description": "Jhay's Construction is a licensed and insured residential and commercial general contractor serving Howell Township, NJ and surrounding Monmouth, Ocean, and Middlesex County areas. Specializing in kitchen remodeling, bathroom renovation, basement finishing, home additions, patio installation, and driveway paving.",
  "hasMap": "https://www.google.com/maps?cid=14612765001879197538",
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "09:00",
      "closes": "14:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "General Contracting & Home Remodeling Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Kitchen Remodeling",
          "url": "https://www.jhaysconstruction.com/services/kitchen-remodeling"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bathroom Remodeling",
          "url": "https://www.jhaysconstruction.com/services/bathroom-remodeling"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Patio Installation",
          "url": "https://www.jhaysconstruction.com/services/patio-installation"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Driveway Paving",
          "url": "https://www.jhaysconstruction.com/services/driveway-paving"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Home Additions",
          "url": "https://www.jhaysconstruction.com/services/home-additions"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Basement Finishing",
          "url": "https://www.jhaysconstruction.com/services/basement-finishing"
        }
      }
    ]
  },
  "sameAs": [
    "https://www.google.com/maps?cid=14612765001879197538"
  ]
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.jhaysconstruction.com/#organization",
  "name": "Jhay's Construction",
  "url": "https://www.jhaysconstruction.com",
  "logo": "https://www.jhaysconstruction.com/og-image.jpg",
  "telephone": "+17326731569",
  "email": "jhaycconstruction@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "735 Hulses Corner Rd",
    "addressLocality": "Howell Township",
    "addressRegion": "NJ",
    "postalCode": "07731",
    "addressCountry": "US"
  }
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.jhaysconstruction.com/#website",
  "url": "https://www.jhaysconstruction.com",
  "name": "Jhay's Construction",
  "description": "General contractor serving Howell Township, NJ — kitchen remodeling, bathroom renovation, basement finishing, home additions, patios, and driveway paving.",
  "publisher": {
    "@id": "https://www.jhaysconstruction.com/#organization"
  }
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "General Contractor in Howell, NJ | Jhay's Construction" },
      { name: "description", content: "Jhay's Construction is Howell Township's trusted general contractor and home improvement contractor. Serving Monmouth County, NJ with kitchen remodeling, bathroom renovations, additions, finished basements, paver patios, and driveway paving. Call (732) 673-1569." },
      { name: "author", content: "Jhay's Construction" },
      { name: "google-site-verification", content: "vRCCDOrVPJN5-ZxyiE9Z9TQLgv_GJCfR-Y47MlYiTNc" },
      { property: "og:site_name", content: "Jhay's Construction" },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: "General Contractor in Howell, NJ | Jhay's Construction" },
      { property: "og:description", content: "Trusted residential and commercial general contractor serving Howell Township, NJ. Kitchen remodeling, bathroom renovation, basement finishing, home additions, patios, and driveway paving." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.jhaysconstruction.com/" },
      { property: "og:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Jhay's Construction - General Contractor in Howell, NJ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "General Contractor in Howell, NJ | Jhay's Construction" },
      { name: "twitter:description", content: "Trusted general contractor in Howell Township, NJ. Kitchen remodeling, bathrooms, basements, home additions, patios, and driveways." },
      { name: "twitter:image", content: "https://www.jhaysconstruction.com/og-image.jpg" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: logoImg },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(webSiteSchema),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main-content"
        className="visually-hidden focus:not-visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-[#111827] focus:px-4 focus:py-2 focus:rounded-md focus:shadow-xl focus:border-2 focus:border-[#1a7c1a] focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="pb-14 md:pb-0">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </div>

      {/* Mobile Sticky Quick-Action Conversion Bar (<md screens only) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden">
        <a
          href="tel:7326731569"
          onClick={() => trackPhoneClick("mobile_sticky_bar")}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1a7c1a] text-white py-2.5 px-3 rounded-lg font-bold text-xs shadow hover:bg-green-800 transition-colors"
          aria-label="Call Jhay's Construction (732) 673-1569"
        >
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Call (732) 673-1569
        </a>
        <a
          href="/estimate"
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gray-900 text-white py-2.5 px-3 rounded-lg font-bold text-xs shadow hover:bg-black transition-colors"
        >
          Free Estimate
        </a>
      </div>
    </QueryClientProvider>
  );
}
