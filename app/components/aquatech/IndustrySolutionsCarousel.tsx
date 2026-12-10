"use client";

import React from "react";
import Link from "next/link";

interface IndustryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
}

const industries: IndustryItem[] = [
  {
    id: 1,
    title: "Energy & Chemicals",
    description:
      "Innovative RO, DM, and ZLD solutions that optimize plant operations, reduce chemical scaling, and enhance sustainability for chemical processing in Vapi & GIDC.",
    image: "/aquatech-home-ref/industry-card-7.jpg",
    href: "/manufacturing#product-1",
  },
  {
    id: 2,
    title: "Technology & Precision",
    description:
      "Ultrapure demineralized water and high-recovery membrane systems engineered for electronics, engineering, and precision manufacturing facilities.",
    image: "/aquatech-home-ref/industry-card-2.jpg",
    href: "/manufacturing#product-2",
  },
  {
    id: 3,
    title: "Food & Beverage",
    description:
      "Hygienic stainless-steel RO purification and food-grade water treatment systems ensuring consistent taste, safety, and regulatory compliance.",
    image: "/aquatech-home-ref/industry-card-3.jpg",
    href: "/manufacturing#product-3",
  },
  {
    id: 4,
    title: "Infrastructure & Utilities",
    description:
      "Turnkey sewage treatment (STP) and water recycling plants designed for commercial complexes, industrial parks, and municipal infrastructure.",
    image: "/aquatech-home-ref/industry-card-4.jpg",
    href: "/manufacturing#product-4",
  },
  {
    id: 5,
    title: "Pharmaceuticals",
    description:
      "High-purity process water and Zero Liquid Discharge (ZLD) effluent systems built to meet strict pharma quality and environmental norms.",
    image: "/aquatech-home-ref/industry-card-5.jpg",
    href: "/manufacturing#product-5",
  },
  {
    id: 6,
    title: "Textiles & Dyeing",
    description:
      "Color removal, brine recovery, and high-efficiency ETP plants tailored for textile dyeing and finishing units across Gujarat.",
    image: "/aquatech-home-ref/industry-card-6.jpg",
    href: "/manufacturing#product-6",
  },
  {
    id: 7,
    title: "Boilers & Power",
    description:
      "Complete boiler feed water softeners, DM plants, and specialty antiscalant chemicals that maximize thermal efficiency and equipment life.",
    image: "/aquatech-home-ref/industry-card-7.jpg",
    href: "/manufacturing#product-7",
  },
];

export default function IndustrySolutionsCarousel() {
  return (
    <section
      className="aq-industries-section"
      aria-label="Sustainable Solutions for Industry"
    >
      {/* Shared SVG clipPath for wavy top edge */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="aq-wave-card-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.09 C 0.25,0.16 0.45,-0.02 0.72,0.03 C 0.87,0.06 0.95,0.11 1,0.08 L 1,0.94 C 1,0.975 0.975,1 0.94,1 L 0.06,1 C 0.025,1 0,0.975 0,0.94 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="aq-container aq-industries-header">
        <h2 className="aq-section-title reveal-on-scroll">
          <span className="aq-cyan">Sustainable Solutions</span> for Industry
        </h2>
      </div>

      <div className="aq-container">
        <div className="aq-industries-grid">
          {industries.map((item) => (
            <article key={item.id} className="aq-industry-card is-active">
              <div className="aq-industry-img-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                  className="aq-industry-img"
                  loading="lazy"
                />
              </div>
              <div className="aq-industry-body">
                <h3 className="aq-industry-title">{item.title}</h3>
                <div className="aq-industry-details">
                  <p className="aq-industry-desc">{item.description}</p>
                  <Link href={item.href} className="aq-learn-more">
                    Learn More <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
