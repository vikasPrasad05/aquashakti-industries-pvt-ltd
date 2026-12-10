"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface WorkCase {
  id: number;
  tags: string[];
  title: string;
  description: string;
  image: string;
  href: string;
}

const workCases: WorkCase[] = [
  {
    id: 1,
    tags: ["Pharmaceutical", "Industrial Water Treatment", "Zero Liquid Discharge"],
    title:
      "Pharmaceutical Facility Achieves Zero Liquid Discharge & High-Purity Process Water",
    description:
      "This case study details how a leading pharmaceutical manufacturer in Gujarat partnered with Aqua Shakti to deploy a dual-stage RO + ETP recycling plant, cutting freshwater consumption by 80% while maintaining strict USP-grade purity.",
    image: "/aquatech-home-ref/featured_image-1-(1).jpg",
    href: "/products?tab=wastewater",
  },
  {
    id: 2,
    tags: ["Chemical & Refinery", "DM & Mixbed Plant", "Boiler Feed"],
    title:
      "High-Capacity DM & Demineralization Plant for Continuous Chemical Processing",
    description:
      "Engineered for a Vapi GIDC chemical complex, this automated DM and softener system delivers ultra-low conductivity boiler feed water, preventing scale formation and boosting thermal efficiency.",
    image: "/aquatech-home-ref/work-frp-plant.jpg",
    href: "/products?tab=softener",
  },
  {
    id: 3,
    tags: ["Food & Beverage", "Stainless Steel RO", "Hygiene Compliance"],
    title:
      "Food-Grade SS316 Reverse Osmosis System for Beverage & Processing Line",
    description:
      "Custom-built sanitary RO plant with automated CIP cleaning and mineral balancing, ensuring consistent product quality, low reject rates, and full FSSAI water compliance.",
    image: "/aquatech-home-ref/featured_project_kuwait-oil-company_1-700.jpg",
    href: "/products?tab=ro",
  },
  {
    id: 4,
    tags: ["Boilers & Cooling", "Water Chemistry", "AMC Services"],
    title:
      "Integrated Boiler & Cooling Tower Chemical Treatment Program",
    description:
      "A complete chemical dosing and monitoring program combining Aqua Shakti antiscalants, corrosion inhibitors, and oxygen scavengers to maximize heat exchanger lifespan.",
    image: "/aquatech-home-ref/featured_istock-1499814881-1.png",
    href: "/chemicals",
  },
];

export default function OurWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = workCases.length;
  const current = workCases[activeIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearTimeout(timer);
  }, [activeIndex, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="our-work" className="aq-our-work" aria-label="Our Work">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="aq-work-frame-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.09 C 0.25,0.16 0.48,-0.02 0.76,0.03 C 0.9,0.06 0.96,0.09 1,0.08 L 1,0.95 C 1,0.98 0.98,1 0.95,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="aq-container">
        <div className="aq-work-header">
          <h2 className="aq-section-title reveal-on-scroll">Our Work</h2>
          <Link href="/our-work" className="aq-learn-more">
            See All <span aria-hidden="true">›</span>
          </Link>
        </div>

        <div className="aq-work-grid">
          {/* Left: Wavy-top Icy-Blue Frame around Project Image */}
          <div className="aq-work-media reveal-on-scroll">
            <div className="aq-work-wave-frame">
              <div className="aq-work-img-inner">
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  className="aq-work-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Tags, Title, Description, Read More, Pager */}
          <div className="aq-work-content reveal-on-scroll">
            <div key={current.id} className="aq-work-content-fade">
              <div className="aq-work-tags">
                {current.tags.map((tag) => (
                  <span key={tag} className="aq-cyan-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="aq-work-title">{current.title}</h3>
              <p className="aq-work-desc">{current.description}</p>

              <Link href={current.href} className="aq-learn-more">
                Read More <span aria-hidden="true">›</span>
              </Link>
            </div>

            <div className="aq-work-controls-row">
              <div className="aq-pager">
                <button
                  type="button"
                  className="aq-pager-btn"
                  onClick={handlePrev}
                  aria-label="Previous project"
                >
                  ‹
                </button>
                <span className="aq-pager-count">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="aq-pager-btn"
                  onClick={handleNext}
                  aria-label="Next project"
                >
                  ›
                </button>
              </div>
              <div className="aq-news-progress-track">
                <div
                  key={activeIndex}
                  className="aq-news-progress-fill aq-work-progress-timer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

