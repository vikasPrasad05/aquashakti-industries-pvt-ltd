"use client";

import React from "react";
import Link from "next/link";

interface ServiceColumn {
  title: string;
  description: string;
  icon: string;
  links: { label: string; href: string }[];
}

const columns: ServiceColumn[] = [
  {
    title: "Industrial RO & Pure Water",
    description:
      "Custom-engineered reverse osmosis and demineralization systems for high-purity industrial use.",
    icon: "/aquatech-home-ref/i-app01.svg",
    links: [
      { label: "Industrial RO Plants", href: "/products?tab=ro" },
      { label: "DM & Mixbed Plants", href: "/products?tab=softener" },
      { label: "Water Softener Plants", href: "/products?tab=softener" },
    ],
  },
  {
    title: "Wastewater & Zero Liquid Discharge",
    description:
      "Recycling industrial effluent and sewage for CPCB/GPCB compliance and zero discharge.",
    icon: "/aquatech-home-ref/i-app02.svg",
    links: [
      { label: "Effluent Treatment (ETP)", href: "/products?tab=wastewater" },
      { label: "Sewage Treatment (STP)", href: "/products?tab=wastewater" },
      { label: "Water Reuse & ZLD", href: "/products?tab=wastewater" },
    ],
  },
  {
    title: "Specialty Water Chemicals",
    description:
      "Advanced chemical formulations for boilers, cooling towers, and RO membrane protection.",
    icon: "/aquatech-home-ref/i-app03.svg",
    links: [
      { label: "RO Antiscalants & Cleaners", href: "/chemicals" },
      { label: "Boiler Water Chemicals", href: "/chemicals" },
      { label: "Cooling Tower Chemicals", href: "/chemicals" },
    ],
  },
  {
    title: "AMC, Spares & Water Testing",
    description:
      "Annual maintenance contracts, genuine plant spares, and precision water quality testing.",
    icon: "/aquatech-home-ref/i-app04.svg",
    links: [
      { label: "Annual Maintenance (AMC)", href: "/contact" },
      { label: "Genuine Spare Parts", href: "/products/spare-parts" },
      { label: "Water Testing Services", href: "/contact" },
    ],
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="aq-what-we-do" aria-label="What We Do">
      <div className="aq-container">
        <h2 className="aq-section-title reveal-on-scroll">What We Do</h2>

        <div className="aq-wwd-grid">
          {columns.map((col, idx) => (
            <div
              key={col.title}
              className="aq-wwd-col reveal-on-scroll"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="aq-wwd-icon">
                <img src={col.icon} alt="" width={46} height={46} loading="lazy" />
              </div>
              <h3 className="aq-wwd-title">{col.title}</h3>
              <p className="aq-wwd-desc">{col.description}</p>
              <ul className="aq-wwd-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="aq-arrow-link">
                      <span>{link.label}</span>
                      <span className="aq-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

