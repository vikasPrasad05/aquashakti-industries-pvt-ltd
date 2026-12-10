import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "UV Systems & Lamps — Germicidal UV-C Disinfection Lamps | Aqua Shakti Industries",
  description:
    "Explore Aqua Shakti's UV disinfection systems and replacement germicidal UV-C lamps, including VIQUA replacement lamps, 4-pin single-ended lamps, and industrial quartz UV-C tubes.",
  alternates: { canonical: "/ecommerce/uv-systems-lamps" },
};

const UV_PRODUCTS = [
  {
    name: "VIQUA Replacement UV-C Disinfection Lamp",
    image: "/ecommerce/uv-lamp-1.png",
    description:
      "Genuine high-output UV-C replacement lamp engineered for consistent 254 nm germicidal output and reliable microbiological inactivation.",
  },
  {
    name: "Keyed-Base High-Output UV-C Lamp Series",
    image: "/ecommerce/uv-lamp-2.png",
    description:
      "Precision keyed-base germicidal UV lamps designed for commercial and municipal UV disinfection chambers with long lamp life.",
  },
  {
    name: "4-Pin Single-Ended Germicidal UV-C Lamp",
    image: "/ecommerce/uv-lamp-3.png",
    description:
      "Ceramic 4-pin single-ended UV-C lamp providing chemical-free disinfection for RO permeate polishing, drinking water, and process water.",
  },
  {
    name: "Industrial Quartz UV-C Disinfection Lamps",
    image: "/ecommerce/uv-lamp-4.jpg",
    description:
      "Complete range of high-purity quartz UV-C lamps in multiple wattages and lengths for industrial WTP, ETP, and high-flow UV reactors.",
  },
];

export default function UvSystemsLampsPage() {
  return (
    <main className="ac-page-viewport">
      <div className="ac-page-container">
        <header className="ac-page-header">
          <h1 className="ac-page-title">UV Systems &amp; Lamps</h1>
          <p className="ac-page-subtitle">
            Chemical-free UV-C disinfection lamps and replacement elements for
            residential, commercial, and industrial water treatment systems.
          </p>
        </header>

        <section
          className="ac-page-grid ac-page-grid-3"
          aria-label="UV Systems and Lamps"
        >
          {UV_PRODUCTS.map((product) => (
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

