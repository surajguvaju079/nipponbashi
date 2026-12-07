import type { Metadata } from "next";
import "./globals.css";

/* eslint-disable @next/next/no-page-custom-font */

export const metadata: Metadata = {
  title: {
    default: "NipponBashi | Your Bridge from Nepal to Japan",
    template: "%s | NipponBashi",
  },
  description:
    "Begin your Japan journey with NipponBashi in Bhaktapur. Explore JLPT N5–N3 Japanese courses, exam preparation, culture, and study and career pathway enquiries.",
  keywords: [
    "Japanese language institute Bhaktapur",
    "Japanese classes Bhaktapur",
    "JLPT preparation",
    "Japanese conversation",
    "NipponBashi",
  ],
  openGraph: {
    title: "NipponBashi | Your Bridge from Nepal to Japan",
    description:
      "A language. A connection. A new beginning. Discover Japanese courses and explore your next step towards Japan with NipponBashi in Bhaktapur.",
    url: "https://www.nipponbashi.com.np/",
    images: [
      {
        url: "/images/kyoto.jpg",
        width: 1100,
        height: 734,
        alt: "Discover your next chapter in Japan with NipponBashi",
      },
    ],
    siteName: "NipponBashi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NipponBashi | Your Bridge from Nepal to Japan",
    description:
      "Explore JLPT N5, N4 and N3 Japanese language courses and focused JLPT preparation in Bhaktapur.",
    images: ["/images/kyoto.jpg"],
  },
  metadataBase: new URL("https://www.nipponbashi.com.np"),
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "NipponBashi Japanese Language Institute",
  url: "https://www.nipponbashi.com.np/",
  logo: "https://www.nipponbashi.com.np/logo.jpeg",
  email: "mailto:nipponbashi05@gmail.com",
  telephone: ["01-5708096", "9841113804", "9768519494", "9768519405"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pandubazaar, near Everest Bank",
    addressLocality: "Suryabinayak",
    addressRegion: "Bhaktapur",
    addressCountry: "NP",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;650;700;750;800&family=Noto+Serif+JP:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
