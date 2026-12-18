import { Cinzel, Lato, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import { site } from "@/lib/site";

import "./styles/style.css";
import "./styles/agents.css";
import "./styles/testimonial.css";
import "./styles/cta.css";
import "./styles/story.css";
import "./styles/career.css";
import "./styles/contact.css";
import "./styles/apply.css";
import "./styles/property-details.css";
import "./styles/footer.css";
import "./styles/backtotop.css";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const description =
  "Maison Matka delivers world-class property management in Calgary and Red Deer. Specializing in short-term rentals, long-term tenants, and investor support.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Property Management Calgary & Red Deer`,
  description,
  applicationName: site.name,
  keywords: [
    "property management Alberta",
    "Calgary property management company",
    "Red Deer property rentals",
    "Airbnb management Alberta",
    "short-term rental management",
    "long-term rental management",
    "investor-focused property management",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#0a1a2f",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo-full.png`,
  email: site.email,
  telephone: "+1-403-123-4567",
  slogan: site.tagline,
  areaServed: [
    { "@type": "City", name: "Calgary" },
    { "@type": "City", name: "Red Deer" },
  ],
  address: { "@type": "PostalAddress", addressRegion: "AB", addressCountry: "CA" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" className={`${playfair.variable} ${lato.variable} ${cinzel.variable}`}>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
