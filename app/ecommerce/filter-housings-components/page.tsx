import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Filter Housings & Components | Aqua Shakti Industries",
  description:
    "Industrial Filter Housings & Components by Aqua Shakti Industries: Polypropylene Cartridge Housings, SS Bag Filter Vessels, Strainer Baskets, FRP Vessel Skids & RO Components.",
  alternates: { canonical: "/ecommerce/filter-housings-components" },
};

const housingProducts = [
  {
    id: 1,
    name: "Cartridge Filter Housing",
    description:
      "Holds rigid or pleated cartridges for fine (even sub-micron) filtration; available as single or multi-cartridge designs.",
    image: "/ecommerce/housing-1.jpg",
  },
  {
    id: 2,
    name: "Bag Filter Housing",
    description:
      "Uses flexible filter bags with an internal support cage; offers high dirt-holding capacity and quick change-out for heavier sediment loads.",
    image: "/ecommerce/housing-2.jpg",
  },
  {
    id: 3,
    name: "Basket Filter Housing",
    description:
      "Employs a reusable perforated basket to capture large debris — cleanable rather than disposable.",
    image: "/ecommerce/housing-3.jpg",
  },
  {
    id: 4,
    name: "Duplex Housing",
    description:
      "Two chambers with a changeover valve, allowing continuous service while one side is maintained.",
    image: "/ecommerce/housing-4.jpg",
  },
  {
    id: 5,
    name: "Self-Cleaning Housing",
    description:
      "Incorporates automatic backwash or scraper mechanisms for high-contamination environments.",
    image: "/ecommerce/housing-5.jpg",
  },
];

export default function FilterHousingsPage() {
  return (
    <div className="ac-page-viewport">
      <div className="ac-page-container">
        <div className="ac-page-header">
          <h1 className="ac-page-title">
            Filter Housings &amp; <span className="aq-cyan">Components</span>
          </h1>
          <p className="ac-page-subtitle">
            Heavy-duty polypropylene housings, stainless-steel bag filter
            vessels, strainer baskets, and multi-vessel FRP filtration skids for
            industrial water plants.
          </p>
        </div>

        <div className="ac-page-grid ac-page-grid-3">
          {housingProducts.map((item) => (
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
