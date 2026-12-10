"use client";

import React from "react";
import { clientLogos } from "../../data/clientLogos";

/** Continuous single-line marquee of trusted client logos for the homepage. */
export default function TrustedClientsMarquee() {
  return (
    <section
      className="aq-trusted-clients"
      aria-label="Trusted by Industry Leaders Worldwide"
    >
      <div className="aq-container">
        <h2 className="pm-customers-heading aq-trusted-heading">
          <span className="aq-cyan">Trusted by</span> Industry Leaders Worldwide
        </h2>

        <div className="aq-clients-marquee-viewport">
          <div className="aq-clients-marquee-track">
            {clientLogos.map((logo) => (
              <div key={`set1-${logo.name}`} className="pm-logo-card aq-marquee-logo-card">
                <img src={logo.src} alt={logo.name} loading="lazy" />
              </div>
            ))}
            {clientLogos.map((logo) => (
              <div
                key={`set2-${logo.name}`}
                className="pm-logo-card aq-marquee-logo-card"
                aria-hidden="true"
              >
                <img src={logo.src} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

