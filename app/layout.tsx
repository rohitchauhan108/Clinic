import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Lato, Marcellus } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { site } from "@/lib/site";

const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Best Chiropractor & Physiotherapist in Dehradun | Dr. Kailash",
    template: "%s | Dr. Kailash Physiotherapy",
  },
  description:
    "FOMT Australia certified physiotherapist & chiropractor in Race Course, Dehradun. Treatment for back pain, sciatica, slip disc, neck pain and sports injuries. Call +91 70788 19026.",
  keywords: ["physiotherapist in Dehradun", "chiropractor in Dehradun", "back pain treatment Dehradun", "sciatica", "dry needling", "Dr. Kailash"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [{ url: "/images/clinic.jpeg", width: 1600, height: 900, alt: "Dr. Kailash Physiotherapy Clinic, Dehradun" }],
  },
  icons: { icon: "/images/kailash-logo.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1f3d3f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "Physiotherapy"],
  name: site.legalName,
  url: site.url,
  image: `${site.url}/images/clinic.jpeg`,
  telephone: "+917078819026",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, 90 D, Guru Nanak Vihar, Race Course",
    addressLocality: "Dehradun",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "13:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "15:00", closes: "20:00" },
  ],
  sameAs: Object.values(site.social),
  employee: { "@type": "Person", name: "Dr. Kailash", jobTitle: "Physiotherapist & Manual Therapist" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${marcellus.variable} ${lato.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
