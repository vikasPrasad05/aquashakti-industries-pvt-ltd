import type { Metadata } from "next";
import ThermaxAboutClient from "./ThermaxAboutClient";

export const metadata: Metadata = {
  title: "Company Overview — About Aqua Shakti Industries",
  description:
    "Learn about Aqua Shakti Industries, ISO 9001:2015 certified water treatment plant manufacturer in Vapi, Gujarat since 2007. 500+ customers trust us.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Company Overview | Aqua Shakti Industries",
    description:
      "ISO 9001:2015 certified manufacturer of Industrial RO, STP, ETP, DM & Water Treatment Chemicals in Vapi, Gujarat.",
    url: "https://www.aquashakti.in/about",
  },
};

export default function AboutPage() {
  return <ThermaxAboutClient />;
}
