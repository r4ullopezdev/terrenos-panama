import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Terrenos en Panam\u00e1 | Lotes Residenciales en Las Lajas de Coronado - Proyecto Villa Real",
  description:
    "Lotes residenciales de 1,000 m\u00b2 en Las Lajas de Coronado, Panam\u00e1 Oeste. A 15 min de la playa, con agua, luz, fibra \u00f3ptica y seguridad. Facilidades de pago. \u00daltimos lotes disponibles.",
  keywords:
    "terrenos en panam\u00e1, lotes en panam\u00e1, comprar terreno panam\u00e1, terrenos coronado, lotes las lajas, terrenos playa panam\u00e1, inversi\u00f3n inmobiliaria panam\u00e1, lotes residenciales panam\u00e1, proyecto villa real, terrenos panam\u00e1 oeste, comprar lote coronado",
  openGraph: {
    title:
      "Terrenos en Panam\u00e1 | Lotes de 1,000 m\u00b2 en Coronado - Proyecto Villa Real",
    description:
      "\u00daltimos lotes residenciales de 1,000 m\u00b2 en Las Lajas de Coronado. A 15 min de la playa, servicios completos y facilidades de pago.",
    url: "https://www.terrenosenpanama.com",
    siteName: "Terrenos en Panam\u00e1",
    locale: "es_PA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Terrenos en Panam\u00e1 | Lotes en Coronado desde 1,000 m\u00b2",
    description:
      "\u00daltimos lotes residenciales en Las Lajas de Coronado. Facilidades de pago, servicios completos.",
  },
  alternates: { canonical: "https://www.terrenosenpanama.com" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Proyecto Villa Real - Lotes Residenciales en Panam\u00e1",
  description:
    "Lotes residenciales de 1,000 m\u00b2 en Las Lajas de Coronado, Panam\u00e1 Oeste.",
  url: "https://www.terrenosenpanama.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Lajas de Coronado",
    addressRegion: "Panam\u00e1 Oeste",
    addressCountry: "PA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "8.5627",
    longitude: "-79.9511",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/LimitedAvailability",
    areaServed: "Panam\u00e1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="h-full antialiased">
      <head>
        <meta name="geo.region" content="PA" />
        <meta
          name="geo.placename"
          content="Las Lajas de Coronado, Panam\u00e1 Oeste"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
