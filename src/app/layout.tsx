import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCallBar } from "@/components/MobileStickyCallBar";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Mold Removal & Remediation in Rancho Cucamonga, CA",
    template: "%s",
  },
  description:
    "Local mold removal, remediation, inspection and testing in Rancho Cucamonga and nearby cities. Fast response and free phone estimates. Call now.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.brandName,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "0Diuq8d3olNN8QZQR1eluc5z0ksS1XYly7mPrIipzE0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE.brandName,
    description:
      "Local mold removal, IICRC S520 mold remediation, thermal mold inspection, and accredited lab testing in Rancho Cucamonga, Upland, Ontario, Fontana, Chino, and Chino Hills, CA.",
    url: SITE.domain,
    telephone: SITE.phoneRaw,
    hasMap: SITE.mapShareUrl,
    areaServed: [
      { "@type": "City", name: "Rancho Cucamonga" },
      { "@type": "City", name: "Upland" },
      { "@type": "City", name: "Ontario" },
      { "@type": "City", name: "Fontana" },
      { "@type": "City", name: "Chino" },
      { "@type": "City", name: "Chino Hills" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rancho Cucamonga",
      addressRegion: "CA",
      postalCode: "91730",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <JsonLd data={localBusinessSchema} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCallBar />
      </body>
    </html>
  );
}
