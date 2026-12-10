import type { Metadata } from "next";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title:
    "Latest News & Blogs — Industrial Water Treatment Insights | Aqua Shakti Industries",
  description:
    "Read the latest news, case updates, and technical insights from Aqua Shakti Industries Pvt. Ltd. on RO plants, STP, ETP, ZLD, DM plants, and ASTREAT water treatment chemicals.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return <BlogsClient />;
}

