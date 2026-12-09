import type { Metadata } from "next";
import { getSetting } from "@/lib/cms";
import { ProductsView } from "@/components/products/ProductsView";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products | School ERP & Health Connect | AKA Innovations",
  description:
    "Explore AKA Innovations flagship SaaS platforms: Agentic School ERP and Health-Connect continuous care telemetry.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const productsPage = await getSetting("productsPage");
  return <ProductsView content={productsPage} />;
}
