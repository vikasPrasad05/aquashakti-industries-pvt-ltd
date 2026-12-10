import type { Metadata } from "next";
import HeroSlider from "./components/HeroSlider";
import TrustedClientsMarquee from "./components/aquatech/TrustedClientsMarquee";
import IndustrySolutionsCarousel from "./components/aquatech/IndustrySolutionsCarousel";
import WhoWeAreStats from "./components/aquatech/WhoWeAreStats";
import LatestNewsBanner from "./components/aquatech/LatestNewsBanner";
import OurWorkSection from "./components/aquatech/OurWorkSection";

export const metadata: Metadata = {
  title: "Industrial Water Treatment Plants, RO, STP, ETP & Chemicals",
  description:
    "Explore Aqua Shakti Industries' complete range: Industrial RO Plants, STP, ETP, Boiler Plants, Water Softeners, DM Plants, Spares & Water Treatment Chemicals. 500+ customers in Gujarat since 2007.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aqua Shakti Industries — Industrial Water Treatment Solutions",
    description:
      "ISO 9001:2015 certified manufacturer of RO Plants, STP, ETP, Boiler Plants & Water Treatment Chemicals in Vapi, Gujarat. Get a free consultation today.",
    url: "https://www.aquashakti.in",
    images: [
      {
        url: "/ro-plant.png",
        width: 1200,
        height: 630,
        alt: "Industrial RO Plant by Aqua Shakti",
      },
    ],
  },
};

// JSON-LD for homepage (LocalBusiness)
const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Aqua Shakti Industries",
  image: "https://www.aquashakti.in/ro-plant.png",
  url: "https://www.aquashakti.in",
  telephone: "+91-6356008844",
  email: "aquashakti99@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vapi Timber Compound, Opp. Chandralok Tower, Nr. D Mart, Chanod, G.I.D.C.",
    addressLocality: "Vapi",
    addressRegion: "Gujarat",
    postalCode: "396195",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 20.3893,
    longitude: 72.9106,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "150",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <div className="page-content">
        {/* Existing Hero Section — Kept 100% Untouched */}
        <HeroSlider />

        {/* Section 1: Who We Are + Animated Stats on World Map */}
        <WhoWeAreStats />

        {/* Section 2: Trusted Clients Continuous Single-Line Marquee */}
        <TrustedClientsMarquee />

        {/* Section 3: Sustainable Solutions for Industry (Wavy-Card Carousel) */}
        <div id="industries">
          <IndustrySolutionsCarousel />
        </div>

        {/* Section 4: The Latest from Aqua Shakti (Banner + Overlapping Card Slider) */}
        <LatestNewsBanner />

        {/* Section 5: Our Work (Wavy-Framed Case Study Showcase) */}
        <OurWorkSection />
      </div>
    </>
  );
}
