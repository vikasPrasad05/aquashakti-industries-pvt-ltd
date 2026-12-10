"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { clientLogos as customerLogos } from "../data/clientLogos";

interface ProjectItem {
  id: number;
  title: string;
  location: string;
  solution: string;
  industry: string;
  image: string;
  summary: string;
  highlights: string[];
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "ACG Revolutionizes Wastewater Treatment with Membrane Distillation Technology for Zero Liquid Discharge",
    location: "Shirwal, Maharashtra, India",
    solution: "Water Reuse & Zero Liquid Discharge",
    industry: "Pharmaceuticals",
    image: "/aquatech-work-ref/market-listing_manufacturing-mega.jpg",
    summary:
      "Deployed advanced membrane distillation and multi-stage RO recovery to eliminate liquid discharge while recovering high-purity reusable process water for pharmaceutical capsule manufacturing.",
    highlights: [
      "95%+ overall water recovery with Zero Liquid Discharge",
      "Reduced freshwater dependency and thermal evaporator steam load",
      "Full compliance with state pollution control board norms",
    ],
  },
  {
    id: 2,
    title: "Reliance Industries Deploys Large-Scale Industrial Water & Effluent Recycling Complex",
    location: "Jamnagar, Gujarat, India",
    solution: "Industrial Water Treatment",
    industry: "Energy & Chemicals",
    image: "/aquatech-work-ref/reliance-industries-700x600-.png",
    summary:
      "Engineered high-capacity ultrafiltration, reverse osmosis, and demineralization trains supporting continuous petrochemical and refining operations.",
    highlights: [
      "High-reliability boiler feed and cooling tower makeup water",
      "Automated CIP and real-time membrane performance monitoring",
      "Significant reduction in chemical regenerant consumption",
    ],
  },
  {
    id: 3,
    title: "Kuwait Oil Company (KOC) Produced Water Treatment & Reuse Facility",
    location: "Ahmadi, Kuwait",
    solution: "Industrial Water Treatment",
    industry: "Oil & Gas",
    image: "/aquatech-work-ref/koc20-5-(3).jpg",
    summary:
      "Turnkey produced water treatment system designed to remove hydrocarbons, suspended solids, and dissolved salts for safe reinjection and industrial reuse.",
    highlights: [
      "Robust oil-water separation and ceramic/polymeric UF",
      "Designed for harsh desert ambient conditions",
      "Zero unplanned downtime across continuous 24/7 operation",
    ],
  },
  {
    id: 4,
    title: "BioMOD™ EGSB Anaerobic Effluent Treatment for Food & Beverage Processing",
    location: "North America",
    solution: "Biological Treatment",
    industry: "Food & Beverage",
    image: "/aquatech-work-ref/technology-details_biomod-egsb_1-1-(4).jpg",
    summary:
      "High-rate Expanded Granular Sludge Bed (EGSB) anaerobic reactor converting high-COD food processing wastewater into clean biogas and reusable effluent.",
    highlights: [
      "Over 85% COD removal efficiency in compact footprint",
      "Biogas recovery offsetting facility thermal energy demand",
      "Low sludge generation and minimal chemical dosing",
    ],
  },
  {
    id: 5,
    title: "Direct Lithium Extraction & Brine Purification Plant for Critical Minerals",
    location: "Nevada, United States",
    solution: "Critical Minerals & Resource Recovery",
    industry: "Mining & Metals",
    image: "/aquatech-work-ref/indsutry_decarbonization-mega.jpg",
    summary:
      "Integrated membrane concentration, ion exchange, and crystallization flowsheet producing battery-grade lithium carbonate from geothermal brine.",
    highlights: [
      "High lithium recovery with closed-loop water recycling",
      "Selective impurity removal for battery-grade purity",
      "Modular skid-mounted architecture for rapid deployment",
    ],
  },
  {
    id: 6,
    title: "Samsung Semiconductor Ultrapure Water (UPW) & Wastewater Reclamation",
    location: "Pyeongtaek, South Korea",
    solution: "Water Reuse & Zero Liquid Discharge",
    industry: "Technology & Semiconductors",
    image: "/aquatech-work-ref/kakaotalk_20190805_155343371_04-3-(1).jpg",
    summary:
      "Sub-parts-per-billion ultrapure water generation combined with high-recovery fab wastewater recycling to support advanced semiconductor manufacturing.",
    highlights: [
      "18.2 MΩ·cm ultrapure water quality with TOC < 1 ppb",
      "FEDI® electrodeionization eliminating acid/caustic regeneration",
      "Maximized fab water reuse rate",
    ],
  },
  {
    id: 7,
    title: "Coastal Seawater Reverse Osmosis (SWRO) Desalination for Municipal Supply",
    location: "Middle East",
    solution: "Desalination",
    industry: "Power & Infrastructure",
    image: "/aquatech-work-ref/istock-1087218874-1-(1).jpg",
    summary:
      "Energy-efficient seawater desalination plant incorporating LoWatt® energy recovery devices and dual-media filtration for drought-resilient freshwater.",
    highlights: [
      "Low specific energy consumption via isobaric energy recovery",
      "WHO-compliant potable water output",
      "Automated remineralization and corrosion control",
    ],
  },
  {
    id: 8,
    title: "Upstream Oil & Gas High-TDS Brine Concentration & Crystallization",
    location: "Permian Basin, Texas, USA",
    solution: "Water Reuse & Zero Liquid Discharge",
    industry: "Oil & Gas",
    image: "/aquatech-work-ref/market-listing_upstream-oil-gas-mega.jpg",
    summary:
      "Thermal and membrane hybrid ZLD system converting high-salinity oilfield brine into distilled reuse water and dry salt cake.",
    highlights: [
      "Eliminated deep-well disposal trucking costs",
      "High-recovery mechanical vapor recompression (MVR)",
      "Consistent distillate quality for hydraulic fracturing reuse",
    ],
  },
  {
    id: 9,
    title: "Beverage Bottling Plant Hygienic RO & Water Recovery System",
    location: "Europe",
    solution: "Industrial Water Treatment",
    industry: "Food & Beverage",
    image: "/aquatech-work-ref/indsutry_food---beverage-mega.jpg",
    summary:
      "Sanitary SS316L reverse osmosis and UV disinfection system delivering consistent mineral-balanced process water and CIP rinse recovery.",
    highlights: [
      "35% reduction in overall plant water-to-product ratio",
      "Full food-grade sanitary piping and automated sanitization",
      "Compact footprint integrated into existing bottling hall",
    ],
  },
  {
    id: 10,
    title: "Combined Cycle Power Plant Zero Liquid Discharge & Boiler Feed Makeup",
    location: "Pennsylvania, United States",
    solution: "Water Reuse & Zero Liquid Discharge",
    industry: "Power & Infrastructure",
    image: "/aquatech-work-ref/istock-1329614547-(1)-1-(2).jpg",
    summary:
      "Complete water cycle management from river water clarification and HERO™ RO to cooling tower blowdown ZLD crystallization.",
    highlights: [
      "High-efficiency HERO™ process handling high-silica feed water",
      "Zero liquid discharge to local watershed",
      "Integrated digital twin monitoring via DesalPro™ / EDGE",
    ],
  },
  {
    id: 11,
    title: "Petrochemical Effluent Polishing & Cooling Water Reuse",
    location: "Gujarat, India",
    solution: "Water Reuse & Zero Liquid Discharge",
    industry: "Energy & Chemicals",
    image: "/aquatech-work-ref/istock-1366357918-(2)-1-(1).jpg",
    summary:
      "Tertiary polishing of treated petrochemical effluent via ultrafiltration and two-pass RO for direct reuse as cooling tower makeup.",
    highlights: [
      "Cut fresh municipal water intake by 70%",
      "Antiscalant and bio-fouling control chemistry included",
      "Payback period under 24 months",
    ],
  },
  {
    id: 12,
    title: "Industrial Manufacturing Park Centralized ETP & Membrane Bioreactor",
    location: "Asia Pacific",
    solution: "Biological Treatment",
    industry: "Power & Infrastructure",
    image: "/aquatech-work-ref/istock-480228230-(5)-1.jpg",
    summary:
      "Centralized Membrane Bioreactor (MBR) using EnviQ® submerged hollow-fiber UF membranes to treat mixed industrial estate wastewater.",
    highlights: [
      "Compact footprint vs. conventional activated sludge",
      "RO-ready permeate quality directly from MBR",
      "Long membrane life with air-scouring efficiency",
    ],
  },
  {
    id: 13,
    title: "Aramco Integrated Industrial Water & Brine Recovery Installation",
    location: "Eastern Province, Saudi Arabia",
    solution: "Desalination",
    industry: "Oil & Gas",
    image: "/aquatech-work-ref/_dsc9281-1.png",
    summary:
      "High-capacity membrane desalination and industrial water conditioning skids engineered for continuous desert energy operations.",
    highlights: [
      "Modular skid-mounted pre-treatment and RO trains",
      "High thermal stability and automated backwash",
      "Zero unplanned maintenance shutdowns",
    ],
  },
  {
    id: 14,
    title: "Green Hydrogen & Carbon Capture Process Water Purification Facility",
    location: "Texas, United States",
    solution: "Industrial Water Treatment",
    industry: "Energy & Chemicals",
    image: "/aquatech-work-ref/istock-1499814881-1.png",
    summary:
      "Ultrapure demineralized electrolyzer feed water and closed-loop cooling recovery supporting decarbonization infrastructure.",
    highlights: [
      "Sub-0.1 µS/cm conductivity electrolyzer feed quality",
      "Closed-loop water conservation reducing freshwater draw",
      "Automated PLC/SCADA telemetry integration",
    ],
  },
  {
    id: 15,
    title: "Mining & Metals Tailings Water Clarification & Salt Recovery",
    location: "Quebec, Canada",
    solution: "Critical Minerals & Resource Recovery",
    industry: "Mining & Metals",
    image: "/aquatech-work-ref/istock-474501741-3.png",
    summary:
      "High-rate clarification, membrane concentration, and salt recovery enabling closed-loop mineral processing.",
    highlights: [
      "Recovered 90%+ process water from tailings streams",
      "Reduced environmental footprint and reagent usage",
      "Engineered for cold-climate reliability",
    ],
  },
];

