import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsEventsBridge } from "@/components/AnalyticsEventsBridge";
import { DesktopJotformAgent } from "@/components/DesktopJotformAgent";
import { SiteHeader } from "@/components/SiteHeader";

const siteUrl = "https://tree251.xyz";
const siteTitle = "The Arborist | Peter Toler, ISA Certified Arborist";
const siteDescription =
  "Independent arborist consulting from Peter Toler, ISA Certified Arborist serving the Gulf Coast, including Mobile and Baldwin Counties. Request tree risk assessments, real estate tree due diligence, pre-purchase and pre-listing assessments, tree inventories, surveys, construction and hardscape conflict planning, utility and excavation root protection, preservation guidance, municipal consulting, HOA consulting, and second opinions before paying for tree work.";

const socialProfileUrls = [
  "https://www.facebook.com/ptarborist",
  "https://www.instagram.com/ptarborist",
  "https://www.linkedin.com/in/ptarborist",
  "http://www.youtube.com/@TheArboristPT",
  "https://www.tiktok.com/@arborist63",
  "https://maps.app.goo.gl/cShPmYshpMQvxFTT6?g_st=ic"
];

const serviceTypes = [
  "Tree Risk Assessments",
  "Storm Damage Evaluations",
  "Real Estate Tree Due Diligence",
  "Pre-Purchase Tree Assessments",
  "Pre-Listing Tree Assessments",
  "ANSI A300-Informed Pruning Prescriptions",
  "Tree Inventories",
  "Tree Surveys",
  "Construction Planning",
  "Construction and Hardscape Conflicts Near Trees",
  "Retaining Wall and Tree Conflict Consulting",
  "Utility and Excavation Root Protection",
  "Root Management Guidance",
  "Tree Preservation Planning",
  "Municipal Tree Consulting",
  "HOA Tree Consulting",
  "Commercial Tree Assessments",
  "Maintenance Prioritization",
  "Work Prioritization",
  "Second Opinions Before Hiring a Tree Service",
  "Tree Permit and Tree Commission Guidance",
  "Property Owner Consultations"
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#the-arborist`,
  name: "The Arborist",
  url: siteUrl,
  image: `${siteUrl}/arborist-social-512.png`,
  description: siteDescription,
  sameAs: socialProfileUrls,
  founder: {
    "@type": "Person",
    name: "Peter Toler",
    jobTitle: "ISA Certified Arborist"
  },
  areaServed: [
    {
      "@type": "Place",
      name: "Alabama Gulf Coast"
    },
    {
      "@type": "AdministrativeArea",
      name: "Mobile County, Alabama"
    },
    {
      "@type": "AdministrativeArea",
      name: "Baldwin County, Alabama"
    }
  ],
  serviceType: serviceTypes,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Independent arborist consulting services",
    itemListElement: serviceTypes.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service
      }
    }))
  }
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "The Arborist",
  title: {
    default: siteTitle,
    template: "%s | The Arborist"
  },
  description: siteDescription,
  keywords: [
    "ISA Certified Arborist Mobile Alabama",
    "independent tree assessment",
    "tree risk assessment",
    "tree inspection before buying a house",
    "pre-purchase tree assessment",
    "pre-listing tree assessment",
    "real estate arborist",
    "homebuyer tree inspection",
    "ANSI A300 pruning prescription",
    "tree inventory",
    "tree survey",
    "tree preservation planning",
    "construction planning arborist",
    "construction near tree roots",
    "hardscape conflict near trees",
    "retaining wall near tree roots",
    "retaining wall tree consulting",
    "utility excavation root protection",
    "root management arborist",
    "trenching near tree roots",
    "municipal tree consulting",
    "HOA tree consulting",
    "Mobile County arborist",
    "Baldwin County arborist"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "The Arborist",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/arborist-social-512.png",
        alt: "The Arborist logo"
      }
    ]
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/arborist-social-512.png"]
  },
  icons: {
    icon: "/arborist-favicon-96.png",
    apple: "/arborist-apple-touch-180.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AnalyticsEventsBridge />
        <SiteHeader />
        <main>{children}</main>
        <a
          href="#"
          aria-label="Back to top"
          data-track-event="Back To Top Click"
          data-track-location="floating_button"
          className="hidden sm:inline-flex fixed bottom-24 left-4 z-50 inline-flex min-h-11 items-center justify-center rounded-full border border-teal-300/30 bg-[#07131b]/95 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#f6c95a] shadow-[0_18px_44px_rgba(0,0,0,0.34)] backdrop-blur transition hover:border-[#f6c95a]/70 hover:bg-[#0b1f17] focus-ring sm:bottom-6 sm:left-6"
        >
          Top ↑
        </a>
        <DesktopJotformAgent />
      </body>
    </html>
  );
}
