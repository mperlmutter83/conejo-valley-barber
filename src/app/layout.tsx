import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PhoneClickTracker from "@/components/PhoneClickTracker";
import Footer from "@/components/Footer";
import { getHours, hoursToSchema } from '@/lib/hours';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Conejo Valley Barber | Traditional Barbershop",
    template: "%s | Conejo Valley Barber",
  },
  description: "Traditional barbershop in Thousand Oaks, CA. Expert haircuts, fades, beard trims, and straight razor shaves. Serving the Conejo Valley since 2015.",
  keywords: ["barber", "barbershop", "haircut", "Thousand Oaks", "Conejo Valley", "fade", "beard trim", "straight razor shave"],
  openGraph: {
    title: "Conejo Valley Barber | Traditional Barbershop",
    description: "Traditional barbershop in Thousand Oaks, CA. Expert haircuts, fades, beard trims, and straight razor shaves.",
    url: "https://conejovalleybarber.com",
    siteName: "Conejo Valley Barber",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Conejo Valley Barber | Traditional Barbershop",
    description: "Traditional barbershop in Thousand Oaks, CA. Expert haircuts, fades, beard trims, and straight razor shaves.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hours = await getHours();
  return (
    <html lang="en">
      <head>
        {/* RFM site data - pushed before GTM loads */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  rfm: {
    schema_version: "1.0",
    site_id: "conejo_valley_barber",
    provider_id: "490116de-edbc-48c9-90c8-ab1c675e567e",
    provider_name: "Conejo Valley Barber",
    service_category: "barber",
    market: "conejo_valley"
  }
});`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MD372D9D');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BarberShop",
              "name": "Conejo Valley Barber",
              "description": "Traditional barbershop offering expert haircuts, fades, beard trims, and straight razor shaves in Thousand Oaks, CA.",
              "url": "https://conejovalleybarber.com",
              "telephone": "+1-805-719-7522",
              "email": "info@conejovalleybarber.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "658 Thousand Oaks Blvd",
                "addressLocality": "Thousand Oaks",
                "addressRegion": "CA",
                "postalCode": "91360",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 34.1808,
                "longitude": -118.8756
              },
              "openingHoursSpecification": hoursToSchema(hours),
              "priceRange": "$$",
              "image": "https://conejovalleybarber.com/og-image.jpg"
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MD372D9D"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <PhoneClickTracker />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
