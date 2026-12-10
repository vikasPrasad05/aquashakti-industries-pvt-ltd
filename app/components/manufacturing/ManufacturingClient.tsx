"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface ManufacturingProduct {
  id: number;
  code: string;
  category: string;
  name: string;
  capacity: string;
  image: string;
  shortDesc: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export const manufacturingProducts: ManufacturingProduct[] = [
  {
    id: 1,
    code: "AS-MFG-01",
    category: "Energy & Chemicals",
    name: "Industrial RO & Zero Liquid Discharge (ZLD) Plant",
    capacity: "1,000 LPH – 50,000 LPH",
    image: "/aquatech-home-ref/industry-card-7.jpg",
    shortDesc:
      "Turnkey high-recovery reverse osmosis, demineralization, and ZLD systems engineered to minimize chemical scaling and freshwater intake in Vapi & GIDC chemical complexes.",
    features: [
      "Multi-stage RO + UF recovery up to 95%",
      "Heavy-duty FRP / SS316L pressure vessels",
      "PLC-automated CIP & real-time conductivity monitoring",
    ],
    specs: [
      { label: "Feed TDS", value: "Up to 15,000+ ppm" },
      { label: "Permeate Quality", value: "< 10 – 50 ppm" },
      { label: "Control System", value: "PLC / Microprocessor" },
    ],
  },
  {
    id: 2,
    code: "AS-MFG-02",
    category: "Technology & Precision",
    name: "High-Recovery Ultrapure & Demineralized Water System",
    capacity: "500 LPH – 25,000 LPH",
    image: "/aquatech-home-ref/industry-card-2.jpg",
    shortDesc:
      "Ultrapure DM and dual-pass RO + Mixbed polishing systems built for electronics, precision engineering, electroplating, and surface finishing lines.",
    features: [
      "Dual-pass RO + Mixbed / EDI polishing",
      "Ultra-low outlet conductivity (< 0.1 µS/cm)",
      "Compact SS304 skid-mounted architecture",
    ],
    specs: [
      { label: "Outlet Conductivity", value: "< 0.1 – 1.0 µS/cm" },
      { label: "Silica", value: "< 20 ppb" },
      { label: "Frame MOC", value: "SS304 / Powder Coated MS" },
    ],
  },
  {
    id: 3,
    code: "AS-MFG-03",
    category: "Food & Beverage",
    name: "Hygienic Stainless-Steel (SS316L) RO Plant",
    capacity: "250 LPH – 20,000 LPH",
    image: "/aquatech-home-ref/industry-card-3.jpg",
    shortDesc:
      "Sanitary food-grade SS316L reverse osmosis and UV disinfection systems ensuring consistent mineral balance, taste, and full FSSAI compliance.",
    features: [
      "Sanitary SS316L piping with tri-clamp fittings",
      "Integrated UV sterilization & micron polishing",
      "Automated hot-water / chemical sanitization",
    ],
    specs: [
      { label: "Contact MOC", value: "SS316L Electropolished" },
      { label: "Recovery Rate", value: "65% – 75%" },
      { label: "Compliance", value: "FSSAI / WHO Potable" },
    ],
  },
  {
    id: 4,
    code: "AS-MFG-04",
    category: "Infrastructure & Utilities",
    name: "Turnkey Sewage (STP) & Effluent Recycling Plant",
    capacity: "10 KLD – 500+ KLD",
    image: "/aquatech-home-ref/industry-card-4.jpg",
    shortDesc:
      "Modular MBBR, MBR, and SBR sewage treatment and tertiary recycling plants for industrial parks, commercial complexes, hotels, and townships.",
    features: [
      "Odor-free compact biological reactor design",
      "Tertiary UF + chlorination for flushing & HVAC reuse",
      "100% CPCB & GPCB discharge norm compliance",
    ],
    specs: [
      { label: "Outlet BOD", value: "< 10 mg/L" },
      { label: "Outlet COD", value: "< 50 mg/L" },
      { label: "Technology", value: "MBBR / MBR / SBR" },
    ],
  },
  {
    id: 5,
    code: "AS-MFG-05",
    category: "Pharmaceuticals",
    name: "Pharma-Grade Purified Water & ETP ZLD System",
    capacity: "500 LPH – 30,000 LPH",
    image: "/aquatech-home-ref/industry-card-5.jpg",
    shortDesc:
      "High-purity process water generation and Zero Liquid Discharge effluent plants engineered to meet stringent pharmaceutical quality and environmental norms.",
    features: [
      "USP-grade purified water loop compatibility",
      "Zero Liquid Discharge membrane + evaporator integration",
      "Complete validation documentation & IQ/OQ support",
    ],
    specs: [
      { label: "Water Grade", value: "IP / USP Purified" },
      { label: "TOC", value: "< 500 ppb" },
      { label: "ZLD Recovery", value: "Up to 96%" },
    ],
  },
  {
    id: 6,
    code: "AS-MFG-06",
    category: "Textiles & Dyeing",
    name: "Textile ETP, Color Removal & Brine Recovery Plant",
    capacity: "25 KLD – 1,000 KLD",
    image: "/aquatech-home-ref/industry-card-6.jpg",
    shortDesc:
      "Physico-chemical, biological, and high-pressure RO brine recovery plants engineered for textile dyeing, printing, and finishing units across Gujarat.",
    features: [
      "High-efficiency dye & color decolorization",
      "Sulfate & salt recovery for dye-bath reuse",
      "Low sludge generation & reduced chemical dosing",
    ],
    specs: [
      { label: "Color Removal", value: "> 95%" },
      { label: "COD Reduction", value: "85% – 92%" },
      { label: "Brine Reuse", value: "Closed-Loop Ready" },
    ],
  },
  {
    id: 7,
    code: "AS-MFG-07",
    category: "Boilers & Power",
    name: "Boiler Feed Softener, DM & Chemical Dosing Plant",
    capacity: "1,000 LPH – 40,000 LPH",
    image: "/aquatech-home-ref/industry-card-7.jpg",
    shortDesc:
      "Complete boiler feed water softeners, two-bed DM plants, degassers, and specialty antiscalant dosing skids maximizing thermal efficiency and boiler life.",
    features: [
      "Zero-hardness (< 2 ppm) automatic softener vessels",
      "Cation-Anion DM trains with auto-regeneration",
      "Integrated oxygen scavenger & pH booster dosing",
    ],
    specs: [
      { label: "Outlet Hardness", value: "< 2 ppm as CaCO3" },
      { label: "DM Conductivity", value: "< 1.0 µS/cm" },
      { label: "Pressure Rating", value: "Up to 10 bar" },
    ],
  },
];

