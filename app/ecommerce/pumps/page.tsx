import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Pumps — RO Booster, Vertical Multistage & Centrifugal Pumps | Aqua Shakti Industries",
  description:
    "Explore Aqua Shakti's industrial and commercial water treatment pumps, including RO booster pumps, vertical multistage stainless steel pumps, and self-priming monoblock centrifugal pumps.",
  alternates: { canonical: "/ecommerce/pumps" },
};

const PUMPS_PRODUCTS = [
  {
    name: "75 GPD RO Booster Pump (DC 24V)",
    image: "/ecommerce/pump-1.jpg",
    description:
      "Compact 24V DC diaphragm RO booster pump engineered for reliable feed pressure and quiet, continuous operation.",
  },
  {
    name: "Aquaflow Heavy-Duty Diaphragm Booster Pump",
    image: "/ecommerce/pump-2.jpg",
    description:
      "High-efficiency diaphragm booster pump with quick-connect fittings for commercial and under-sink RO purification systems.",
  },
  {
    name: "Grundfos CRI Vertical Multistage SS Pump",
    image: "/ecommerce/pump-3.png",
    description:
      "Stainless steel vertical multistage centrifugal pump designed for industrial RO plants, high-pressure boiler feed, and water boosting.",
  },
  {
    name: "High-Pressure Vertical Multistage RO Pump",
    image: "/ecommerce/pump-4.jpg",
    description:
      "Heavy-duty flanged vertical multistage pump built for high-head reverse osmosis, DM plants, and industrial process water supply.",
  },
  {
    name: "100 GPD RO Booster Pump (140 PSI)",
    image: "/ecommerce/pump-5.jpg",
    description:
      "24V DC 100 GPD booster pump delivering up to 140 PSI max pressure for optimal membrane recovery and steady permeate flow.",
  },
  {
    name: "Self-Priming Monoblock Water Pump",
    image: "/ecommerce/pump-6.png",
    description:
      "Durable cast-iron self-priming monoblock pump suited for raw water transfer, pressure boosting, and utility water supply.",
  },
  {
    name: "Compact Portable Pressure Booster Pump",
    image: "/ecommerce/pump-7.png",
    description:
      "Lightweight portable monoblock pump with integrated carry handle for fast raw water lifting and site transfer applications.",
  },
  {
    name: "Industrial Monoblock Centrifugal Feed Pump",
    image: "/ecommerce/pump-8.png",
    description:
      "Corrosion-resistant monoblock feed pump engineered for WTP/ETP circulation, filter press feed, and continuous water transfer.",
  },
  {
    name: "Cruze Platinum 300 GPD RO Booster Pump",
    image: "/ecommerce/pump-9.png",
    description:
      "High-capacity 300 GPD RO booster pump designed for commercial water purifiers, cafés, offices, and small industrial RO skids.",
  },
];

export default function PumpsPage() {
  return (
    <main className="ac-page-viewport">
      <div className="ac-page-container">
        <header className="ac-page-header">
          <h1 className="ac-page-title">Pumps</h1>
          <p className="ac-page-subtitle">
            RO booster pumps, vertical multistage stainless steel pumps, and
            self-priming monoblock centrifugal pumps for water treatment
            systems.
          </p>
        </header>

        <section className="ac-page-grid ac-page-grid-3" aria-label="Pumps">
          {PUMPS_PRODUCTS.map((product) => (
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

