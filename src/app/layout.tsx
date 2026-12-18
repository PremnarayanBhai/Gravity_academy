import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { academy, branches } from "@/data/academy";
import { allowIndexing, siteUrl } from "@/lib/site";
import { PageTransition } from "@/components/animations/PageTransition";
import { EnquiryProvider } from "@/components/forms/EnquiryModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

// next/font self-hosts these at build time (no runtime requests to Google).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-jakarta" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gravity Academy | Tuition Classes in Chandkheda",
    template: "%s | Gravity Academy",
  },
  description:
    "Gravity Academy, Chandkheda, Ahmedabad: tuition for Classes 1–12 (CBSE, GSEB, ICSE), Science, Commerce and Humanities, B.Com and BBA coaching, and JEE and NEET preparation.",
  applicationName: academy.name,
  openGraph: {
    type: "website",
    siteName: academy.name,
    locale: "en_IN",
    title: "Gravity Academy | Tuition Classes in Chandkheda",
    description: `${academy.tagline}. Coaching from Class 1 to college and competitive exams in Chandkheda, Ahmedabad.`,
  },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#30318F",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: academy.name,
  slogan: academy.tagline,
  description: academy.type,
  telephone: "+91-9898333728",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Central Square, New Chandkheda",
    addressLocality: "Ahmedabad",
    addressRegion: academy.region,
    addressCountry: academy.country,
  },
  location: branches.map((b) => ({
    "@type": "Place",
    name: `${academy.name} – ${b.label}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${b.name}, ${b.area}`,
      addressLocality: "Chandkheda, Ahmedabad",
      addressRegion: academy.region,
      addressCountry: academy.country,
    },
  })),
  knowsLanguage: ["en", "hi"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${dm.variable} ${caveat.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <EnquiryProvider>
            <PageTransition>
              <Navbar />
              <main id="main">{children}</main>
              <Footer />
              <WhatsAppButton />
            </PageTransition>
          </EnquiryProvider>
        </MotionConfig>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
