import type { Metadata, Viewport } from "next";
import { BUSINESS } from "@/data/business";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0D0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "JUICY SALEM | Bangalore Juicy & Foods — Fresh Juices, Shakes & Bites",
  description:
    "Experience Bangalore Juicy & Foods (BJF) on Meyyanur Main Road, Salem. Fresh juices, Pineapple Kulukky, Pistachio Kunafa Shake, Malbas, Faloodas, sizzling brownies, waffles, Kathi rolls & loaded fries.",
  keywords: [
    "Juicy Salem",
    "Bangalore Juicy & Foods",
    "BJF Salem",
    "Meyyanur Main Road juice shop",
    "Pineapple Kulukky Salem",
    "Pistachio Kunafa Shake Salem",
    "Falooda Salem",
    "Mango Malba Salem",
  ],
  openGraph: {
    title: "JUICY SALEM — Freshness, Reimagined",
    description:
      "Taste the freshness in every sip and bite at Bangalore Juicy & Foods (BJF), Meyyanur Main Road, Salem. Rated 4.6★ across 1,502 Google reviews.",
    type: "website",
    locale: "en_IN",
    siteName: "JUICY SALEM — Bangalore Juicy & Foods",
  },
  twitter: {
    card: "summary_large_image",
    title: "JUICY SALEM — Bangalore Juicy & Foods",
    description:
      "Fresh juices, spiced Kulukky coolers, Pistachio Kunafa shakes, Faloodas, sizzling brownies & Kathi rolls in Salem.",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: BUSINESS.legalName,
  alternateName: BUSINESS.brandShort,
  servesCuisine: ["Juices", "Shakes", "Desserts", "Fast Food", "Cafe"],
  telephone: BUSINESS.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    postalCode: "636004",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  hasMap: BUSINESS.googleMapsPlaceUrl,
  sameAs: [BUSINESS.instagramUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:30",
      closes: "23:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-[#0B0D0B] text-[#F7F6F1] antialiased selection:bg-[#A3E635] selection:text-[#0B0D0B]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd),
          }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
