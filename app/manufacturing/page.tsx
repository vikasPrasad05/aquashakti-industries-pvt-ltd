import type { Metadata } from "next";
import ManufacturingClient from "../components/manufacturing/ManufacturingClient";

export const metadata: Metadata = {
  title: "Manufacturing — Industrial RO, STP, ETP, DM & ZLD Plants",
  description:
    "Explore Aqua Shakti Industries' 7 core manufactured water & wastewater treatment systems in Vapi GIDC: Industrial RO, Ultrapure DM, Sanitary SS316L RO, STP, Pharma ZLD, Textile ETP & Boiler Feed Plants.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return <ManufacturingClient />;
}

