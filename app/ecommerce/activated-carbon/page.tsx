import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activated Carbon — Granular & Coconut Shell Media | Aqua Shakti Industries",
  description:
    "Industrial-grade Granular Activated Carbon (GAC) and Coconut Shell Activated Carbon for RO pre-treatment, dechlorination, color removal, and odor control.",
  alternates: { canonical: "/ecommerce/activated-carbon" },
};

const carbonProducts = [
  {
    id: 1,
    name: "Coal-Based Granular Activated Carbon",
    grade: "IV 900 – 1000 mg/g",
    image: "/ecommerce/activated-carbon-1.png",
    description:
      "High-density bituminous coal-based granular activated carbon engineered for industrial effluent decolorization, COD reduction, and raw water dechlorination.",
    specs: [
      { label: "Iodine Number", value: "900 – 1000 mg/g" },
      { label: "Mesh Size", value: "8 × 30 US Mesh" },
      { label: "Moisture", value: "< 5%" },
      { label: "Packaging", value: "25 kg HDPE Bag" },
    ],
  },
  {
    id: 2,
    name: "Coconut Shell Granular Activated Carbon",
    grade: "IV 1050 – 1100 mg/g",
    image: "/ecommerce/activated-carbon-granular.jpg",
    description:
      "Virgin coconut shell activated carbon with high microporosity for RO pre-treatment, potable water polishing, taste/odor removal, and pharmaceutical purified water.",
    specs: [
      { label: "Iodine Number", value: "1050 – 1100 mg/g" },
      { label: "Ash Content", value: "< 3%" },
      { label: "Bulk Density", value: "0.48 – 0.52 g/cc" },
      { label: "Packaging", value: "25 kg / 500 kg Bag" },
    ],
  },
];

export default function ActivatedCarbonPage() {
  return (
    <div className="ac-page-viewport">
      <div className="ac-page-container">
        <div className="ac-page-header">
          <h1 className="ac-page-title">
            Activated <span className="aq-cyan">Carbon</span>
          </h1>
          <p className="ac-page-subtitle">
            High-activity granular and coconut shell activated carbon media for
            industrial RO pre-treatment, dechlorination, organic removal, and
            wastewater polishing.
          </p>
        </div>

        <div className="ac-page-grid">
          {carbonProducts.map((item) => (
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
