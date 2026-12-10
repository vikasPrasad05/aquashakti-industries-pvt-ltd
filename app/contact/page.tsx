import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Water Treatment Quote",
  description:
    "Contact Aqua Shakti Industries in Vapi, Gujarat for Industrial RO Plants, STP, ETP, DM Plants, Water Softeners, Spares & Water Treatment Chemicals. Call +91-6356008844.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Aqua Shakti Industries",
    description:
      "Reach our Vapi, Gujarat engineering & sales desk for customized industrial water treatment solutions.",
    url: "https://www.aquashakti.in/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="tmx-contact-viewport">
      {/* 1. Thermax-Style Rounded Inner Banner (#inner-Product-banner) */}
      <section className="tmx-contact-banner">
        <img
          src="/thermax-contact-ref/investor-contact-desk.jpg"
          alt="Contact Aqua Shakti Industries"
          className="tmx-contact-banner-img"
        />
        <div className="tmx-contact-banner-scrim" />
        <div className="tmx-container tmx-contact-banner-content">
          <div className="tmx-contact-banner-text">
            <h1>Contact Us</h1>
            <p className="tmx-contact-banner-desc">
              Connect with our engineering, sales, and service specialists in Vapi, Gujarat for
              tailored water and wastewater solutions.
            </p>
          </div>

          <div className="tmx-contact-logo-card">
            <div className="tmx-contact-logo-ring">
              <img
                src="/logo.png?v=25"
                alt="Aqua Shakti Industries Logo"
                width={84}
                height={84}
              />
            </div>
            <div className="tmx-contact-logo-meta">
              <div className="tmx-contact-logo-name">
                <span className="tmx-contact-aqua">Aqua</span>
                <span className="tmx-contact-shakti">Shakti</span>
              </div>
              <span className="tmx-contact-logo-sub">INDUSTRIES PVT. LTD.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Breadcrumb */}
      <div className="tmx-container">
        <nav className="tmx-contact-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Contact Us</span>
        </nav>
      </div>

      {/* 3. Contact Cards Grid (#investor-services-contact.InvestorContact) */}
      <section id="investor-services-contact" className="tmx-contact-section InvestorContact">
        <div className="tmx-container">
          <div className="tmx-contact-info-grid">
            {/* Card 1: Sales & Technical Support */}
            <div className="tmx-investor-card">
              <h3>Sales &amp; Technical Desk</h3>
              <h6>For Industrial RO, STP, ETP, DM &amp; Specialty Chemicals Enquiries</h6>
              <a href="tel:+916356008844" className="tmx-contact-link">
                <img src="/thermax-contact-ref/f-tel-icon.svg" alt="" width={16} height={16} />
                <span>+91-6356008844</span>
              </a>
              <a href="mailto:aquashakti99@gmail.com" className="tmx-contact-link">
                <img src="/thermax-contact-ref/f-mail-icon.svg" alt="" width={16} height={16} />
                <span>aquashakti99@gmail.com</span>
              </a>
              <a
                href="https://wa.me/916356008844"
                target="_blank"
                rel="noopener noreferrer"
                className="tmx-contact-link"
              >
                <img src="/thermax-contact-ref/whatapp.svg" alt="" width={16} height={16} />
                <span>WhatsApp: +91-6356008844</span>
              </a>
              <a
                href="https://www.aquashaktiipl.com"
                target="_blank"
                rel="noopener noreferrer"
                className="tmx-contact-link"
              >
                <img src="/thermax-contact-ref/web.svg" alt="" width={16} height={16} />
                <span>www.aquashaktiipl.com</span>
              </a>
            </div>

            {/* Card 2: Registered Office & Works */}
            <div className="tmx-investor-card">
              <h3>Aqua Shakti Industries Pvt. Ltd.</h3>
              <h6>Registered Office &amp; Manufacturing Facility (ISO 9001:2015 Certified)</h6>
              <p className="tmx-contact-address">
                Plot No. 394/2, 100 Shed Area, Vapi Timber Compound, Silvassa Road, G.I.D.C.,
                Vapi, Valsad – 396195, Gujarat, India.
              </p>
              <p className="tmx-contact-hours">
                <strong>Business Hours:</strong> Monday – Saturday, 09:00 AM – 06:00 PM IST
              </p>
              <Link href="/manufacturing" className="tmx-common-cta tmx-mt-16">
                <span className="tmx-arrow">
                  <img
                    src="/thermax-contact-ref/discover-arrow.svg"
                    alt="discover arrow"
                    loading="lazy"
                  />
                </span>
                Explore our products
              </Link>
            </div>

            {/* Card 3 (Full-Width): Request a Call Back / Enquiry Form */}
            <div className="tmx-investor-card tmx-investor-card-full">
              <h3>Request a Call Back / Submit Enquiry</h3>
              <h6>
                Share your water treatment requirements and our engineers will respond within 24
                hours.
              </h6>
              <ContactForm />
            </div>

            {/* Card 4 (Full-Width): Location & Interactive Map */}
            <div className="tmx-investor-card tmx-investor-card-full">
              <div className="tmx-map-header">
                <div>
                  <h3>Our Location &amp; Factory Map</h3>
                  <h6>
                    Vapi Timber Compound, Opp. Chandralok Tower, Nr. D Mart, Chanod, G.I.D.C.,
                    Vapi, Valsad – 396195, Gujarat, India.
                  </h6>
                </div>
                <a
                  href="https://maps.google.com/?q=Vapi+Timber+Compound+Chanod+GIDC+Vapi+Gujarat+396195"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tmx-map-dir-btn"
                >
                  Get Directions <span aria-hidden="true">›</span>
                </a>
              </div>

              <div className="tmx-map-frame">
                <iframe
                  title="Aqua Shakti Industries Location Map"
                  src="https://maps.google.com/maps?q=Vapi+Timber+Compound,+Chanod,+GIDC,+Vapi,+Gujarat+396195&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

