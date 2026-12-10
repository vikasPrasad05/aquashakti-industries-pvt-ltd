import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";
import ScrollReveal from "./components/ScrollReveal";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aqua Shakti Industries — Industrial RO Plant, ETP, STP & Water Treatment Manufacturer",
    template: "%s | Aqua Shakti Industries",
  },
  description: "Aqua Shakti Industries is a leading manufacturer of Industrial RO Plants, Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Water Softeners & Specialty Water Chemicals in Vapi, Gujarat, India.",
  keywords: [
    "Aqua Shakti Industries",
    "Industrial RO Plant Manufacturer",
    "ETP Plant Manufacturer Vapi",
    "STP Plant Manufacturer Gujarat",
    "Water Treatment Chemicals",
    "DM Plant Manufacturer",
    "Water Softener Plant",
    "Boiler Chemical Supplier",
    "Cooling Tower Chemical",
    "Water Treatment Company Vapi",
  ],
  authors: [{ name: "Aqua Shakti Industries", url: "https://www.aquashakti.in" }],
  creator: "Aqua Shakti Industries",
  publisher: "Aqua Shakti Industries",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.aquashakti.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aqua Shakti Industries — Water & Wastewater Treatment Solutions",
    description: "ISO 9001:2015 Certified Manufacturer of Industrial RO, ETP, STP Plants & Specialty Chemicals in Gujarat, India.",
    url: "https://www.aquashakti.in",
    siteName: "Aqua Shakti Industries",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/ro-plant.png",
        width: 1200,
        height: 630,
        alt: "Aqua Shakti Industries - Water Treatment Plants",
      },
    ],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Aqua Shakti Industries",
  "image": "https://www.aquashakti.in/ro-plant.png",
  "@id": "https://www.aquashakti.in",
  "url": "https://www.aquashakti.in",
  "telephone": "+916356008844",
  "priceRange": "₹₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 123, GIDC Industrial Estate",
    "addressLocality": "Vapi",
    "addressRegion": "Gujarat",
    "postalCode": "396195",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 20.3721,
    "longitude": 72.9106
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "19:00"
  },
  "sameAs": [
    "https://www.facebook.com/aquashakti",
    "https://www.linkedin.com/company/aquashakti"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,400&family=Red+Hat+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="icon" href="/logo.png?v=25" sizes="any" />
        <meta name="theme-color" content="#1a5fb4" />
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Vapi, Gujarat" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <div className="site-wrap">
          <main>{children}</main>

          {/* Continuous Ocean Water Background Wrapping CTA Banner & Footer */}
          <div className="aq-ocean-footer-wrap">
            <div className="aq-ocean-footer-overlay" aria-hidden="true" />
            <section className="aq-ocean-cta" aria-label="Contact call to action">
              <div className="aq-ocean-cta-inner">
                <p className="aq-ocean-cta-line1">We understand your operation is unique.</p>
                <p className="aq-ocean-cta-line2">
                  Get in touch to speak with one of our representatives.
                </p>
                <Link href="/contact" className="aq-white-pill-btn">
                  Contact us
                </Link>
              </div>
            </section>

            <footer className="aq-footer" role="contentinfo">
            <div className="aq-container">
              <div className="aq-footer-grid">
                {/* Col 1: Brand */}
                <div className="aq-footer-brand">
                  <Link href="/" className="aq-brand" aria-label="Aqua Shakti Industries">
                    <img
                      src="/logo.png?v=25"
                      alt="Aqua Shakti Industries Pvt. Ltd."
                      className="aq-brand-logo"
                      width={44}
                      height={44}
                      loading="lazy"
                    />
                    <div className="aq-brand-text-wrap">
                      <div className="aq-brand-wordmark">
                        <span className="aq-word-aqua">Aqua</span>
                        <span className="aq-word-tech">Shakti</span>
                      </div>
                      <span className="aq-brand-sub">INDUSTRIES PVT. LTD.</span>
                    </div>
                  </Link>
                </div>

                {/* Col 2: Contacts */}
                <div className="aq-footer-col">
                  <h4 className="aq-footer-heading">Contacts:</h4>
                  <a href="tel:+916356008844" className="aq-footer-contact-row">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                    </svg>
                    <span>+91-6356008844</span>
                  </a>
                  <a href="mailto:aquashakti99@gmail.com" className="aq-footer-contact-row">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <span>aquashakti99@gmail.com</span>
                  </a>
                  <div className="aq-footer-contact-row aq-footer-address">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <span>
                      Vapi Timber Compound, Chanod,<br />
                      G.I.D.C., Vapi, Gujarat 396195
                    </span>
                  </div>
                </div>

                {/* Col 3: Follow Us */}
                <div className="aq-footer-col">
                  <h4 className="aq-footer-heading">Follow Us:</h4>
                  <div className="aq-footer-socials">
                    <a href="https://www.linkedin.com/company/aquashakti" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="aq-social-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                    </a>
                    <a href="https://www.facebook.com/aquashakti" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="aq-social-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7v-7h-2v-3h2V8.5A3.5 3.5 0 0 1 15.5 5H18v3h-2a1 1 0 0 0-1 1v2h3v3h-3v7h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>
                    </a>
                    <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="aq-social-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
                    </a>
                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="aq-social-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg>
                    </a>
                  </div>
                </div>

                {/* Col 4: Links 1 */}
                <div className="aq-footer-col aq-footer-links">
                  <Link href="/about">About</Link>
                  <Link href="/blogs">Newsroom</Link>
                  <Link href="/our-work">Our Work</Link>
                </div>

                {/* Col 5: Links 2 */}
                <div className="aq-footer-col aq-footer-links">
                  <Link href="/products">Products</Link>
                  <Link href="/chemicals">Chemicals</Link>
                  <Link href="/contact">Contact Us</Link>
                </div>
              </div>

              <div className="aq-footer-bottom">
                <div className="aq-footer-legal-links">
                  <Link href="/privacy-policy">Terms &amp; Conditions</Link>
                  <span>|</span>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </div>
                <div className="aq-footer-copy-row">
                  <div className="aq-footer-copy">
                    &copy; 2007&ndash;{new Date().getFullYear()} Aqua Shakti Industries Pvt. Ltd. &nbsp;|&nbsp; All rights reserved &nbsp;|&nbsp; ISO 9001:2015 Certified &amp; WAPTAG Member
                  </div>
                  <div className="aq-footer-dev">
                    Designed &amp; Developed by{" "}
                    <a href="https://www.davlabs.in" target="_blank" rel="noopener noreferrer" className="aq-davlabs-link">
                      DAVLabs
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
          </div>
        </div>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/916356008844"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.003 2.667A13.233 13.233 0 002.667 15.87a13.12 13.12 0 001.97 6.93L2.667 29.333l6.74-1.92a13.3 13.3 0 006.596 1.747h.006A13.24 13.24 0 0029.333 15.87 13.24 13.24 0 0016.003 2.667zm0 24.24a11.03 11.03 0 01-5.59-1.523l-.4-.237-4.15 1.183 1.107-4.047-.26-.413A10.87 10.87 0 014.89 15.87a11.01 11.01 0 0111.113-10.913 11.01 11.01 0 0111.107 10.913 11.02 11.02 0 01-11.107 11.037zm6.04-8.247c-.33-.167-1.96-.967-2.263-1.077-.307-.113-.527-.167-.75.167-.22.333-.857 1.077-1.05 1.297-.193.22-.387.247-.717.083-.33-.167-1.393-.513-2.653-1.637-.98-.873-1.643-1.953-1.837-2.283-.193-.333-.02-.513.147-.68.15-.147.33-.387.497-.58.167-.193.22-.333.333-.553.113-.22.057-.413-.03-.58-.083-.167-.75-1.807-1.027-2.473-.27-.653-.547-.563-.75-.573-.193-.01-.417-.013-.64-.013a1.23 1.23 0 00-.89.417c-.307.333-1.17 1.143-1.17 2.787 0 1.643 1.197 3.23 1.363 3.453.167.22 2.357 3.6 5.71 5.05.797.347 1.42.553 1.903.707.8.253 1.527.217 2.103.133.64-.097 1.96-.803 2.237-1.577.277-.773.277-1.437.193-1.577-.083-.137-.303-.22-.637-.387z" fill="#ffffff"/>
          </svg>
        </a>

        {/* Back to Top Floating Button */}
        <BackToTop />

        {/* Global Scroll Reveal Animation Observer */}
        <ScrollReveal />
      </body>
    </html>
  );
}
