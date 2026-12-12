import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { school, logoImage } from "@/data/school";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a1c3f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kingswayhighschools.com"),
  title: `${school.name} — ${school.motto}`,
  description: `Kingsway International High Schools, Ugbomro-Effurun, Delta State: Creche to SSS 3, WAEC/NECO/BECE/PRQT exam centre. ${school.motto}.`,
  keywords: [
    "Kingsway International High Schools",
    "school Ugbomro Effurun",
    "FUPRE school",
    "Delta State school",
    "WAEC NECO exam centre",
    "Creche Nursery Primary Secondary Nigeria",
  ],
  icons: { icon: logoImage, shortcut: logoImage, apple: logoImage },
  openGraph: {
    title: `${school.name} — ${school.motto}`,
    description: `Creche to SSS 3 in Ugbomro-Effurun, Delta State. Certified, caring educators in a safe, supervised campus.`,
    type: "website",
    locale: "en_NG",
    images: ["/images/file_0000000037548243b7aaf5aba1ae818c.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${school.name} — ${school.motto}`,
    description: `Creche to SSS 3 in Ugbomro-Effurun, Delta State.`,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "EducationalOrganization"],
  name: school.name,
  slogan: school.motto,
  logo: logoImage,
  email: school.email,
  telephone: "+2349049454911",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 1 Kingsway School Lane, 8/4 FUPRE, Ugbomro-Effurun, Uvwie LGA",
    addressLocality: "Effurun",
    addressRegion: "Delta State",
    addressCountry: "NG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
