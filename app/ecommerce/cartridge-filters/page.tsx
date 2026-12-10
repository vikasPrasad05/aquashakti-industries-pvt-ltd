import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cartridge Filters — Spun, Wound, Pleated & Carbon Filters | Aqua Shakti Industries",
  description:
    "Industrial Cartridge Filters by Aqua Shakti Industries: Melt-Blown Spun PP, String-Wound, Pleated Membrane, Carbon Block (CTO), and Sintered Metal Filter Cartridges.",
  alternates: { canonical: "/ecommerce/cartridge-filters" },
};

const cartridgeProducts = [
  {
    id: 1,
    name: "Spun Polypropylene Sediment Cartridge",
    image: "/ecommerce/cartridge-1.png",
  },
  {
    id: 2,
    name: "String-Wound Polypropylene Cartridge",
    image: "/ecommerce/cartridge-2.jpg",
  },
  {
    id: 3,
    name: "Pleated Membrane Cartridge (Code-7)",
    image: "/ecommerce/cartridge-3.jpg",
  },
  {
    id: 4,
    name: "High-Flow Pleated Microfilter Cartridge",
    image: "/ecommerce/cartridge-4.jpg",
  },
  {
    id: 5,
    name: "Activated Carbon Block (CTO) Cartridge",
    image: "/ecommerce/cartridge-5.jpg",
  },
  {
    id: 6,
    name: "Sintered SS & Ceramic Filter Cartridge",
    image: "/ecommerce/cartridge-6.jpg",
  },
  {
    id: 7,
    name: "Big Blue Sediment",
    image: "/ecommerce/cartridge-7.png",
  },
  {
    id: 8,
    name: "Big Blue Carbon",
    image: "/ecommerce/cartridge-8.jpg",
  },
  {
    id: 9,
    name: "Capsule Filters",
    image: "/ecommerce/cartridge-9.png",
  },
  {
    id: 10,
    name: "Hurricane Filters",
    image: "/ecommerce/cartridge-10.png",
  },
  {
    id: 11,
    name: "PES Validated",
    image: "/ecommerce/cartridge-11.jpg",
  },
  {
    id: 12,
    name: "Pleated Polypropylene Depth Filters",
    image: "/ecommerce/cartridge-12.jpg",
  },
];

export default function CartridgeFiltersPage() {
  return (
    <div className="ac-page-viewport">
      <div className="ac-page-container">
        <div className="ac-page-header">
          <h1 className="ac-page-title">
            Cartridge <span className="aq-cyan">Filters</span>
          </h1>
          <p className="ac-page-subtitle">
            Precision melt-blown spun, string-wound, pleated membrane, carbon
            block, and sintered filter cartridges for RO pre-filtration and
            industrial liquid polishing.
          </p>
        </div>

        <div className="ac-page-grid ac-page-grid-3">
          {cartridgeProducts.map((item) => (
            <article key={item.id} className="ac-page-card">
              <div className="ac-page-img-wrap">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>

              <div className="ac-page-card-body">
                <h2 className="ac-page-card-title">{item.name}</h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

