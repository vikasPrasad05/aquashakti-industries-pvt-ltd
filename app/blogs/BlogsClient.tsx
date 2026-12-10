"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface BlogArticle {
  id: number;
  tag: string;
  date: string;
  title: string;
  image: string;
  shortDesc: string;
  highlights: string[];
  body: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    id: 1,
    tag: "Company News",
    date: "Vapi, Gujarat",
    title:
      "High-Recovery 50 KLD Industrial RO & ZLD Plant Commissioned in Vapi GIDC",
    image: "/aquatech-home-ref/industry-card-7.jpg",
    shortDesc:
      "Aqua Shakti Industries delivered a turnkey high-recovery reverse osmosis and effluent recycling system, helping a leading chemical manufacturer cut freshwater intake by over 75%.",
    highlights: [
      "95% overall water recovery with multi-stage RO + UF",
      "Full CPCB & GPCB Zero Liquid Discharge compliance",
      "Automated PLC-controlled CIP and conductivity monitoring",
    ],
    body: [
      "Industrial clusters across Vapi and South Gujarat face rising freshwater costs and stringent GPCB effluent discharge norms. To address both challenges simultaneously, Aqua Shakti engineered and commissioned a 50 KLD high-recovery RO and ZLD plant.",
      "The system combines physico-chemical pre-treatment, ultrafiltration polishing, and high-pressure spiral-wound RO membranes with automated antiscalant dosing, enabling continuous reuse of treated permeate in process utilities and cooling towers.",
    ],
  },
  {
    id: 4,
    tag: "Service & AMC",
    date: "Field Engineering",
    title:
      "Preventive Maintenance, Membrane CIP & Genuine Spares Across India",
    image: "/aquatech/news-service-amc.png",
    shortDesc:
      "With dedicated field engineers and ready stock of RO membranes, multistage pumps, and multiport valves, Aqua Shakti ensures uninterrupted plant performance.",
    highlights: [
      "Scheduled membrane Clean-In-Place (CIP) protocols",
      "Ready inventory of 8040/4040 membranes & booster pumps",
      "Comprehensive Annual Maintenance Contracts (AMC)",
    ],
    body: [
      "Consistent water quality depends on proactive preventive maintenance. Routine differential pressure checks, cartridge filter replacement, and timely chemical cleaning protect expensive RO membranes and high-pressure pumps.",
      "Our service engineers support over 500 industrial clients with rapid troubleshooting, resin regeneration audits, and genuine OEM spare parts.",
    ],
  },
  {
    id: 5,
    tag: "Ultrapure Water",
    date: "DM & Mixbed",
    title:
      "Choosing Between Dual-Pass RO and DM Mixbed Plants for Boiler Feed",
    image: "/aquatech-home-ref/industry-card-2.jpg",
    shortDesc:
      "A practical engineering comparison of cation-anion demineralization trains versus dual-pass RO + EDI systems for high-pressure steam boilers.",
    highlights: [
      "Target outlet conductivity < 0.1 – 1.0 µS/cm",
      "Low silica (< 20 ppb) protection for turbine & boiler tubes",
      "Automated regeneration vs chemical-free EDI operation",
    ],
    body: [
      "Selecting the right demineralization architecture depends on raw water TDS, daily flow volume, and target boiler pressure.",
      "Aqua Shakti designs both conventional Cation-Anion-Degasser-Mixbed DM plants and modern Dual-Pass RO + EDI skids to optimize lifecycle chemical and power costs.",
    ],
  },
];

export default function BlogsClient() {
  const [selectedArticle, setSelectedArticle] =
    useState<BlogArticle | null>(null);

  return (
    <div className="mfg-viewport">
      <section
        className="mfg-products-section"
        aria-label="Latest News and Blogs"
      >
        <div className="mfg-container">
          <div className="mfg-grid">
            {blogArticles.map((article) => (
              <div key={article.id} className="mfg-card-shell">
                <div className="mfg-notch-logo" aria-hidden="true">
                  <img src="/logo.png?v=25" alt="Aqua Shakti" />
                </div>

                <article className="mfg-card">
                  <div className="mfg-card-img-wrap">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="mfg-card-body">
                    <h3 className="mfg-card-title">{article.title}</h3>
                    <p className="mfg-card-desc">{article.shortDesc}</p>

                    <div className="blog-card-actions">
                      <button
                        type="button"
                        className="mfg-btn-outline blog-read-btn"
                        onClick={() => setSelectedArticle(article)}
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedArticle && (
        <div
          className="pm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div className="pm-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pm-modal-close"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
            >
              ✕
            </button>
            <span className="pm-modal-badge">
              {selectedArticle.tag} · {selectedArticle.date}
            </span>
            <h2 id="blog-modal-title" className="pm-modal-title">
              {selectedArticle.title}
            </h2>
            <p className="pm-modal-desc">{selectedArticle.shortDesc}</p>

            {selectedArticle.body.map((para, idx) => (
              <p
                key={idx}
                className="pm-modal-desc"
                style={{ marginTop: "10px" }}
              >
                {para}
              </p>
            ))}

            <h4 className="pm-modal-subhead">Key Highlights</h4>
            <ul className="pm-modal-list">
              {selectedArticle.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="pm-modal-footer">
              <Link
                href="/contact"
                className="mfg-btn-primary"
                onClick={() => setSelectedArticle(null)}
              >
                Contact Engineering Team
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

