import type { Metadata } from "next";
import OurWorkClient from "./OurWorkClient";

export const metadata: Metadata = {
  title: "Our Work — Case Studies & Global Water Projects",
  description:
    "Explore industrial water reuse, Zero Liquid Discharge (ZLD), desalination, and wastewater treatment case studies across pharmaceuticals, oil & gas, food & beverage, and power.",
  alternates: { canonical: "/our-work" },
  openGraph: {
    title: "Our Work | Aqua Shakti Industries",
    description:
      "Case studies and industrial water treatment installations across pharmaceuticals, chemicals, food & beverage, and infrastructure.",
    url: "https://www.aquashakti.in/our-work",
  },
};

export default function OurWorkPage() {
  return <OurWorkClient />;
}