export default function OurWorkClient() {
  const [selectedSolution, setSelectedSolution] = useState("All");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const solutions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.solution)))],
    []
  );
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
    []
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchSol = selectedSolution === "All" || p.solution === selectedSolution;
      const matchInd = selectedIndustry === "All" || p.industry === selectedIndustry;
      const q = searchTerm.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.solution.toLowerCase().includes(q);
      return matchSol && matchInd && matchQ;
    });
  }, [selectedSolution, selectedIndustry, searchTerm]);

  const displayed = filtered.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedSolution("All");
    setSelectedIndustry("All");
    setSearchTerm("");
    setVisibleCount(6);
  };

  return (
    <div className="pm-viewport">
      {/* 1. Internal Masthead Banner (.masthead-internal-section) */}
      <section className="pm-masthead">
        <div
          className="pm-masthead-bg"
          style={{
            backgroundImage: `url("/aquatech-work-ref/our-work-masthead.jpg")`,
          }}
        />
        <div className="pm-container pm-masthead-inner">
          <div className="pm-masthead-block">
            <nav className="pm-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Our Work</span>
            </nav>
            <h1 className="pm-masthead-title">Our Work</h1>
            <p className="pm-masthead-desc">
              Explore how our water reuse, Zero Liquid Discharge (ZLD), desalination, and process
              water technologies solve complex industrial water challenges across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar + Masonry Project Grid */}
      <section className="pm-projects-section">
        <div className="pm-container">
          <div className="pm-projects-filter">
            <div className="pm-filter-field">
              <label htmlFor="pm-sol-select">Solution</label>
              <select
                id="pm-sol-select"
                value={selectedSolution}
                onChange={(e) => {
                  setSelectedSolution(e.target.value);
                  setVisibleCount(6);
                }}
              >
                {solutions.map((s) => (
                  <option key={s} value={s}>
                    {s === "All" ? "All Solutions" : s}
                  </option>
                ))}
              </select>
            </div>

            <div className="pm-filter-field">
              <label htmlFor="pm-ind-select">Industry</label>
              <select
                id="pm-ind-select"
                value={selectedIndustry}
                onChange={(e) => {
                  setSelectedIndustry(e.target.value);
                  setVisibleCount(6);
                }}
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind === "All" ? "All Industries" : ind}
                  </option>
                ))}
              </select>
            </div>

            <div className="pm-filter-field pm-filter-search">
              <label htmlFor="pm-search-input">Search</label>
              <input
                id="pm-search-input"
                type="search"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setVisibleCount(6);
                }}
                placeholder="Search project, city, or sector..."
              />
            </div>

            {(selectedSolution !== "All" || selectedIndustry !== "All" || searchTerm) && (
              <button type="button" className="pm-reset-btn" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>

          <div className="pm-counter-row">
            <span className="show-counter">
              Showing {displayed.length} of {filtered.length} Projects
            </span>
          </div>

          {displayed.length === 0 ? (
            <div className="pm-empty">
              <p>No matching projects found for the selected filters.</p>
              <button type="button" className="pm-reset-btn" onClick={resetFilters}>
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="pm-projects-listing pm-masonry">
              {displayed.map((project) => (
                <article
                  key={project.id}
                  className="pm-item"
                  onClick={() => setActiveProject(project)}
                >
                  <div className="pm-image">
                    <img src={project.image} alt={project.title} loading="lazy" />
                  </div>
                  <div className="pm-content">
                    <div className="pm-wave-cap" aria-hidden="true">
                      <svg viewBox="0 0 500 36" preserveAspectRatio="none">
                        <path
                          d="M0,24 C130,40 240,-4 380,10 C440,16 475,24 500,20 L500,36 L0,36 Z"
                          fill="#ffffff"
                        />
                      </svg>
                    </div>
                    <div className="pm-tags-listing">
                      <span>{project.solution}</span>
                      <span>{project.industry}</span>
                    </div>
                    <h2 className="pm-title">{project.title}</h2>
                    <p className="pm-location">{project.location}</p>
                    <div className="pm-collapse">
                      <div className="pm-collapse-inner">
                        <p className="pm-summary-preview">{project.summary}</p>
                        <span className="pm-card-link">
                          Read Case Study <span aria-hidden="true">›</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {visibleCount < filtered.length && (
            <div className="pm-load-more-wrap">
              <button
                type="button"
                className="pm-load-more-btn"
                onClick={() => setVisibleCount((c) => c + 6)}
              >
                Load More Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Trusted By Global Customers Logo Grid */}
      <section className="pm-customers-section" aria-label="Trusted customers">
        <div className="pm-container">
          <h2 className="pm-customers-heading">
            <span className="aq-cyan">Trusted by</span> Industry Leaders Worldwide
          </h2>
          <div className="pm-logos-grid">
            {customerLogos.map((logo) => (
              <div key={logo.name} className="pm-logo-card" title={logo.name}>
                <img src={logo.src} alt={logo.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Case Study Modal */}
      {activeProject && (
        <div
          className="pm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <div className="pm-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pm-modal-close"
              aria-label="Close case study"
              onClick={() => setActiveProject(null)}
            >
              ×
            </button>
            <div className="pm-modal-img-wrap">
              <img src={activeProject.image} alt={activeProject.title} />
            </div>
            <div className="pm-modal-body">
              <div className="pm-modal-pills">
                <span className="aq-cyan-pill">{activeProject.solution}</span>
                <span className="aq-cyan-pill">{activeProject.industry}</span>
              </div>
              <h3>{activeProject.title}</h3>
              <p className="pm-modal-loc">{activeProject.location}</p>
              <p className="pm-modal-summary">{activeProject.summary}</p>
              <ul className="pm-modal-highlights">
                {activeProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="aq-nav-contact-pill"
                onClick={() => setActiveProject(null)}
              >
                Request Similar Solution
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
