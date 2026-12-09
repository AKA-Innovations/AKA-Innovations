import type { Metadata } from "next";
import { getSetting } from "@/lib/cms";
import { ProductsView } from "@/components/products/ProductsView";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products | School ERP, Farm Mitra & Health Connect",
  description:
    "Explore AKA Innovations software products: Agentic School ERP, Farm Mitra rural agri-ledger, and Health-Connect telemetry architecture.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const productsPage = await getSetting("productsPage");
  return <ProductsView content={productsPage} />;
}
