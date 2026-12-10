"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface NewsItem {
  id: number;
  tag: string;
  title: string;
  excerpt: string;
  href: string;
  image: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    tag: "Company News",
    title:
      "Aqua Shakti Commissions High-Recovery 50 KLD Industrial RO & ZLD Plant in Vapi GIDC",
    excerpt:
      "Our engineering team has successfully delivered a turnkey high-recovery reverse osmosis and effluent recycling system, helping a leading chemical manufacturer cut freshwater intake by over 75%.",
    href: "/blogs",
    image: "/aquatech/news-river-banner.jpg",
  },
  {
    id: 2,
    tag: "Water Chemistry",
    title:
      "Next-Generation RO Antiscalants & Boiler Chemicals for High-TDS Industrial Feed Water",
    excerpt:
      "Formulated to extend membrane life and eliminate scale buildup in high-pressure boilers and cooling towers, reducing chemical dosing costs and unscheduled plant downtime.",
    href: "/chemicals",
    image: "/aquatech/news-antiscalant.jpg",
  },
  {
    id: 3,
    tag: "Compliance",
    title:
      "Achieving 100% CPCB & GPCB Effluent Norms with Modular STP & ETP Systems",
    excerpt:
      "Explore how our compact biological and membrane-based wastewater plants enable factories and commercial complexes to safely reuse treated water for cooling and landscaping.",
    href: "/products?tab=wastewater",
    image: "/aquatech/industry-infra.jpg",
  },
  {
    id: 4,
    tag: "Service & AMC",
    title:
      "24/7 Preventive Maintenance & Genuine Spare Parts Support Across Gujarat & Maharashtra",
    excerpt:
      "With dedicated field engineers and ready stock of membranes, dosing pumps, and multiport valves, Aqua Shakti ensures uninterrupted plant performance year-round.",
    href: "/products/spare-parts",
    image: "/aquatech/news-service-amc.png",
  },
];

export default function LatestNewsBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = newsItems.length;
  const current = newsItems[activeIndex];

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
    <section className="aq-news-section" aria-label="The Latest from Aqua Shakti">
      <div className="aq-news-outer">
        <div className="aq-news-banner">
          <img
            key={current.id}
            src={current.image}
            alt={current.title}
            className="aq-news-bg-img"
            loading="lazy"
          />
          <div className="aq-news-bg-overlay" />

          <div className="aq-news-inner">
            <div className="aq-news-left reveal-on-scroll">
              <h2 className="aq-news-heading">The Latest from Aqua Shakti</h2>
              <p className="aq-news-subtitle">
                Aqua Shakti newsroom is your source for the latest updates on industrial water
                treatment, wastewater recycling, and specialty chemical engineering.
              </p>
              <Link href="/blogs" className="aq-white-pill-btn">
                More News
              </Link>
            </div>

            <div className="aq-news-card-wrap reveal-on-scroll">
              <article key={current.id} className="aq-news-card">
                <span className="aq-cyan-pill">{current.tag}</span>
                <h3 className="aq-news-card-title">{current.title}</h3>
                <p className="aq-news-card-excerpt">{current.excerpt}</p>
                <Link href={current.href} className="aq-learn-more">
                  Read More <span aria-hidden="true">›</span>
                </Link>

                <div className="aq-news-card-footer">
                  <div className="aq-pager">
                    <button
                      type="button"
                      className="aq-pager-btn"
                      onClick={handlePrev}
                      aria-label="Previous news item"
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
                      aria-label="Next news item"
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
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

