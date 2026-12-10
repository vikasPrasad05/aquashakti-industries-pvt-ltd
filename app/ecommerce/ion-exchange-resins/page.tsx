import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ion Exchange Resins — Cation, Anion & Mixed Bed | Aqua Shakti Industries",
  description:
    "Industrial Ion Exchange Resins by Aqua Shakti Industries: Strong Acid Cation (SAC), Strong Base Anion (SBA), and Mixed-Bed Polishing Resins for Softeners & DM Plants.",
  alternates: { canonical: "/ecommerce/ion-exchange-resins" },
};

const resinProducts = [
  {
    id: 1,
    name: "Cation & Anion Exchange Resins",
    description:
      "High-capacity Strong Acid Cation (SAC) and Strong Base Anion (SBA) gel & macroporous resins engineered for water softeners and two-bed DM plants.",
    image: "/ecommerce/resin-1.jpg",
  },
  {
    id: 2,
    name: "Mixed Bed & Specialty Polishing Resins",
    description:
      "Pre-regenerated mixed-bed and specialty ion exchange resins delivering ultra-low conductivity (< 0.1 µS/cm) and silica removal for boiler feed & pharma loops.",
    image: "/ecommerce/resin-2.jpg",
  },
];

export default function IonExchangeResinsPage() {
  return (
    <div className="ac-page-viewport">
      <div className="ac-page-container">
        <div className="ac-page-header">
          <h1 className="ac-page-title">
            Ion Exchange <span className="aq-cyan">Resins</span>
          </h1>
          <p className="ac-page-subtitle">
            High-capacity cation, anion, and mixed-bed ion exchange resins for
            industrial water softening, demineralization (DM), and ultrapure
            water polishing.
          </p>
        </div>

        <div className="ac-page-grid">
          {resinProducts.map((item) => (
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

