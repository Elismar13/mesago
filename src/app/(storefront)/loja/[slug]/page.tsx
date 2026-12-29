import type { Metadata } from "next";
import { StorefrontView } from "@/features/storefront/components/storefront-view";

export const metadata: Metadata = {
  title: "Forneria Bela Vista — Cardápio",
};

export default function PublicStorefrontPage() {
  return <StorefrontView />;
}
