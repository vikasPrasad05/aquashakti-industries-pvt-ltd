import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemicals, Chemical Feeders & Parts | Aqua Shakti Industries",
  description:
    "Industrial Water Treatment Chemicals, Chemical Feeders & Parts by Aqua Shakti Industries: RO Antiscalant Chemical and High-Purity Antiscalant Formulations.",
  alternates: { canonical: "/ecommerce/chemicals-feeders-parts" },
};

const chemicalProducts = [
  {
    id: 1,
    name: "RO Antiscalant Chemical",
    description:
      "Broad-spectrum reverse osmosis antiscalant formulated to prevent calcium carbonate, sulfate, and silica scale on TFC polyamide membranes.",
    image: "/ecommerce/chemical-1.jpg",
  },
  {
    id: 2,
    name: "Antiscalant",
    description:
      "High-performance industrial antiscalant and dispersant solution for high-TDS RO feed water, boilers, and cooling tower systems.",
    image: "/ecommerce/chemical-2.jpg",
  },
];

export default function ChemicalsFeedersPartsPage() {
  return (
    <div className="ac-page-viewport">
      <div className="ac-page-container">
        <div className="ac-page-header">
          <h1 className="ac-page-title">
            Chemicals, Chemical Feeders &amp;{" "}
            <span className="aq-cyan">Parts</span>
          </h1>
          <p className="ac-page-subtitle">
            Specialty RO antiscalants, membrane cleaners, and chemical dosing
            formulations engineered to protect membranes and maximize plant
            recovery.
          </p>
        </div>

        <div className="ac-page-grid">
          {chemicalProducts.map((item) => (
            <article key={item.id} className="ac-page-card">
              <div className="ac-page-img-wrap">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>

              <div className="ac-page-card-body">
                <h2 className="ac-page-card-title">{item.name}</h2>
                <p className="ac-page-card-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