export default function ManufacturingClient() {
  const [selectedProduct, setSelectedProduct] =
    useState<ManufacturingProduct | null>(null);

  return (
    <div className="mfg-viewport">
      {/* Seven Manufactured Products Grid */}
      <section className="mfg-products-section" aria-label="Manufactured Products">
        <div className="mfg-container">
          <div className="mfg-grid">
            {manufacturingProducts.map((product) => (
              <div
                key={product.id}
                id={`product-${product.id}`}
                className="mfg-card-shell"
              >
                <div className="mfg-notch-logo" aria-hidden="true">
                  <img src="/logo.png?v=25" alt="Aqua Shakti" />
                </div>

                <article className="mfg-card">
                  <div className="mfg-card-img-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="mfg-card-body">
                    <h3 className="mfg-card-title">{product.name}</h3>
                    <p className="mfg-card-desc">{product.shortDesc}</p>

                    <div className="mfg-card-actions">
                      <button
                        type="button"
                        className="mfg-btn-outline"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View Specs
                      </button>
                      <Link
                        href={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="mfg-btn-primary"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Specification Modal */}
      {selectedProduct && (
        <div
          className="pm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mfg-modal-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="pm-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pm-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="pm-modal-img-wrap">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="pm-modal-body">
              <div className="pm-modal-pills">
                <span className="aq-cyan-pill">{selectedProduct.code}</span>
                <span className="aq-cyan-pill">{selectedProduct.category}</span>
                <span className="aq-cyan-pill">{selectedProduct.capacity}</span>
              </div>
              <h2 id="mfg-modal-title">{selectedProduct.name}</h2>
              <p className="pm-modal-summary">{selectedProduct.shortDesc}</p>

              <h3 className="mfg-modal-subhead">Technical Specifications</h3>
              <dl className="mfg-modal-specs">
                {selectedProduct.specs.map((spec) => (
                  <div key={spec.label} className="mfg-spec-row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mfg-modal-subhead">Key Engineering Features</h3>
              <ul className="pm-modal-highlights">
                {selectedProduct.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <div className="mfg-modal-actions">
                <Link
                  href={`/contact?product=${encodeURIComponent(selectedProduct.name)}`}
                  className="mfg-btn-primary"
                >
                  Request Custom Proposal
                </Link>
                <button
                  type="button"
                  className="mfg-btn-outline"
                  onClick={() => setSelectedProduct(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

