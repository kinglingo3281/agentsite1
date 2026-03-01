import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const signature = Great_Vibes({
  variable: "--font-signature",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yoursite.com"),
  title: {
    default: "Agent Name | REALTOR® | Delaware Beach Real Estate",
    template: "%s | Agent Name REALTOR®",
  },
  description: "REALTOR® in Lewes, DE. Specializing in Delaware coastal homes in Rehoboth Beach, Lewes, Dewey Beach, Bethany Beach & Sussex County. Local expertise, personalized service.",
  keywords: "Delaware beach real estate, Rehoboth Beach homes for sale, Lewes DE real estate, Dewey Beach homes, Bethany Beach real estate, Sussex County Delaware, coastal homes Delaware, beach property Delaware",
  authors: [{ name: "Agent Name", url: "https://www.yoursite.com" }],
  creator: "Agent Name",
  publisher: "Agent Name - Your Brokerage REALTOR®",
  alternates: {
    canonical: "https://www.yoursite.com",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Agent Name | REALTOR® | Delaware Beach Real Estate",
    description: "Find your perfect coastal home in Delaware. Specializing in Rehoboth Beach, Lewes, Dewey Beach & Sussex County.",
    url: "https://www.yoursite.com",
    siteName: "Agent Name - Delaware Beach Real Estate",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/agent-placeholder.jpg",
        width: 800,
        height: 600,
        alt: "Delaware Beach Real Estate Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agent Name | REALTOR® | Delaware Beach Real Estate",
    description: "Find your perfect coastal home in Delaware. Specializing in Rehoboth Beach, Lewes & Sussex County.",
    images: ["/images/agent-placeholder.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} ${signature.variable} antialiased bg-[var(--sand)] text-[var(--slate)]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "Agent Name",
              jobTitle: "REALTOR®",
              description:
                "Delaware coastal real estate expert specializing in Rehoboth Beach, Lewes, Dewey Beach, Bethany Beach and Sussex County homes.",
              url: "https://www.yoursite.com",
              image: "https://www.yoursite.com/images/agent-placeholder.jpg",
              logo: "https://www.yoursite.com/icon.png",
              telephone: "(555) 111-1111",
              email: "agent@yourbrokerage.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Main Street",
                addressLocality: "Lewes",
                addressRegion: "DE",
                postalCode: "19958",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 38.7745,
                longitude: -75.1393,
              },
              areaServed: [
                { "@type": "City", name: "Lewes, Delaware" },
                { "@type": "City", name: "Rehoboth Beach, Delaware" },
                { "@type": "City", name: "Dewey Beach, Delaware" },
                { "@type": "City", name: "Bethany Beach, Delaware" },
                { "@type": "City", name: "Fenwick Island, Delaware" },
                { "@type": "City", name: "Ocean View, Delaware" },
                { "@type": "City", name: "Milton, Delaware" },
                { "@type": "City", name: "Millville, Delaware" },
              ],
              worksFor: {
                "@type": "RealEstateAgent",
                name: "Your Brokerage REALTOR®",
                url: "https://www.yourbrokerage.com",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "123 Main Street",
                  addressLocality: "Lewes",
                  addressRegion: "DE",
                  postalCode: "19958",
                },
              },
              sameAs: [
                "https://facebook.com/yourbrokerage",
                "https://instagram.com/yourbrokerage",
                "https://linkedin.com/company/yourbrokerage",
              ],
              priceRange: "$$$",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "09:00",
                closes: "17:00",
              },
            }),
          }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        <div className="light-gradient" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
