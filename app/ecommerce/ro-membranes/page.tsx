import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "RO Membranes — Industrial, Commercial & Domestic TFC Elements | Aqua Shakti Industries",
  description:
    "Explore Aqua Shakti's high-rejection RO membranes including 8040 and 4040 industrial elements, brackish water membranes, FRP pressure vessels, and domestic TFC RO membranes.",
  alternates: { canonical: "/ecommerce/ro-membranes" },
};

const RO_MEMBRANE_PRODUCTS = [
  {
    name: "Industrial Spiral-Wound RO Membranes (8040 / 4040)",
    image: "/ecommerce/ro-membrane-1.jpg",
    description:
      "High-rejection spiral-wound polyamide thin-film composite elements engineered for industrial RO plants and brackish water desalination.",
  },
  {
    name: "8040 Brackish Water RO Membrane Element",
    image: "/ecommerce/ro-membrane-2.png",
    description:
      "Heavy-duty fiberglass-wrapped 8040 membrane delivering up to 99.5% salt rejection and consistent permeate flow at lower operating pressures.",
  },
  {
    name: "Shapure 80 GPD Domestic RO Membrane",
    image: "/ecommerce/ro-membrane-3.jpg",
    description:
      "High-TDS 80 GPD reverse osmosis membrane (works up to 2000 TDS) supplied with a 450 cc flow restrictor for residential purifiers.",
  },
  {
    name: "FRP RO Membrane Pressure Vessel Housing",
    image: "/ecommerce/ro-membrane-4.png",
    description:
      "High-pressure fiberglass reinforced plastic (FRP) membrane housings designed for 4-inch and 8-inch industrial RO skids.",
  },
  {
    name: "Musti Multi-Capacity RO Membrane Series",
    image: "/ecommerce/ro-membrane-5.png",
    description:
      "Available in 75 GPD, 80 GPD, 100 GPD, and 300 GPD configurations for domestic and light-commercial reverse osmosis systems.",
  },
  {
    name: "Aquadyne TW-1812-100 GPD RO Membrane",
    image: "/ecommerce/ro-membrane-6.png",
    description:
      "13-layer tap-water thin-film composite 1812-100 GPD membrane engineered for superior contaminant rejection and extended service life.",
  },
  {
    name: "Hi-Tech TFC Thin Film Composite RO Membranes",
    image: "/ecommerce/ro-membrane-7.jpg",
    description:
      "NSF-grade TFC membranes in 1812 and 2812 sizes providing reliable TDS reduction, low fouling tendency, and high recovery rates.",
  },
  {
    name: "Commercial & Industrial Brackish RO Membrane Range",
    image: "/ecommerce/ro-membrane-8.jpg",
    description:
      "Complete lineup of 2521, 4021, 4040, and 8040 membrane elements tailored for commercial RO plants, boilers, and process water systems.",
  },
  {
    name: "High-TDS Domestic RO Membrane Element",
    image: "/ecommerce/ro-membrane-9.png",
    description:
      "Dry-type domestic RO membrane element built for borewell and high-TDS feed water with consistent flow and easy cartridge replacement.",
  },
];

export default function RoMembranesPage() {
  return (
    <main className="ac-page-viewport">
      <div className="ac-page-container">
        <header className="ac-page-header">
          <h1 className="ac-page-title">RO Membranes</h1>
          <p className="ac-page-subtitle">
            High-rejection industrial 8040/4040 elements, FRP membrane housings,
            and domestic TFC reverse osmosis membranes.
          </p>
        </header>

        <section
          className="ac-page-grid ac-page-grid-3"
          aria-label="RO Membranes"
        >
          {RO_MEMBRANE_PRODUCTS.map((product) => (
            <article key={product.name} className="ac-page-card">
              <div className="ac-page-img-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  className="ac-page-img"
                />
              </div>
              <div className="ac-page-card-body">
                <h2 className="ac-page-card-title">{product.name}</h2>
                <p className="ac-page-card-desc">{product.description}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

